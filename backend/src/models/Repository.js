import mongoose from 'mongoose';

const repositorySchema = new mongoose.Schema(
  {
    profileId: { type: mongoose.Schema.Types.ObjectId, ref: 'GithubProfile', required: true },
    name: String,
    stars: Number,
    forks: Number,
    commits: Number,
    language: String,
    createdAt: Date,
    updatedAt: Date,
  },
  { timestamps: true }
);

export default mongoose.model('Repository', repositorySchema);
