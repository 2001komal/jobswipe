const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const blogsPath = path.join(__dirname, '../data/blogs.json');

router.get('/', (req, res) => {
  try {
    const data = fs.readFileSync(blogsPath, 'utf8');
    res.json(JSON.parse(data));
  } catch (err) {
    res.status(500).json({ error: 'Failed to load blogs' });
  }
});

router.get('/:id', (req, res) => {
  try {
    const data = fs.readFileSync(blogsPath, 'utf8');
    const blogs = JSON.parse(data);
    const blog = blogs.find(b => b.id === parseInt(req.params.id));
    if (!blog) return res.status(404).json({ error: 'Not found' });
    res.json(blog);
  } catch (err) {
    res.status(500).json({ error: 'Failed to load blog' });
  }
});

module.exports = router;
