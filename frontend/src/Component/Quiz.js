// QuizPage.js
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./Quiz.css";

export default function QuizPage() {
  const { language, type } = useParams();
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [userInput, setUserInput] = useState("");
  const [score, setScore] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const userAnswers = JSON.parse(localStorage.getItem("tempUserAnswers")) || [];
  const correctAnswers = JSON.parse(localStorage.getItem("tempCorrectAnswers")) || [];

  const current = questions[index];
  const isLast = index === questions.length - 1;

  const fixedType = type.toLowerCase();

  /* -----------------------------------------------------
      FETCH QUESTIONS FROM BACKEND
  ----------------------------------------------------- */
  useEffect(() => {
    setIsLoading(true);
    setQuestions([]);
    setIndex(0);
    setScore(0);

    fetch(
      `http://localhost:5000/api/questions?language=${language}&type=${fixedType}`
    )
      .then((res) => res.json())
      .then((data) => {
        setQuestions(data.questions || []);
      })
      .catch(() => alert("Server Error"))
      .finally(() => setIsLoading(false));
  }, [language, fixedType]);

  /* -----------------------------------------------------
      SAVE ANSWER & MOVE NEXT
  ----------------------------------------------------- */
  const handleSubmitAnswer = () => {
    if (!current) return;

    let answer = selected ?? userInput;
    if (!answer) return;

    const correct = current.correctAnswer
      ?.toString()
      .trim()
      .toLowerCase();

    const user = answer.toString().trim().toLowerCase();

    // Save correct answer
    correctAnswers[index] = current.correctAnswer;
    localStorage.setItem("tempCorrectAnswers", JSON.stringify(correctAnswers));

    // Save user answer
    userAnswers[index] = answer;
    localStorage.setItem("tempUserAnswers", JSON.stringify(userAnswers));

    // Score (only for MCQ & FillBlank)
    if (current.type !== "openended" && current.type !== "poll") {
      if (user === correct) {
        setScore((prev) => prev + 1);
      }
    }

    goNext();
  };

  /* -----------------------------------------------------
      NEXT QUESTION
  ----------------------------------------------------- */
  const goNext = () => {
    if (isLast) return finishQuiz();

    setSelected(null);
    setUserInput("");
    setIndex((p) => p + 1);
  };

  /* -----------------------------------------------------
      PREVIOUS QUESTION
  ----------------------------------------------------- */
  const goPrev = () => {
    if (index === 0) return;

    setIndex((p) => p - 1);
    setSelected(null);
    setUserInput("");
  };

  /* -----------------------------------------------------
      FINISH QUIZ (SAVE EVERYTHING)
  ----------------------------------------------------- */
  const finishQuiz = () => {
    localStorage.setItem("score", score);
    localStorage.setItem("totalQuestions", questions.length);
    localStorage.setItem("userAnswers", JSON.stringify(userAnswers));
    localStorage.setItem("correctAnswers", JSON.stringify(correctAnswers));
    localStorage.removeItem("tempUserAnswers");
    localStorage.removeItem("tempCorrectAnswers");

    // Leaderboard update
    const username = localStorage.getItem("userName") || "User";
    const percentage = Math.round((score / questions.length) * 100);

    const leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];

    leaderboard.push({
      name: username,
      score: score,
      percent: percentage,
    });

    localStorage.setItem("leaderboard", JSON.stringify(leaderboard));

    navigate("/score");
  };

  /* -----------------------------------------------------
      UI STATES
  ----------------------------------------------------- */

  if (isLoading)
    return (
      <div className="quiz-loading">
        <h1>Loading...</h1>
        <p>Fetching {language} / {fixedType} questions...</p>
      </div>
    );

  if (questions.length === 0)
    return (
      <div className="quiz-no-data">
        <h1>No Questions Found 😥</h1>
        <p>No {fixedType} questions found for {language}.</p>
        <button className="btn-back" onClick={() => navigate("/select")}>
          Go Back
        </button>
      </div>
    );

  /* -----------------------------------------------------
      MAIN QUIZ UI
  ----------------------------------------------------- */
  return (
    <div className="quiz-container">
      <h2 className="quiz-title">
        {language.toUpperCase()} • {fixedType.toUpperCase()}
      </h2>

      <div className="quiz-card">
        <h3 className="quiz-question">
          Q{index + 1}: {current.question}
        </h3>

        {/* ---------- MCQ ---------- */}
        {current.type === "mcq" &&
          current.options?.map((option, i) => {
            let style = "quiz-option";
            if (selected !== null) {
              if (option === current.correctAnswer) style += " correct";
              else if (option === selected) style += " wrong";
            }

            return (
              <button
                key={i}
                className={style}
                disabled={selected !== null}
                onClick={() => selected === null && setSelected(option)}
              >
                {option}
              </button>
            );
          })}

        {/* ---------- Fill in Blank ---------- */}
        {current.type === "fillblank" && (
          <input
            className="quiz-input"
            placeholder="Enter your answer..."
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
          />
        )}

        {/* ---------- Open Ended ---------- */}
        {current.type === "openended" && (
          <textarea
            className="quiz-textarea"
            placeholder="Write your answer..."
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
          ></textarea>
        )}

        {/* ---------- Poll ---------- */}
        {current.type === "poll" &&
          current.options?.map((opt, i) => (
            <button
              key={i}
              className={`quiz-option ${selected === opt ? "selected" : ""}`}
              onClick={() => setSelected(opt)}
            >
              {opt}
            </button>
          ))}

        {/* ---------- Navigation ---------- */}
        <div className="quiz-navigation">
          <button
            className="btn-prev"
            disabled={index === 0}
            onClick={goPrev}
          >
            ← Previous
          </button>

          <button
            className="btn-next"
            onClick={handleSubmitAnswer}
            disabled={
              current.type === "mcq" ? selected === null : userInput.trim() === ""
            }
          >
            {isLast ? "Submit Quiz" : "Next →"}
          </button>
        </div>

        <div className="quiz-footer">
          <p className="quiz-counter">
            Question {index + 1} / {questions.length}
          </p>
          <p className="quiz-score">Score: {score}</p>
        </div>
      </div>
    </div>
  );
}
