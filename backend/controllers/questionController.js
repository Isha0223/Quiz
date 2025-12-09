import Question from "../models/Question.js";

// GET: All questions for a language
export const getQuestionsByLanguage = async (req, res) => {
  try {
    const { language } = req.params;

    const questions = await Question.find({ language });

    if (!questions.length) {
      return res.status(404).json({
        message: `No questions found for ${language}`,
      });
    }

    res.json(questions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET: Questions by language + type
export const getQuestionsByType = async (req, res) => {
  try {
    const { language, type } = req.params;

    const questions = await Question.find({ 
      language, 
      questionType: type 
    });

    if (!questions.length) {
      return res.status(404).json({
        message: `No ${type} questions found for ${language}`,
      });
    }

    res.json(questions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
