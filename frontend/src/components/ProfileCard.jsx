export default function ProfileCard({ profile }) {
  const joined = new Date(profile.joinedDate).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="card flex flex-col gap-6 sm:flex-row sm:items-center">
      <img
        src={profile.avatar}
        alt={profile.name}
        className="h-28 w-28 rounded-full border-2 border-github-border"
      />
      <div className="flex-1">
        <h1 className="text-2xl font-bold text-white">{profile.name}</h1>
        <p className="text-gray-400">@{profile.login}</p>
        {profile.bio && <p className="mt-2 text-gray-300">{profile.bio}</p>}
        <div className="mt-4 flex flex-wrap gap-6 text-sm">
          <Stat label="Followers" value={profile.followers} />
          <Stat label="Following" value={profile.following} />
          <Stat label="Repositories" value={profile.publicRepos} />
          <Stat label="Experience" value={`${profile.experienceYears} Years`} />
          <Stat label="Joined" value={joined} />
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div>
      <span className="block text-gray-500">{label}</span>
      <span className="font-semibold text-white">{value}</span>
    </div>
  );
}
