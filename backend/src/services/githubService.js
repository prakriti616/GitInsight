const GITHUB_API = 'https://api.github.com';

function headers() {
  const h = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
  };
  if (process.env.GITHUB_TOKEN) {
    h.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return h;
}

async function githubFetch(path) {
  const res = await fetch(`${GITHUB_API}${path}`, { headers: headers() });
  if (res.status === 404) {
    const err = new Error('GitHub user not found');
    err.status = 404;
    throw err;
  }
  if (res.status === 403) {
    const err = new Error('GitHub API rate limit exceeded. Add GITHUB_TOKEN to .env');
    err.status = 403;
    throw err;
  }
  if (!res.ok) {
    const err = new Error(`GitHub API error: ${res.status}`);
    err.status = res.status;
    throw err;
  }
  return res.json();
}

export async function fetchProfile(username) {
  const user = await githubFetch(`/users/${username}`);
  return {
    login: user.login,
    name: user.name || user.login,
    avatar: user.avatar_url,
    bio: user.bio || '',
    followers: user.followers,
    following: user.following,
    publicRepos: user.public_repos,
    joinedDate: user.created_at,
    location: user.location,
    company: user.company,
    blog: user.blog,
    htmlUrl: user.html_url,
  };
}

export async function fetchRepositories(username) {
  const repos = [];
  let page = 1;

  while (page <= 5) {
    const batch = await githubFetch(
      `/users/${username}/repos?per_page=100&page=${page}&sort=updated`
    );
    if (!batch.length) break;

    for (const repo of batch) {
      repos.push({
        name: repo.name,
        fullName: repo.full_name,
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        language: repo.language,
        description: repo.description,
        topics: repo.topics || [],
        createdAt: repo.created_at,
        updatedAt: repo.updated_at,
        pushedAt: repo.pushed_at,
        size: repo.size,
        hasReadme: false,
        defaultBranch: repo.default_branch || 'main',
        openIssues: repo.open_issues_count,
        isFork: repo.fork,
        htmlUrl: repo.html_url,
      });
    }

    if (batch.length < 100) break;
    page++;
  }

  return repos;
}

export async function fetchRepoCommitCount(owner, repo, branch = 'main') {
  try {
    const commits = await githubFetch(
      `/repos/${owner}/${repo}/commits?per_page=1&sha=${branch}`
    );
    const linkHeader = commits.length >= 1 ? null : null;
    // Use contributors list as fallback for commit activity
    const contributors = await githubFetch(`/repos/${owner}/${repo}/contributors?per_page=1`);
    const total = contributors.reduce((sum, c) => sum + c.contributions, 0);
    return total || commits.length;
  } catch {
    return 0;
  }
}

export async function enrichReposWithCommits(username, repos) {
  const enriched = [];
  const limit = Math.min(repos.length, 30);

  for (let i = 0; i < limit; i++) {
    const repo = repos[i];
    const commits = await fetchRepoCommitCount(username, repo.name, repo.defaultBranch);
    enriched.push({ ...repo, commits });
  }

  for (let i = limit; i < repos.length; i++) {
    enriched.push({ ...repos[i], commits: 0 });
  }

  return enriched;
}

export async function fetchContributionEvents(username) {
  const events = [];
  let page = 1;

  while (page <= 3) {
    const batch = await githubFetch(`/users/${username}/events/public?per_page=100&page=${page}`);
    if (!batch.length) break;
    events.push(...batch);
    if (batch.length < 100) break;
    page++;
  }

  return events;
}

export async function checkReadmeExists(owner, repo) {
  try {
    await githubFetch(`/repos/${owner}/${repo}/readme`);
    return true;
  } catch {
    return false;
  }
}

export async function fetchRepoContents(owner, repo, path = '') {
  try {
    return await githubFetch(`/repos/${owner}/${repo}/contents/${path}`);
  } catch {
    return [];
  }
}

export async function fetchUserProfile(username) {
  const [profile, repos, events] = await Promise.all([
    fetchProfile(username),
    fetchRepositories(username),
    fetchContributionEvents(username),
  ]);

  const reposWithCommits = await enrichReposWithCommits(username, repos);

  const readmeChecks = await Promise.all(
    reposWithCommits.slice(0, 15).map(async (repo) => {
      const hasReadme = await checkReadmeExists(username, repo.name);
      return { ...repo, hasReadme };
    })
  );

  const readmeMap = Object.fromEntries(readmeChecks.map((r) => [r.name, r.hasReadme]));
  const finalRepos = reposWithCommits.map((r) => ({
    ...r,
    hasReadme: readmeMap[r.name] ?? r.hasReadme,
  }));

  return { profile, repos: finalRepos, events };
}
