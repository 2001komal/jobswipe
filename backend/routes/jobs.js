const express = require("express");
const router = express.Router();
const fs = require("fs");
const path = require("path");

const jobsPagePath = path.join(__dirname, "../data/jobsPage.json");

// Get all jobs
router.get("/", (req, res) => {
  try {
    const data = fs.readFileSync(jobsPagePath, "utf8")

    res.json({"data" : {  
        "success": true,  
        "jobs": JSON.parse(data),
        "message": "..."
    }});
  } catch (err) {
    res.status(500).json({ error: "Failed to load jobs" });
  }
});



module.exports = router;
