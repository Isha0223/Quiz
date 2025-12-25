import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
app.use(cors());
app.use(express.json());

// --------------------------------------
// ⭐ PATH SETUP
// --------------------------------------
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// --------------------------------------
// ⭐ MONGO CONNECTION
// --------------------------------------
mongoose
  .connect("mongodb://127.0.0.1:27017/quizdb")
  .then(() => console.log("✔ MongoDB connected"))
  .catch((err) => console.log("❌ MongoDB error:", err));

// --------------------------------------
// ⭐ QUESTION MODEL
// --------------------------------------
const QuestionSchema = new mongoose.Schema(
  {
    question: String,
    options: [String],
    correctAnswer: String,
    category: String,     // HTML, CSS, JS etc
    type: String          // MCQ, Fill, Poll
  },
  { timestamps: true }
);

const Question = mongoose.model("Question", QuestionSchema);

// --------------------------------------
// ⭐ ADMIN ROUTES
// --------------------------------------

/* ➕ ADD QUESTION */
app.post("/api/admin/add-question", async (req, res) => {
  try {
    const mapType = {
      "MCQ": "multiple choice",
      "Fill in the Blank": "fill in the blank",
      "Open Ended": "open ended"
    };

    const payload = {
      question: req.body.question,
      options: req.body.options,
      correctAnswer: req.body.correctAnswer,
      category: req.body.category.toLowerCase().trim(),
      type: mapType[req.body.type] || req.body.type.toLowerCase()
    };

    const saved = await Question.create(payload);
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ message: "Failed to save question" });
  }
});



/* 📄 GET ALL QUESTIONS */
app.get("/api/admin/questions", async (req, res) => {
  try {
    const questions = await Question.find().sort({ createdAt: -1 });
    res.json(questions);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch questions" });
  }
});

/* ❌ DELETE QUESTION */
app.delete("/api/admin/delete/:id", async (req, res) => {
  try {
    await Question.findByIdAndDelete(req.params.id);
    res.json({ message: "Question deleted" });
  } catch (err) {
    res.status(500).json({ message: "Delete failed" });
  }
});

// --------------------------------------
// ⭐ USER FETCH QUESTIONS API (Mongo → JSON fallback)
// --------------------------------------
app.get("/api/questions", async (req, res) => {
  const { language, type } = req.query;

  if (!language || !type) {
    return res.status(400).json({ message: "Language & type required" });
  }

  const lang = language.toLowerCase().trim();
  const qType = type.toLowerCase().trim();

  // 1️⃣ MongoDB first
  const mongoQuestions = await Question.find({
    category: lang,
    type: qType
  });

  if (mongoQuestions.length > 0) {
    return res.json({
      source: "MongoDB",
      count: mongoQuestions.length,
      questions: mongoQuestions
    });
  }

  // 2️⃣ JSON fallback
  const filePath = path.join(__dirname, "questions", `${lang}.json`);

  if (!fs.existsSync(filePath)) {
    return res.status(404).json({
      message: "Language file not found",
      source: "JSON fallback"
    });
  }

  const jsonData = JSON.parse(fs.readFileSync(filePath, "utf-8"));
  const filtered = jsonData.filter(
    (q) => q.type.toLowerCase() === qType
  );

  if (filtered.length === 0) {
    return res.json({
      message: "No questions found",
      source: "Mongo + JSON empty"
    });
  }

  res.json({
    source: "JSON file",
    count: filtered.length,
    questions: filtered
  });
});

// --------------------------------------
// ⭐ SERVER START
// --------------------------------------
app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});
