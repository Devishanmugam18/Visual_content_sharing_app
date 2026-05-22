// Create Express router for:
// GET /api/pins
// POST /api/pins
// PATCH /api/pins/:id/save
// DELETE /api/pins/:id
// Import controller functions
const express = require("express");
const router = express.Router();
const {
  getPins,
  createPin,
  toggleSavePin,
  deletePin,
} = require("../controllers/pinController");

router.get("/", getPins);
router.post("/", createPin);
router.patch("/:id/save", toggleSavePin);
router.delete("/:id", deletePin);

module.exports = router;
