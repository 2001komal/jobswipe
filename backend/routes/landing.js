const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const landingPath = path.join(__dirname, '../data/landing.json');

router.get('/', (req, res) => {
  try {
    const data = fs.readFileSync(landingPath, 'utf8');
    res.json(JSON.parse(data));
  } catch (err) {
    res.status(500).json({ error: 'Failed to load landing data' });
  }
});

module.exports = router;
