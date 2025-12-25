const express = require("express");
const fs = require("fs");
const path = require("path");
const router = express.Router();

const filePath = path.join(__dirname, "../data/questions.json");

// Helper functions
const readQuestions = () => {
  const data = fs.readFileSync(filePath, "utf8");
  return JSON.parse(data);
};

const writeQuestions = (data) => {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
};

/* ---------------- ADD QUESTION ---------------- */
router.post("/add-question", (req, res) => {
  const questions = readQuestions();

  const newQuestion = {
    _id: Date.now().toString(),   // unique id
    ...req.body,
  };

  questions.push(newQuestion);
  writeQuestions(questions);

  res.status(201).json(newQuestion);
});

/* ---------------- GET ALL QUESTIONS ---------------- */
router.get("/questions", (req, res) => {
  const questions = readQuestions();
  res.json(questions);
});

/* ---------------- DELETE QUESTION ---------------- */
router.delete("/delete/:id", (req, res) => {
  const { id } = req.params;
  let questions = readQuestions();

  questions = questions.filter((q) => q._id !== id);
  writeQuestions(questions);

  res.json({ message: "Question deleted" });
});

module.exports = router;
