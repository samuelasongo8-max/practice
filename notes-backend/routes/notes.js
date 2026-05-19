const express = require("express");
const router = express.Router();

let notes = require("../data/notes");

// GET all notes
router.get("/", (req, res) => {
  res.json(notes);
});

// GET one note
router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  const note = notes.find(n => n.id === id);

  if (note) {
    res.json(note);
  } else {
    res.status(404).json({ error: "Note not found" });
  }
});

// POST new note
router.post("/", (req, res) => {
  const newNote = req.body;

  const note = {
    id: notes.length + 1,
    content: newNote.content,
    important: newNote.important || false
  };

  notes.push(note);

  res.status(201).json(note);
});

// DELETE note
router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);

  notes = notes.filter(n => n.id !== id);

  res.status(204).end();
});

module.exports = router;