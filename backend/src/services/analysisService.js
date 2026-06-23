const TECH_INDICATORS = {
  Frontend: ['react', 'next', 'nextjs', 'vue', 'angular', 'tailwind', 'css', 'html', 'redux', 'vite', 'svelte'],
  Backend: ['node', 'express', 'django', 'flask', 'fastapi', 'spring', 'rails', 'nestjs', 'graphql'],
  Database: ['mongodb', 'postgres', 'mysql', 'redis', 'sqlite', 'prisma', 'supabase'],
  'AI/ML': ['python', 'tensorflow', 'pytorch', 'opencv', 'keras', 'scikit', 'llm', 'gemini', 'openai'],
  DevOps: ['docker', 'kubernetes', 'aws', 'azure', 'gcp', 'terraform', 'ci/cd', 'github-actions'],
  Testing: ['jest', 'mocha', 'pytest', 'cypress', 'vitest', 'playwright'],
};

const ROLE_PROFILES = {
  'Frontend Engineer': { Frontend: 3, Backend: 0, Database: 0, 'AI/ML': 0 },
  'Backend Engineer': { Frontend: 0, Backend: 3, Database: 2, DevOps: 1 },
  'Full Stack Engineer': { Frontend: 2, Backend: 2, Database: 1 },
  'AI Engineer': { 'AI/ML': 4, Backend: 1, Database: 1 },
  'DevOps Engineer': { DevOps: 4, Backend: 1 },
};

function yearsSince(dateStr) {
  const joined = new Date(dateStr);
  const now = new Date();
  return Math.max(1, Math.floor((now - joined) / (365.25 * 24 * 60 * 60 * 1000)));
}

function aggregateLanguages(repos) {
  const counts = {};
  for (const repo of repos) {
    if (repo.language) {
      counts[repo.language] = (counts[repo.language] || 0) + 1;
    }
  }
  const total = Object.values(counts).reduce((a, b) => a + b, 0) || 1;
  return Object.entries(counts)
    .map(([name, count]) => ({
      name,
      count,
      percentage: Math.round((count / total) * 100),
    }))
    .sort((a, b) => b.percentage - a.percentage);
}

function extractSkillsFromRepos(repos) {
  const skills = {};
  const textPool = repos.flatMap((r) => [
    r.language,
    ...(r.topics || []),
    r.description,
    r.name,
  ].filter(Boolean).map((s) => s.toLowerCase()));

  for (const [category, indicators] of Object.entries(TECH_INDICATORS)) {
    const found = new Set();
    for (const indicator of indicators) {
      if (textPool.some((t) => t.includes(indicator))) {
        found.add(indicator.charAt(0).toUpperCase() + indicator.slice(1));
      }
    }
    if (found.size) skills[category] = [...found];
  }

  return skills;
}

function buildHeatmap(events) {
  const now = new Date();
  const year = now.getFullYear();
  const start = new Date(year, 0, 1);
  const dayCounts = {};

  for (const event of events) {
    const d = new Date(event.created_at);
    if (d.getFullYear() === year) {
      const key = d.toISOString().slice(0, 10);
      dayCounts[key] = (dayCounts[key] || 0) + 1;
    }
  }

  const weeks = [];
  let current = new Date(start);
  while (current <= now) {
    const week = [];
    for (let d = 0; d < 7; d++) {
      const key = current.toISOString().slice(0, 10);
      const count = dayCounts[key] || 0;
      week.push({ date: key, count, level: count === 0 ? 0 : count <= 2 ? 1 : count <= 5 ? 2 : count <= 10 ? 3 : 4 });
      current.setDate(current.getDate() + 1);
      if (current > now) break;
    }
    weeks.push(week);
  }

  const activeDays = Object.keys(dayCounts).length;
  const totalDays = Math.ceil((now - start) / (24 * 60 * 60 * 1000));
  const consistencyScore = Math.round((activeDays / Math.max(totalDays, 1)) * 100);

  return {
    year,
    weeks,
    totalContributions: Object.values(dayCounts).reduce((a, b) => a + b, 0),
    activeDays,
    totalDays,
    consistencyScore,
  };
}

function repositoryIntelligence(repos) {
  const sortedByStars = [...repos].sort((a, b) => b.stars - a.stars);
  const sortedByCommits = [...repos].sort((a, b) => b.commits - a.commits);
  const sortedBySize = [...repos].sort((a, b) => b.size - a.size);

  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

  const deadProjects = repos.filter((r) => new Date(r.pushedAt) < sixMonthsAgo && !r.isFork);

  return {
    mostPopular: sortedByStars[0]
      ? { name: sortedByStars[0].name, stars: sortedByStars[0].stars }
      : null,
    mostActive: sortedByCommits[0]
      ? { name: sortedByCommits[0].name, commits: sortedByCommits[0].commits }
      : null,
    largestProject: sortedBySize[0]
      ? { name: sortedBySize[0].name, loc: sortedBySize[0].size * 50 }
      : null,
    deadProjects: deadProjects.map((r) => ({
      name: r.name,
      lastPush: r.pushedAt,
    })),
    totalRepos: repos.length,
  };
}

function predictRole(skills, languages) {
  const scores = {};
  const langNames = languages.map((l) => l.name.toLowerCase());
  const allSkills = Object.values(skills).flat().map((s) => s.toLowerCase());

  for (const [role, weights] of Object.entries(ROLE_PROFILES)) {
    let score = 0;
    for (const [cat, weight] of Object.entries(weights)) {
      if (skills[cat]?.length) score += weight * skills[cat].length;
    }
    for (const lang of langNames) {
      if (lang.includes('javascript') || lang.includes('typescript')) score += role.includes('Frontend') || role.includes('Full') ? 2 : 0;
      if (lang.includes('python')) score += role.includes('AI') ? 3 : 1;
    }
    scores[role] = score;
  }

  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const top = sorted[0];
  const maxScore = top[1] || 1;
  const confidence = Math.min(98, Math.round(60 + (maxScore / 10) * 10));

  return {
    primaryRole: top[0],
    confidence,
    roleScores: Object.fromEntries(sorted),
  };
}

function codingConsistencyScore(repos, heatmap) {
  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

  const activeRepos = repos.filter((r) => new Date(r.pushedAt) >= sixMonthsAgo).length;
  const repoActivity = repos.length ? Math.round((activeRepos / repos.length) * 100) : 0;

  const withCommits = repos.filter((r) => r.commits > 5).length;
  const completionRate = repos.length ? Math.round((withCommits / repos.length) * 100) : 0;

  const contributionFreq = heatmap.consistencyScore;

  const score = Math.round(
    contributionFreq * 0.4 + completionRate * 0.3 + repoActivity * 0.3
  );

  return {
    score: Math.min(100, score),
    breakdown: {
      contributionFrequency: contributionFreq,
      projectCompletionRate: completionRate,
      repositoryActivity: repoActivity,
    },
  };
}

function projectQualityScore(repos) {
  if (!repos.length) return { score: 0, breakdown: {} };

  const withReadme = repos.filter((r) => r.hasReadme).length;
  const docScore = Math.round((withReadme / repos.length) * 100);

  const testIndicators = ['test', 'spec', 'jest', 'mocha', 'pytest'];
  const withTesting = repos.filter((r) =>
    testIndicators.some((t) => r.name.toLowerCase().includes(t) || (r.topics || []).includes(t))
  ).length;
  const testScore = Math.min(100, Math.round((withTesting / repos.length) * 100 + 20));

  const structured = repos.filter((r) => r.size > 10).length;
  const structureScore = Math.round((structured / repos.length) * 100);

  const score = Math.round(docScore * 0.35 + testScore * 0.35 + structureScore * 0.3);

  return {
    score: Math.min(100, score),
    breakdown: {
      documentation: docScore,
      testing: testScore,
      structure: structureScore,
    },
  };
}

function openSourceScore(repos, profile) {
  const totalStars = repos.reduce((s, r) => s + r.stars, 0);
  const totalForks = repos.reduce((s, r) => s + r.forks, 0);
  const starred = repos.filter((r) => r.stars > 0).length;
  const forked = repos.filter((r) => !r.isFork).length;

  const starScore = Math.min(40, totalStars);
  const forkScore = Math.min(30, totalForks * 2);
  const activityScore = Math.min(30, Math.round((starred / Math.max(repos.length, 1)) * 30));

  return {
    score: Math.min(100, Math.round(starScore + forkScore + activityScore)),
    breakdown: {
      totalStars,
      totalForks,
      originalRepos: forked,
      followers: profile.followers,
    },
  };
}

function generateResumeBullets(repos) {
  return repos
    .filter((r) => r.stars > 0 || r.commits > 10)
    .slice(0, 5)
    .map((r) => {
      const tech = [r.language, ...(r.topics || []).slice(0, 3)].filter(Boolean).join(', ');
      return `Built ${r.name}${r.description ? `: ${r.description}` : ''}${tech ? ` using ${tech}` : ''}.`;
    });
}

export function analyzeProfileData({ profile, repos, events }) {
  const languages = aggregateLanguages(repos);
  const skills = extractSkillsFromRepos(repos);
  const heatmap = buildHeatmap(events);
  const repoIntel = repositoryIntelligence(repos);
  const personality = predictRole(skills, languages);
  const consistency = codingConsistencyScore(repos, heatmap);
  const quality = projectQualityScore(repos);
  const openSource = openSourceScore(repos, profile);
  const experience = yearsSince(profile.joinedDate);
  const resumeBullets = generateResumeBullets(repos);

  return {
    profile: {
      ...profile,
      experienceYears: experience,
    },
    repositoryIntelligence: repoIntel,
    repositories: repos.map((r) => ({
      name: r.name,
      stars: r.stars,
      forks: r.forks,
      language: r.language,
      commits: r.commits,
      createdAt: r.createdAt,
      updatedAt: r.updatedAt,
      pushedAt: r.pushedAt,
      size: r.size,
      hasReadme: r.hasReadme,
      topics: r.topics,
      description: r.description,
      htmlUrl: r.htmlUrl,
    })),
    technologyAnalysis: {
      languages,
      skills,
    },
    contributionHeatmap: heatmap,
    developerPersonality: personality,
    codingConsistency: consistency,
    projectQuality: quality,
    openSourceReadiness: openSource,
    resumeBullets,
  };
}

export function findSimilarDevelopers(currentSkills, storedProfiles = []) {
  const currentFlat = new Set(
    Object.values(currentSkills).flat().map((s) => s.toLowerCase())
  );

  return storedProfiles
    .map((p) => {
      const theirSkills = p.fullReport?.technologyAnalysis?.skills || {};
      const theirFlat = new Set(Object.values(theirSkills).flat().map((s) => s.toLowerCase()));
      const intersection = [...currentFlat].filter((s) => theirFlat.has(s)).length;
      const union = new Set([...currentFlat, ...theirFlat]).size;
      const similarity = union ? Math.round((intersection / union) * 100) : 0;
      return {
        username: p.githubUsername,
        similarity,
        avatar: p.fullReport?.profile?.avatar,
      };
    })
    .filter((p) => p.similarity > 30)
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, 5);
}
