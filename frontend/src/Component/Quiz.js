import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./Quiz.css";

export default function Quiz() {
  const { language } = useParams();
  const navigate = useNavigate();

  const [questions, setQuestions] = useState(null);
  const [error, setError] = useState("");
  const [index, setIndex] = useState(0);

  const [selectedIndex, setSelectedIndex] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);
  const [score, setScore] = useState(0);

  useEffect(() => {
    if (!language) return;
    fetch(`http://localhost:5000/api/questions/${language}`)
      .then((res) => res.json())
      .then((data) => {
        if (!Array.isArray(data) || data.length === 0) {
          setError("No questions found.");
          return;
        }
        setQuestions(data);
      })
      .catch(() => setError("Failed to load questions"));
  }, [language]);

  if (error) return <p className="quiz-msg error">{error}</p>;
  if (!questions) return <p className="quiz-msg">Loading questions...</p>;

  const q = questions[index];

  const handleOptionClick = (opt, i) => {
    // block clicking if already selected
    if (selectedIndex !== null) return;

    setSelectedIndex(i);

    if (opt === q.correctAnswer) {
      setIsCorrect(true);
      setScore((s) => s + 1);
    } else {
      setIsCorrect(false);
    }
  };

  const handleNext = () => {
    if (index < questions.length - 1) {
      setIndex((idx) => idx + 1);
      setSelectedIndex(null);
      setIsCorrect(null);
    }
  };

  const handlePrev = () => {
    if (index > 0) {
      setIndex((idx) => idx - 1);
      setSelectedIndex(null);
      setIsCorrect(null);
    }
  };

  const handleSubmit = () => {
  const percentage = (score / questions.length) * 100;

  const rating =
    percentage >= 90
      ? "Excellent"
      : percentage >= 75
      ? "Good"
      : percentage >= 60
      ? "Average"
      : "Bad";

  const newScoreData = {
    score,
    total: questions.length,
    percentage,
    rating,
    date: new Date().toLocaleString(),
  };

  const saved = localStorage.getItem("languageScores");
  const existingScores = saved ? JSON.parse(saved) : {};

  existingScores[language] = newScoreData;

  localStorage.setItem("languageScores", JSON.stringify(existingScores));

  navigate("/score");
};

  const isLast = index === questions.length - 1;

  return (
    <div className="quiz-container">
      <header className="quiz-header">
        <h2 className="quiz-title">{language ? language.toUpperCase() : "Quiz"} Quiz</h2>
        <div className="quiz-progress">Question {index + 1} of {questions.length}</div>
      </header>

      <main className="quiz-main">
        <div className="question-text">{q.question}</div>

        <div className="options-list" role="list">
          {q.options.map((opt, i) => {
            let optClass = "option";
            // styling rules:
            // - if user hasn't selected anything -> normal
            // - if selected and correct -> selected correct (green)
            // - if selected and wrong -> selected wrong (red) for selected; show correct option as green
            if (selectedIndex !== null) {
              if (i === selectedIndex) {
                optClass += isCorrect ? " correct selected" : " wrong selected";
              } else if (opt === q.correctAnswer) {
                // reveal the correct answer whenever a selection was made
                optClass += " correct";
              } else {
                optClass += " disabled";
              }
            } else {
              optClass += " hoverable";
            }

            return (
              <button
                key={i}
                className={optClass}
                onClick={() => handleOptionClick(opt, i)}
                disabled={selectedIndex !== null}
                aria-pressed={selectedIndex === i}
                >

                <span className="option-index">{String.fromCharCode(65 + i)}</span>
                <span className="option-text">{opt}</span>
              </button>
            );
          })}
        </div>

        {/* Feedback row: only visible after a selection */}
        {selectedIndex !== null && (
          <div className="feedback-row">
            {isCorrect ? (
              <div className="feedback correct">
                ✅ Correct!
              </div>
            ) : (
              <div className="feedback wrong">
                ❌ Wrong — correct answer: <strong>{q.correctAnswer}</strong>
              </div>
            )}
          </div>
        )}
      </main>

      <footer className="nav-buttons">
        <button
          onClick={handlePrev}
          disabled={index === 0}
          className="btn prev-btn"
        >
          ← Prev
        </button>

        {!isLast ? (
          <button
            onClick={handleNext}
            disabled={selectedIndex === null}
            className="btn next-btn"
          >
            Next →
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            disabled={selectedIndex === null}
            className="btn submit-btn"
          >
            Submit
          </button>
        )}
      </footer>
    </div>
  );
}
