// QuizPage.js
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./Quiz.css";

export default function QuizPage() {
  const { language, type } = useParams();
  const navigate = useNavigate();

  const fixedType = type.toLowerCase(); // mcq | fillblank | openended

  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [userInput, setUserInput] = useState("");
  const [score, setScore] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  // ✅ answers stored in state (ESLint-safe)
  const [userAnswers, setUserAnswers] = useState([]);
  const [correctAnswers, setCorrectAnswers] = useState([]);

  const current = questions[index];
  const isLast = index === questions.length - 1;

  /* ================= SAVE QUIZ META ================= */
  useEffect(() => {
    localStorage.setItem("quizLanguage", language);
    localStorage.setItem("quizType", fixedType);

    // reset previous quiz data
    localStorage.removeItem("score");
    localStorage.removeItem("totalQuestions");
    localStorage.removeItem("tempUserAnswers");
    localStorage.removeItem("tempCorrectAnswers");
  }, [language, fixedType]);

  /* ================= FETCH QUESTIONS ================= */
  useEffect(() => {
    setIsLoading(true);
    setQuestions([]);
    setIndex(0);
    setScore(0);
    setSelected(null);
    setUserInput("");
    setUserAnswers([]);
    setCorrectAnswers([]);

    fetch(
      `http://localhost:5000/api/questions?language=${language}&type=${fixedType}`
    )
      .then(res => res.json())
      .then(data => setQuestions(data?.questions || []))
      .catch(() => setQuestions([]))
      .finally(() => setIsLoading(false));
  }, [language, fixedType]);

  /* ================= RESTORE ANSWER (PREV/NEXT) ================= */
  useEffect(() => {
    if (!current) return;

    const saved = userAnswers[index];

    if (current.type === "mcq") {
      setSelected(saved || null);
      setUserInput("");
    } else {
      setUserInput(saved || "");
      setSelected(null);
    }
  }, [index, current, userAnswers]);

  /* ================= SAVE ANSWER ================= */
  const saveAnswer = () => {
    const answer = selected ?? userInput.trim();
    if (!answer) return false;

    const updatedUser = [...userAnswers];
    const updatedCorrect = [...correctAnswers];

    updatedUser[index] = answer;
    updatedCorrect[index] = current.correctAnswer;

    setUserAnswers(updatedUser);
    setCorrectAnswers(updatedCorrect);

    localStorage.setItem(
      "tempUserAnswers",
      JSON.stringify(updatedUser)
    );
    localStorage.setItem(
      "tempCorrectAnswers",
      JSON.stringify(updatedCorrect)
    );

    if (
      current.type !== "openended" &&
      answer.toLowerCase() ===
        current.correctAnswer.toLowerCase()
    ) {
      setScore(p => p + 1);
    }

    return true;
  };

  /* ================= NAVIGATION ================= */
  const goNext = () => {
    if (!saveAnswer()) return;
    setIndex(p => p + 1);
  };

  const goPrev = () => {
    if (index === 0) return;
    setIndex(p => p - 1);
  };

  /* ================= FINISH ================= */
  const finishQuiz = () => {
    saveAnswer();

    localStorage.setItem("score", score);
    localStorage.setItem(
      "totalQuestions",
      questions.length
    );
    localStorage.setItem(
      "userAnswers",
      JSON.stringify(userAnswers)
    );
    localStorage.setItem(
      "correctAnswers",
      JSON.stringify(correctAnswers)
    );

    navigate("/score");
  };

  /* ================= UI STATES ================= */
  if (isLoading) return <h2 className="loading">Loading...</h2>;
  if (!questions.length)
    return <h2>No questions available</h2>;

  /* ================= UI ================= */
  return (
    <div className="quiz-page">
      <div className="quiz-container">
        <h2 className="quiz-title">
          {language.toUpperCase()} •{" "}
          {fixedType.toUpperCase()}
        </h2>

        <h3 className="quiz-question">
          Q{index + 1}. {current.question}
        </h3>

        {/* ===== MCQ ===== */}
        {current.type === "mcq" &&
          current.options.map((opt, i) => (
            <button
              key={i}
              className={`quiz-option ${
                selected === opt ? "selected" : ""
              }`}
              onClick={() => setSelected(opt)}
            >
              {opt}
            </button>
          ))}

        {/* ===== FILL BLANK ===== */}
        {current.type === "fillblank" && (
          <input
            className="quiz-input"
            placeholder="Type your answer..."
            value={userInput}
            onChange={e =>
              setUserInput(e.target.value)
            }
          />
        )}

        {/* ===== OPEN ENDED ===== */}
        {current.type === "openended" && (
          <textarea
            className="quiz-textarea"
            placeholder="Write your answer..."
            value={userInput}
            onChange={e =>
              setUserInput(e.target.value)
            }
          />
        )}

        <div className="quiz-nav">
          <button
            disabled={index === 0}
            onClick={goPrev}
          >
            ← Previous
          </button>

          <button
            onClick={isLast ? finishQuiz : goNext}
          >
            {isLast ? "Submit Quiz" : "Next →"}
          </button>
        </div>

        <p className="quiz-footer">
          Question {index + 1}/{questions.length} | Score:{" "}
          {score}
        </p>
      </div>
    </div>
  );
}
