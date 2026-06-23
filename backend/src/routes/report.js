import { Router } from 'express';
import Report from '../models/Report.js';

const router = Router();

router.get('/:username/history', async (req, res) => {
  try {
    const username = req.params.username.toLowerCase();
    const reports = await Report.find({ githubUsername: username })
      .sort({ snapshotDate: -1 })
      .select('scores snapshotDate careerPrediction');

    res.json({ reports });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
