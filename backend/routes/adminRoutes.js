import express from "express";
import Question from "../models/Question.js";

const router = express.Router();

// Add question
router.post("/add-question", async (req, res) => {
  try {
    const q = new Question(req.body);
    await q.save();
    res.json(q);
  } catch (err) {
    res.status(500).json({ error: "Failed to add question" });
  }
});

// Get all
router.get("/questions", async (req, res) => {
  const q = await Question.find();
  res.json(q);
});

// Delete
router.delete("/delete/:id", async (req, res) => {
  await Question.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

export default router;
