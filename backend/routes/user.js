const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '../data/userDashboard.json');

router.get('/', (req, res) => {
  try {
    const raw = fs.readFileSync(dataPath, 'utf8');
    res.json(JSON.parse(raw));
  } catch (err) {
    res.status(500).json({ error: 'Failed to load user dashboard data' });
  }
});

module.exports = router;
