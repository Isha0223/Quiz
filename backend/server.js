import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import mongoose from "mongoose";
import { fileURLToPath } from "url";

const app = express();
app.use(cors());
app.use(express.json());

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
const QuestionSchema = new mongoose.Schema({
  language: String,
  type: String,
  question: String,
  options: Array,
  correctAnswer: String
});

const Question = mongoose.model("Question", QuestionSchema);

// --------------------------------------
// ⭐ SERVER START
// --------------------------------------
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});

// --------------------------------------
// ⭐ FETCH QUESTIONS API
// --------------------------------------
app.get("/api/questions", async (req, res) => {
  const { language, type } = req.query;

  if (!language || !type) {
    return res.status(400).json({ message: "Language & type required" });
  }

  const lang = language.toLowerCase().trim();
  const qType = type.toLowerCase().trim();

  // --------------------------------------
  // 1️⃣ FIRST TRY FETCHING FROM MONGODB
  // --------------------------------------
  let mongoQuestions = await Question.find({
    language: lang,
    type: qType
  });

  if (mongoQuestions.length > 0) {
    return res.json({
      source: "MongoDB",
      count: mongoQuestions.length,
      questions: mongoQuestions
    });
  }

  // --------------------------------------
  // 2️⃣ FALLBACK TO JSON FILE
  // --------------------------------------
  const filePath = path.join(__dirname, "questions", `${lang}.json`);

  if (!fs.existsSync(filePath)) {
    return res.status(404).json({
      message: "Language file not found",
      source: "JSON fallback",
      path: filePath
    });
  }

  const jsonData = JSON.parse(fs.readFileSync(filePath, "utf-8"));
  const jsonFiltered = jsonData.filter(
    (q) => q.type.toLowerCase() === qType
  );

  if (jsonFiltered.length === 0) {
    return res.json({
      message: "No questions found for this type",
      source: "Mongo + JSON BOTH empty"
    });
  }

  return res.json({
    source: "JSON file",
    count: jsonFiltered.length,
    questions: jsonFiltered
  });
});
