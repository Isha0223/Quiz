import mongoose from "mongoose";
import fs from "fs";
import dotenv from "dotenv";
import Question from "./models/question.js";

dotenv.config();

// ✅ MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => {
    console.error("❌ MongoDB connection failed:", err);
    process.exit(1);
  });

// ✅ Function to import questions
const importData = async () => {
  try {
    const files = [
      { path: "./data/html.json", language: "html" },
      { path: "./data/css.json", language: "css" },
      { path: "./data/javascript.json", language: "javascript" },
      { path: "./data/python.json", language: "python" },
      { path: "./data/java.json", language: "java" },
      { path: "./data/c.json", language: "c" },
    ];

    for (const file of files) {
      const data = JSON.parse(fs.readFileSync(file.path, "utf-8"));

      const validQuestions = data
        .map((q, i) => {
          // 🧠 Auto-detect or set answer
          let answer = q.answer;

          if (!answer && typeof q.correctIndex === "number" && q.options) {
            answer = q.options[q.correctIndex];
          } else if (!answer && q.correct_option && q.options) {
            const idx = parseInt(q.correct_option);
            answer = q.options[idx] || q.correct_option;
          } else if (!answer && q.correctAnswer) {
            answer = q.correctAnswer;
          }

          if (!answer) {
            console.warn(`⚠️ Missing "answer" in ${file.language} question #${i + 1}`);
            return null; // skip
          }

          return {
            ...q,
            language: file.language,
            answer,
          };
        })
        .filter((q) => q !== null);

      if (validQuestions.length === 0) {
        console.warn(`⚠️ No valid questions found for ${file.language}, skipping...`);
        continue;
      }

      await Question.insertMany(validQuestions);
      console.log(`✅ Imported ${validQuestions.length} ${file.language.toUpperCase()} questions`);
    }

    console.log("🎉 All questions imported successfully!");
    process.exit(0);
  } catch (err) {
    console.error("❌ Error importing data:", err);
    process.exit(1);
  }
};

// ✅ Run import function
importData();
