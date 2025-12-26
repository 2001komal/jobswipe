const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const aboutPath = path.join(__dirname, '../data/about.json');

router.get('/', (req, res) => {
  try {
    const data = fs.readFileSync(aboutPath, 'utf8');
    res.json(JSON.parse(data));
  } catch (err) {
    res.status(500).json({ error: 'Failed to load about data' });
  }
});

module.exports = router;
