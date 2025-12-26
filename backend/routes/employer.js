const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '../data/employerDashboard.json');

function readData() {
  const raw = fs.readFileSync(dataPath, 'utf8');
  return JSON.parse(raw);
}

function writeData(obj) {
  fs.writeFileSync(dataPath, JSON.stringify(obj, null, 2), 'utf8');
}

// GET full employer dashboard
router.get('/', (req, res) => {
  try {
    const data = readData();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: 'Failed to load employer dashboard' });
  }
});

// GET job postings list
router.get('/jobs', (req, res) => {
  try {
    const data = readData();
    res.json(data.jobPosts || []);
  } catch (err) {
    res.status(500).json({ error: 'Failed to load job postings' });
  }
});

// POST create job posting
router.post('/jobs', (req, res) => {
  try {
    const payload = req.body || req.query || {};
    const data = readData();
    data.jobPosts = data.jobPosts || [];

    const id = payload.id || Math.max(...data.jobPosts.map(j => j.id), 0) + 1;
    const newJob = {
      id,
      title: payload.title || 'Untitled Job',
      status: payload.status || 'Active',
      applicants: payload.applicants != null ? payload.applicants : 0,
      views: payload.views != null ? payload.views : 0,
      published: payload.published || 'Just now',
      ...payload.extra
    };

    data.jobPosts.push(newJob);
    writeData(data);
    res.status(201).json(newJob);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create job posting' });
  }
});

// PUT update job posting
router.put('/jobs/:id', (req, res) => {
  try {
    const id = Number(req.params.id);
    const payload = req.body || req.query || {};
    const data = readData();
    data.jobPosts = data.jobPosts || [];
    const idx = data.jobPosts.findIndex(j => j.id === id);
    if (idx === -1) return res.status(404).json({ error: 'Job posting not found' });

    const updated = { ...data.jobPosts[idx], ...payload, id: data.jobPosts[idx].id };
    data.jobPosts[idx] = updated;
    writeData(data);
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update job posting' });
  }
});

// DELETE job posting
router.delete('/jobs/:id', (req, res) => {
  try {
    const id = Number(req.params.id);
    const data = readData();
    data.jobPosts = data.jobPosts || [];
    const idx = data.jobPosts.findIndex(j => j.id === id);
    if (idx === -1) return res.status(404).json({ error: 'Job posting not found' });

    const removed = data.jobPosts.splice(idx, 1)[0];
    writeData(data);
    res.json({ success: true, removed });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete job posting' });
  }
});

module.exports = router;
