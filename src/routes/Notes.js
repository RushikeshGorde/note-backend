const express = require("express");
const router = express.Router();
const Note = require("../model/note");

router.post("/list", async (req, res) => {
  const notes = await Note.find({ userid: req.body.userid });
  res.json(notes);
});

router.post("/add", async (req, res) => {
  const newnote = new Note(req.body);
  await newnote.save();
  res.json({ message: "Note added successfully" });
});

router.put("/update/:id", async (req, res) => {
  await Note.updateOne({ id: req.params.id }, {
    $set: {
      title: req.body.title,
      content: req.body.content
    }
  });
  res.json({ message: "Note updated successfully" });
});

router.delete("/delete", async (req, res) => {
  await Note.deleteOne({ id: req.body.id });
  res.json({ message: "Note deleted successfully" });
});

module.exports = router;
