const express = require("express");
const router = express.Router();

const {
  addNote,
  getNotes,
  updateNote,
  deleteNote,
  searchNotes,
} = require("../controllers/noteController");

const { protect } = require("../middleware/authMiddleware");

// Add Note
router.post("/add", protect, addNote);

// Search Notes
router.get("/search", protect, searchNotes);

// Get All Notes
router.get("/", protect, getNotes);

// Update Note
router.put("/update/:id", protect, updateNote);

// Delete Note
router.delete("/delete/:id", protect, deleteNote);

module.exports = router;