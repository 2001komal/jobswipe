const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '../data/adminDashboard.json');

function readData() {
  const raw = fs.readFileSync(dataPath, 'utf8');
  return JSON.parse(raw);
}

function writeData(obj) {
  fs.writeFileSync(dataPath, JSON.stringify(obj, null, 2), 'utf8');
}

// GET full admin dashboard
router.get('/', (req, res) => {
  try {
    const data = readData();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: 'Failed to load admin dashboard' });
  }
});

// GET candidates list
router.get('/candidates', (req, res) => {
  try {
    const data = readData();
    res.json(data.candidates || []);
  } catch (err) {
    res.status(500).json({ error: 'Failed to load candidates' });
  }
});

// POST create candidate
router.post('/candidates', (req, res) => {
  try {
    const payload = req.body || req.query || {}; // depending on body-parser
    const data = readData();
    data.candidates = data.candidates || [];

    // create id (C + timestamp) if not provided
    const id = payload.id || `C${Date.now()}`;
    const newCandidate = {
      id,
      name: payload.name || 'Unnamed',
      email: payload.email || '',
      status: payload.status || 'New',
      profileComplete: payload.profileComplete != null ? payload.profileComplete : 0,
      ...payload.extra // keep extra fields if any
    };

    data.candidates.push(newCandidate);
    writeData(data);
    res.status(201).json(newCandidate);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create candidate' });
  }
});

// PUT update candidate
router.put('/candidates/:id', (req, res) => {
  try {
    const id = req.params.id;
    const payload = req.body || req.query || {};
    const data = readData();
    data.candidates = data.candidates || [];
    const idx = data.candidates.findIndex(c => String(c.id) === String(id));
    if (idx === -1) return res.status(404).json({ error: 'Candidate not found' });

    const updated = { ...data.candidates[idx], ...payload, id: data.candidates[idx].id };
    data.candidates[idx] = updated;
    writeData(data);
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update candidate' });
  }
});

// DELETE candidate
router.delete('/candidates/:id', (req, res) => {
  try {
    const id = req.params.id;
    const data = readData();
    data.candidates = data.candidates || [];
    const idx = data.candidates.findIndex(c => String(c.id) === String(id));
    if (idx === -1) return res.status(404).json({ error: 'Candidate not found' });

    const removed = data.candidates.splice(idx, 1)[0];
    writeData(data);
    res.json({ success: true, removed });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete candidate' });
  }
});

// GET employers list
router.get('/employers', (req, res) => {
  try {
    const data = readData();
    res.json(data.employers || []);
  } catch (err) {
    res.status(500).json({ error: 'Failed to load employers' });
  }
});

// POST create employer
router.post('/employers', (req, res) => {
  try {
    const payload = req.body || req.query || {};
    const data = readData();
    data.employers = data.employers || [];

    const id = payload.id || `E${Date.now()}`;
    const newEmployer = {
      id,
      company: payload.company || 'Unnamed Company',
      contact: payload.contact || '',
      status: payload.status || 'Pending',
      jobsPosted: payload.jobsPosted != null ? payload.jobsPosted : 0,
      ...payload.extra
    };

    data.employers.push(newEmployer);
    writeData(data);
    res.status(201).json(newEmployer);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create employer' });
  }
});

// PUT update employer
router.put('/employers/:id', (req, res) => {
  try {
    const id = req.params.id;
    const payload = req.body || req.query || {};
    const data = readData();
    data.employers = data.employers || [];
    const idx = data.employers.findIndex(e => String(e.id) === String(id));
    if (idx === -1) return res.status(404).json({ error: 'Employer not found' });

    const updated = { ...data.employers[idx], ...payload, id: data.employers[idx].id };
    data.employers[idx] = updated;
    writeData(data);
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update employer' });
  }
});

// DELETE employer
router.delete('/employers/:id', (req, res) => {
  try {
    const id = req.params.id;
    const data = readData();
    data.employers = data.employers || [];
    const idx = data.employers.findIndex(e => String(e.id) === String(id));
    if (idx === -1) return res.status(404).json({ error: 'Employer not found' });

    const removed = data.employers.splice(idx, 1)[0];
    writeData(data);
    res.json({ success: true, removed });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete employer' });
  }
});

// --- Jobs CRUD endpoints ---
router.get('/jobs', (req, res) => {
  try {
    const data = readData();
    res.json(data.jobs || []);
  } catch (err) {
    res.status(500).json({ error: 'Failed to load jobs' });
  }
});

router.post('/jobs', (req, res) => {
  try {
    const payload = req.body || req.query || {};
    const data = readData();
    data.jobs = data.jobs || [];

    const id = payload.id || `J${Date.now()}`;
    const newJob = {
      id,
      title: payload.title || 'Untitled Job',
      company: payload.company || '',
      applicants: payload.applicants != null ? payload.applicants : 0,
      status: payload.status || 'Active',
      description: payload.description || '',
      location: payload.location || '',
      posted: payload.posted || new Date().toISOString(),
      ...payload.extra
    };

    data.jobs.push(newJob);
    writeData(data);
    res.status(201).json(newJob);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create job' });
  }
});

router.put('/jobs/:id', (req, res) => {
  try {
    const id = req.params.id;
    const payload = req.body || req.query || {};
    const data = readData();
    data.jobs = data.jobs || [];
    const idx = data.jobs.findIndex(j => String(j.id) === String(id));
    if (idx === -1) return res.status(404).json({ error: 'Job not found' });

    const updated = { ...data.jobs[idx], ...payload, id: data.jobs[idx].id };
    data.jobs[idx] = updated;
    writeData(data);
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update job' });
  }
});

router.delete('/jobs/:id', (req, res) => {
  try {
    const id = req.params.id;
    const data = readData();
    data.jobs = data.jobs || [];
    const idx = data.jobs.findIndex(j => String(j.id) === String(id));
    if (idx === -1) return res.status(404).json({ error: 'Job not found' });

    const removed = data.jobs.splice(idx, 1)[0];
    writeData(data);
    res.json({ success: true, removed });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete job' });
  }
});

module.exports = router;
