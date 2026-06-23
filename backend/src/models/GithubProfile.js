import mongoose from 'mongoose';

const githubProfileSchema = new mongoose.Schema(
  {
    githubUsername: { type: String, required: true, unique: true, lowercase: true },
    profileData: { type: mongoose.Schema.Types.Mixed, required: true },
    analyzedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.model('GithubProfile', githubProfileSchema);
