import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ScorePage.css";

export default function ScorePage() {
  const navigate = useNavigate();

  /* ================= USER ================= */
  const username = localStorage.getItem("username") || "Guest";

  /* ================= QUIZ META ================= */
  const quizLanguage =
    localStorage.getItem("quizLanguage") || "Not Selected";
  const quizType =
    localStorage.getItem("quizType") || "Not Selected";

  /* ================= SCORE ================= */
  const score = Number(localStorage.getItem("score")) || 0;
  const total =
    Number(localStorage.getItem("totalQuestions")) || 0;
  const percentage = total
    ? Math.round((score / total) * 100)
    : 0;

  /* ================= ANSWERS ================= */
  const userAnswers =
    JSON.parse(localStorage.getItem("userAnswers")) || [];
  const correctAnswers =
    JSON.parse(localStorage.getItem("correctAnswers")) || [];

  const [showAnswers, setShowAnswers] = useState(false);

  /* ================= LEADERBOARD ================= */
  const [leaderboard, setLeaderboard] = useState(() => {
    const saved =
      JSON.parse(localStorage.getItem("leaderboard")) || [];

    const exists = saved.some(
      s =>
        s.name === username &&
        s.language === quizLanguage &&
        s.type === quizType &&
        s.score === score
    );

    if (!exists) {
      const updated = [
        ...saved,
        {
          id: Date.now(),
          name: username,
          language: quizLanguage,
          type: quizType,
          score,
          percent: percentage,
        },
      ];
      localStorage.setItem(
        "leaderboard",
        JSON.stringify(updated)
      );
      return updated;
    }

    return saved;
  });

  /* ================= DELETE ================= */
  const deleteScore = id => {
    const updated = leaderboard.filter(l => l.id !== id);
    setLeaderboard(updated);
    localStorage.setItem(
      "leaderboard",
      JSON.stringify(updated)
    );
  };

  return (
    <div className="score-container">
      <h1>🎉 Quiz Completed</h1>

      <h3>
        Language: <b>{quizLanguage}</b> | Type:{" "}
        <b>{quizType}</b>
      </h3>

      <h2>
        {score} / {total} ({percentage}%)
      </h2>

      {/* ================= PROGRESS BAR ================= */}
      <div className="progress-wrapper">
        <div
          className="progress-bar"
          style={{ width: `${percentage}%` }}
        >
          {percentage}%
        </div>
      </div>

      {/* ================= ACTION BUTTONS ================= */}
      <div className="action-buttons">
        <button onClick={() => setShowAnswers(p => !p)}>
          {showAnswers ? "Hide Answers" : "View Answers"}
        </button>

        <button onClick={() => navigate("/select")}>
          Retake Quiz
        </button>

        <button onClick={() => navigate("/")}>
          Back To Home
        </button>
      </div>

      {/* ================= LEADERBOARD ================= */}
      <h2>🏆 Leaderboard</h2>

      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Language</th>
            <th>Type</th>
            <th>Score</th>
            <th>%</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {leaderboard.map((u, i) => (
            <tr
              key={u.id}
              className={u.name === username ? "highlight" : ""}
            >
              <td>{i + 1}</td>
              <td>{u.name}</td>
              <td>{u.language}</td>
              <td>{u.type}</td>
              <td>{u.score}</td>
              <td>{u.percent}%</td>
              <td>
                <button onClick={() => deleteScore(u.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ================= ANSWER REVIEW ================= */}
      {showAnswers && (
        <>
          <h2>📝 Answer Review</h2>

          {userAnswers.map((ans, i) => {
            const correct = correctAnswers[i];
            const isCorrect =
              ans &&
              correct &&
              ans.toLowerCase() === correct.toLowerCase();

            return (
              <div
                key={i}
                className={isCorrect ? "correct" : "wrong"}
              >
                <p>
                  <b>Q{i + 1}</b>
                </p>
                <p>Your Answer: {ans || "—"}</p>
                <p>
                  Correct Answer: {correct || "—"}
                </p>
              </div>
            );
          })}
        </>
      )}
    </div>
  );
}
