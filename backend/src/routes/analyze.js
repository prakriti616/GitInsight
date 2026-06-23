import { Router } from 'express';
import GithubProfile from '../models/GithubProfile.js';
import Repository from '../models/Repository.js';
import Report from '../models/Report.js';
import { fetchUserProfile } from '../services/githubService.js';
import { analyzeProfileData, findSimilarDevelopers } from '../services/analysisService.js';
import { generateAIInsights } from '../services/aiService.js';

const router = Router();

router.post('/:username', async (req, res) => {
  try {
    const username = req.params.username.toLowerCase().trim();
    if (!username) {
      return res.status(400).json({ error: 'GitHub username is required' });
    }

    const githubData = await fetchUserProfile(username);
    const analysis = analyzeProfileData(githubData);
    const aiInsights = await generateAIInsights(analysis);

    const fullReport = {
      ...analysis,
      careerPrediction: aiInsights.careerPrediction,
      portfolio: aiInsights.portfolio,
      strengths: aiInsights.strengths,
      weaknesses: aiInsights.weaknesses,
      aiPowered: aiInsights.aiPowered,
      analyzedAt: new Date().toISOString(),
    };

    let growthTracker = [];
    let similarDevelopers = [];

    try {
      let profile = await GithubProfile.findOne({ githubUsername: username });
      if (profile) {
        profile.profileData = fullReport;
        profile.analyzedAt = new Date();
        await profile.save();
      } else {
        profile = await GithubProfile.create({
          githubUsername: username,
          profileData: fullReport,
        });
      }

      await Repository.deleteMany({ profileId: profile._id });
      await Repository.insertMany(
        analysis.repositories.map((r) => ({
          profileId: profile._id,
          name: r.name,
          stars: r.stars,
          forks: r.forks,
          commits: r.commits,
          language: r.language,
          createdAt: r.createdAt,
          updatedAt: r.updatedAt,
        }))
      );

      await Report.create({
        profileId: profile._id,
        githubUsername: username,
        careerPrediction: aiInsights.careerPrediction,
        strengths: aiInsights.strengths,
        weaknesses: aiInsights.weaknesses,
        scores: {
          consistency: analysis.codingConsistency.score,
          quality: analysis.projectQuality.score,
          openSource: analysis.openSourceReadiness.score,
          heatmap: analysis.contributionHeatmap.consistencyScore,
        },
        fullReport,
      });

      const pastReports = await Report.find({ githubUsername: username })
        .sort({ snapshotDate: -1 })
        .limit(12)
        .select('scores snapshotDate');

      growthTracker = pastReports
        .reverse()
        .map((r) => ({
          date: r.snapshotDate,
          score: Math.round(
            (r.scores.consistency + r.scores.quality + r.scores.openSource) / 3
          ),
        }));

      const otherProfiles = await Report.find({ githubUsername: { $ne: username } })
        .sort({ createdAt: -1 })
        .limit(20)
        .select('githubUsername fullReport');

      similarDevelopers = findSimilarDevelopers(
        analysis.technologyAnalysis.skills,
        otherProfiles
      );
    } catch (dbErr) {
      console.warn('Database persistence skipped:', dbErr.message);
    }

    res.json({
      ...fullReport,
      growthTracker,
      similarDevelopers,
    });
  } catch (err) {
    const status = err.status || 500;
    res.status(status).json({ error: err.message });
  }
});

router.get('/:username', async (req, res) => {
  try {
    const username = req.params.username.toLowerCase().trim();
    const profile = await GithubProfile.findOne({ githubUsername: username });

    if (!profile) {
      return res.status(404).json({ error: 'No cached report found. Run analysis first.' });
    }

    const pastReports = await Report.find({ githubUsername: username })
      .sort({ snapshotDate: -1 })
      .limit(12)
      .select('scores snapshotDate');

    const growthTracker = pastReports
      .reverse()
      .map((r) => ({
        date: r.snapshotDate,
        score: Math.round(
          (r.scores.consistency + r.scores.quality + r.scores.openSource) / 3
        ),
      }));

    res.json({
      ...profile.profileData,
      growthTracker,
      cached: true,
      analyzedAt: profile.analyzedAt,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
