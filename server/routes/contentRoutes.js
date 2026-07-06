const express = require("express");
const router = express.Router();
const { getProjects, getServices } = require("../controllers/contentController");

router.get("/projects", getProjects);
router.get("/services", getServices);

module.exports = router;