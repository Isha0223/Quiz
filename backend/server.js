import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import fs from "fs";
import path from "path";

import Feedback from "./models/Feedback.js";
import Question from "./models/Question.js"; // ✅ Ensure this exists

const app = express();
app.use(cors());
app.use(express.json());

/* ----------------------------- ✅ QUIZ JSON ROUTES ----------------------------- */
// Get quiz questions from JSON files by language (HTML, CSS, JS)
app.get("/api/questions/:language", (req, res) => {
  const { language } = req.params;
  const filePath = path.join(process.cwd(), "data", `${language}.json`);

  if (fs.existsSync(filePath)) {
    const questions = JSON.parse(fs.readFileSync(filePath, "utf-8"));
    res.json(questions);
  } else {
    res.status(404).json({ error: `Questions not found for ${language}` });
  }
});

/* ----------------------------- ✅ FEEDBACK ROUTES ----------------------------- */
// Get all feedback
app.get("/api/feedback", async (req, res) => {
  try {
    const feedbacks = await Feedback.find();
    res.json(feedbacks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Post new feedback
app.post("/api/feedback", async (req, res) => {
  const { text, date } = req.body;
  try {
    const newFeedback = new Feedback({ text, date });
    await newFeedback.save();
    res.json(newFeedback);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/* ----------------------------- ✅ QUESTION CRUD ROUTES ----------------------------- */

// ✅ POST: Add new question (MongoDB + JSON file per section)
app.post("/api/questions", async (req, res) => {
  try {
    const questionData = req.body;

    // 1️⃣ Save to MongoDB
    const newQuestion = new Question(questionData);
    await newQuestion.save();

    // 2️⃣ Save also to section JSON (e.g., html.json)
    const section = questionData.section?.toLowerCase() || "general";
    const sectionFile = path.join(process.cwd(), "data", `${section}.json`);

    let existing = [];
    if (fs.existsSync(sectionFile)) {
      existing = JSON.parse(fs.readFileSync(sectionFile, "utf-8"));
    }

    existing.push(questionData);
    fs.writeFileSync(sectionFile, JSON.stringify(existing, null, 2), "utf-8");

    // 3️⃣ Update master JSON (allQuestions.json)
    const allQuestions = await Question.find();
    const allFile = path.join(process.cwd(), "data", "allQuestions.json");
    fs.writeFileSync(allFile, JSON.stringify(allQuestions, null, 2));

    res.status(201).json({ message: "✅ Question added to DB and JSON", newQuestion });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "❌ Error adding question", error: err.message });
  }
});

// ✅ GET: Fetch all questions from MongoDB
app.get("/api/questions/:lang", async (req, res) => {
  try {
    const lang = req.params.lang.toLowerCase();
    const questions = await Question.find({ section: lang });

    if (!questions || questions.length === 0) {
      return res.status(404).json({ message: "No questions found" });
    }

    res.json(questions);

  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

/* ----------------------------- ✅ MONGODB CONNECTION ----------------------------- */
mongoose
  .connect("mongodb://127.0.0.1:27017/quiz", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

/* ----------------------------- ✅ START SERVER ----------------------------- */
app.listen(5000, () => console.log("🚀 Server running on port 5000"));
