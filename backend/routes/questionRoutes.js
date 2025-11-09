import express from "express";
import Question from "../models/question.js";

const router = express.Router();

router.get("/:language", async (req, res) => {
  try {
    const { language } = req.params;
    const questions = await Question.find({ language });

    if (!questions || questions.length === 0) {
      return res.status(404).json({ message: "No questions found for this language" });
    }

    res.json(questions);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

export default router;
