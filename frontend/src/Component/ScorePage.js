import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ScorePage.css";

/**
 * ScorePage
 * - Loads languageScores from localStorage key "languageScores" (object keyed by language)
 * - Shows per-language cards with percentage, progress bar, rating badge, date
 * - Shows current user name (localStorage.username) or "Guest"
 * - Feedback textarea posts to /api/feedback and refreshes feedback list
 * - Actions: Take quiz, Clear scores, Export JSON
 *
 * NOTE: If you used a different localStorage shape, adapt the parsing code below.
 */
const ScorePage = () => {
  const navigate = useNavigate();
  const [languageScores, setLanguageScores] = useState({});
  const [feedback, setFeedback] = useState("");
  const [feedbackList, setFeedbackList] = useState([]);
  const [loadingFeedback, setLoadingFeedback] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // try to show user avatar (uploaded file path provided in conversation)
  const avatarSrc = "/mnt/data/908b08d0-42cd-48d5-9108-375b95698bc4.png";

  // compute username
  const username = localStorage.getItem("username") || "Guest";

  useEffect(() => {
    // load scores
    const saved = localStorage.getItem("languageScores");
    if (saved) {
      try {
        setLanguageScores(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse saved languageScores:", e);
        setLanguageScores({});
      }
    }

    // load feedbacks
    loadFeedbacks();
  }, []);

  const loadFeedbacks = async () => {
    setLoadingFeedback(true);
    try {
      const res = await fetch("http://localhost:5000/api/feedback");
      if (!res.ok) {
        throw new Error("Network response not ok");
      }
      const data = await res.json();
      setFeedbackList(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to fetch feedbacks:", err);
      setFeedbackList([]);
    } finally {
      setLoadingFeedback(false);
    }
  };

  // rating label based on percentage
  const getRatingLabel = (pct) => {
    if (pct >= 90) return "Excellent";
    if (pct >= 80) return "Very Good";
    if (pct >= 70) return "Good";
    if (pct >= 60) return "Average";
    return "Needs Improvement";
  };

  const getRatingColor = (pct) => {
    if (pct >= 90) return "#2ecc71"; // green
    if (pct >= 80) return "#1e90ff"; // blue
    if (pct >= 70) return "#f1c40f"; // yellow
    if (pct >= 60) return "#ff8c00"; // orange
    return "#e74c3c"; // red
  };

  const clearAllScores = () => {
  // eslint-disable-next-line no-restricted-globals
  const ok = window.confirm("Are you sure you want to clear all scores?");
  if (!ok) return;

  setLanguageScores({});
  localStorage.removeItem("languageScores");
};

  const takeQuiz = () => {
    navigate("/Select");
  };

  const exportScores = () => {
    const dataStr = JSON.stringify(languageScores, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "quiz-scores.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFeedbackSubmit = async (e) => {
    e.preventDefault();
    if (!feedback.trim()) {
      alert("Please enter feedback before submitting.");
      return;
    }
    setSubmitting(true);
    const payload = {
      text: feedback.trim(),
      user: username,
      date: new Date().toLocaleString(),
    };

    try {
      const res = await fetch("http://localhost:5000/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error("Failed to save feedback");
      }

      setFeedback("");
      await loadFeedbacks();
    } catch (err) {
      console.error("Error posting feedback:", err);
      alert("Failed to save feedback. Try again later.");
    } finally {
      setSubmitting(false);
    }
  };

  const languages = Object.keys(languageScores);

  return (
    <div className="score-page-root">
      <header className="score-header">
        <div className="header-left">
          <div className="avatar-wrap">
            {/* optional avatar (provided image path) */}
            <img src={avatarSrc} alt="avatar" className="avatar" />
          </div>
          <div>
            <h1 className="main-title">Hi, {username} 👋</h1>
            <p className="subtitle">Your quiz performance — quick overview</p>
          </div>
        </div>

        <div className="header-actions">
          <button className="btn ghost" onClick={takeQuiz}>Take New Quiz</button>
          <button className="btn outline" onClick={exportScores}>Export</button>
          <button className="btn danger" onClick={clearAllScores}>Clear All</button>
        </div>
      </header>

      <main className="score-main">
        {languages.length === 0 ? (
          <div className="empty-state">
            <div className="empty-illustration">📝</div>
            <h2>No quiz scores yet</h2>
            <p>Complete quizzes to see scorecards for each language.</p>
            <div>
              <button className="btn primary" onClick={takeQuiz}>Start a Quiz</button>
            </div>
          </div>
        ) : (
          <section className="scores-grid">
            {languages.map((lang) => {
              const data = languageScores[lang];
              // expected shape: { score: number, total: number, percentage: number (0-100), rating: optional, date }
              const score = data.score ?? 0;
              const total = data.total ?? 0;
              const pct = Number.isFinite(data.percentage) ? data.percentage : (total ? (score / total) * 100 : 0);
              const rounded = Math.max(0, Math.min(100, Number(pct.toFixed(1))));
              const label = getRatingLabel(rounded);
              const color = getRatingColor(rounded);

              return (
                <article className="score-card" key={lang} style={{ borderColor: color }}>
                  <div className="card-top">
                    <div>
                      <h3 className="lang-name">{lang.toUpperCase()}</h3>
                      <div className="attempt-date">Attempted: {data.date || "—"}</div>
                    </div>
                    <div className="badge" style={{ backgroundColor: color }}>{label}</div>
                  </div>

                  <div className="card-body">
                    <div className="score-row">
                      <div className="score-number">{rounded}%</div>
                      <div className="score-meta">
                        <div className="fraction">{score}/{total} correct</div>
                        <div className="small-note">Points</div>
                      </div>
                    </div>

                    <div className="progress-track" aria-hidden>
                      <div
                        className="progress-fill"
                        style={{ width: `${rounded}%`, background: color }}
                      />
                    </div>
                  </div>

                  <div className="card-footer">
                    <button
                       className="btn tiny"
                        onClick={() => navigate("/Select")}
                        >
                        Retake
                    </button>
                    
                    <button
                      className="btn tiny ghost"
                      onClick={() => {
                        // remove this language
                        const copy = { ...languageScores };
                        delete copy[lang];
                        setLanguageScores(copy);
                        localStorage.setItem("languageScores", JSON.stringify(copy));
                      }}
                    >
                      Remove
                    </button>
                  </div>
                </article>
              );
            })}
          </section>
        )}

        {/* Feedback panel */}
        {/* Feedback panel — ONLY visible to admin */}
{username === "admin" && (
  <aside className="feedback-panel" aria-label="Feedback form and recent feedback">
    <h3>Share Feedback</h3>
    <p className="muted">Tell us what you liked or what we can improve.</p>

    <form className="feedback-form" onSubmit={handleFeedbackSubmit}>
      <textarea
        placeholder="Type your feedback..."
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
        rows={4}
        required
      />
      <div className="feedback-actions">
        <button className="btn primary" type="submit" disabled={submitting}>
          {submitting ? "Submitting…" : "Submit Feedback"}
        </button>
        <button
          type="button"
          className="btn ghost"
          onClick={() => setFeedback("")}
          disabled={submitting}
        >
          Clear
        </button>
      </div>
    </form>

    <div className="recent-feedback">
      <h4>Recent feedback</h4>
      {loadingFeedback ? (
        <div className="muted">Loading…</div>
      ) : feedbackList.length === 0 ? (
        <div className="muted">No feedback yet — be the first!</div>
      ) : (
        <ul>
          {feedbackList.slice().reverse().map((item) => (
            <li key={item._id || item.id || JSON.stringify(item).slice(0,10)}>
              <div className="fb-row">
                <strong className="fb-user">{item.user || "Anonymous"}</strong>
                <span className="fb-date">{item.date}</span>
              </div>
              <div className="fb-text">{item.text}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  </aside>
)}

      </main>
    </div>
  );
};

export default ScorePage;
