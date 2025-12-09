import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./ScorePage.css";

export default function ScorePage() {
  const location = useLocation();
  const navigate = useNavigate();

  const { score = 0, total = 10, language = "Unknown", user = "User" } =
    location.state || {};

  const [percent, setPercent] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const p = Math.round((score / total) * 100);
    setPercent(p);

    if (p >= 90) setMessage("Excellent 🎉");
    else if (p >= 70) setMessage("Good Job 👍");
    else if (p >= 50) setMessage("Keep Improving 💪");
    else setMessage("Try Again 😅");
  }, [score, total]);


  const submitFeedback = async () => {
    if (!feedback.trim()) return alert("Write feedback first!");

    await fetch("/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user, language, score, total, percent, feedback }),
    });

    alert("Thank you for your feedback!");
    setFeedback("");
  };

  const handleRetake = () => {
    navigate("/select", { state: { autoSelect: language } });
  };

  return (
    <div className="score-container">
      <div className="score-card">
        {/* Circle Score UI */}
        <div className="score-circle">
          <div className="inner-circle">
            <p className="circle-title">Your Score</p>
            <p className="circle-score">{score}/{total}</p>
          </div>
        </div>

        <p className="score-percent">{percent}%</p>
        <h2 className="score-message">{message}</h2>
        <p className="score-user-text">Great job, {user}! You Completed the {language} Quiz</p>

        {/* Progress Bar */}
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${percent}%` }}></div>
        </div>

        {/* Feedback */}
        <textarea
          placeholder="Write your feedback..."
          className="feedback-box"
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
        />

        <button className="btn submit-btn" onClick={submitFeedback}>
          Submit Feedback
        </button>

        <button className="btn retake-btn" onClick={handleRetake}>
          Retake Quiz
        </button>

        <button className="btn home-btn" onClick={() => navigate("/")}>
          Back to Home
        </button>
      </div>
    </div>
  );
}
