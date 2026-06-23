import mongoose from 'mongoose';

const reportSchema = new mongoose.Schema(
  {
    profileId: { type: mongoose.Schema.Types.ObjectId, ref: 'GithubProfile', required: true },
    githubUsername: { type: String, required: true, lowercase: true },
    careerPrediction: { type: mongoose.Schema.Types.Mixed },
    strengths: [String],
    weaknesses: [String],
    scores: { type: mongoose.Schema.Types.Mixed },
    fullReport: { type: mongoose.Schema.Types.Mixed },
    snapshotDate: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

reportSchema.index({ githubUsername: 1, snapshotDate: -1 });

export default mongoose.model('Report', reportSchema);
