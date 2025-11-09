import fs from "fs";
import path from "path";

const __dirname = path.resolve();

// Optional: if you plan to store JSON files
const languageFileMap = {
  python: "python.json",
  java: "java.json",
  c: "c.json",
  javascript: "javascript.json",
  html: "html.json",
  css: "css.json",
};

// ✅ Controller to get questions by language
export const getQuestionsByLanguage = async (req, res) => {
  const { language } = req.params;

  try {
    // Optional — read from JSON file if exists
    const fileName = languageFileMap[language.toLowerCase()];
    const filePath = path.join(__dirname, "data", fileName || "");

    if (fs.existsSync(filePath)) {
      const data = fs.readFileSync(filePath, "utf8");
      const questions = JSON.parse(data);
      return res.json(questions);
    }

    // ✅ Fallback sample questions (if no JSON file or DB yet)
    const sample = {
      javascript: [
        { question: "What is closure in JS?", options: ["A", "B", "C"], answer: "A" },
      ],
      python: [
        { question: "What is a list?", options: ["A", "B"], answer: "B" },
      ],
    };

    const questions = sample[language.toLowerCase()];
    if (!questions) {
      return res.status(404).json({ message: `No questions found for ${language}` });
    }

    res.json(questions);
  } catch (err) {
    console.error("❌ Error loading questions:", err);
    res.status(500).json({ message: "Server error while fetching questions" });
  }
};
