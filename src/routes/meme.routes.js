const express = require("express");
const router = express.Router();
const memeController = require("../controllers/meme.controller");

router.get("/", memeController.getMeme);

module.exports = router;
