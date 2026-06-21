const express = require("express");

const {
  analyzeProfile,
  getProfiles,
  getProfile,
} = require("../controllers/githubController");

const router = express.Router();

router.post("/analyze/:username", analyzeProfile);

router.get("/profiles", getProfiles);

router.get("/profiles/:username", getProfile);

module.exports = router;