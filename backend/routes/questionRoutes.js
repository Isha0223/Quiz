import express from "express";
import Question from "../models/question.js";

const router = express.Router();

// ✅ Correct route: only ":language" here, since "/api/questions" is added in server.js
router.get("/:language", async (req, res) => {
  try {
    const { language } = req.params;
    console.log("🧠 Fetching questions for language:", language);

    const questions = await Question.find({ language });

    if (!questions || questions.length === 0) {
      return res.status(404).json({ message: "No questions found" });
    }

    res.json(questions);
  } catch (error) {
    console.error("❌ Error fetching questions:", error);
    res.status(500).json({ message: "Server Error" });
  }
});

export default router;
