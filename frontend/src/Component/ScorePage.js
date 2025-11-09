import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./ScorePage.css";

const ScorePage = () => {
  const navigate = useNavigate();
  const [languageScores, setLanguageScores] = useState({});
  const [feedback, setFeedback] = useState('');
  const [feedbackList, setFeedbackList] = useState([]);

  useEffect(() => {
    // Load scores from localStorage
    const saved = localStorage.getItem('languageScores');
    if (saved) {
      setLanguageScores(JSON.parse(saved));
    }
    // Load feedback from localStorage
    const savedFeedback = localStorage.getItem('feedbackList');
    if (savedFeedback) {
      setFeedbackList(JSON.parse(savedFeedback));
    }
  }, []);

  const getRatingColor = (rating) => {
    switch (rating) {
      case "Excellent": return "#4caf50";
      case "Good": return "#2196f3";
      case "Average": return "#ff9800";
      case "Bad": return "#f44336";
      default: return "#666";
    }
  };

  const clearAllScores = () => {
    setLanguageScores({});
    localStorage.removeItem('languageScores');
  };

  const takeQuiz = () => {
    navigate('/'); // Navigate to home/language selection page
  };

  const submitFeedback = (e) => {
    e.preventDefault();
    if (feedback.trim()) {
      const newFeedback = {
        id: Date.now(),
        text: feedback,
        date: new Date().toLocaleString()
      };
      const updatedFeedback = [...feedbackList, newFeedback];
      setFeedbackList(updatedFeedback);
      localStorage.setItem('feedbackList', JSON.stringify(updatedFeedback));
      setFeedback('');
      alert('Thank you for your feedback!');
    }
  };

  return (
    <div className="score-page-container">
      <div className="score-header">
        <h1 className="score-title">📊 Quiz Scores</h1>
        <p className="score-subtitle">Your quiz performance across all languages</p>
      </div>

      {Object.keys(languageScores).length === 0 ? (
        <div className="no-scores">
          <div className="no-scores-icon">📝</div>
          <h3>No quiz scores yet</h3>
          <p>Complete some quizzes to see your progress here!</p>
          <button className="cta-button" onClick={takeQuiz}>
            Start a Quiz
          </button>
        </div>
      ) : (
        <>
          <div className="scores-section">
            <div className="section-header">
              <h2>Your Quiz Results</h2>
              <div className="header-actions">
                <button className="take-quiz-btn" onClick={takeQuiz}>
                  Take New Quiz
                </button>
                <button className="clear-scores-btn" onClick={clearAllScores}>
                  Clear All Scores
                </button>
              </div>
            </div>

            <div className="scores-grid">
              {Object.entries(languageScores).map(([language, scoreData]) => (
                <div key={language} className="score-card">
                  <div className="card-header">
                    <h3 className="language-name">{language.toUpperCase()}</h3>
                  </div>
                  
                  <div className="score-main">
                    <div className="score-percentage" style={{ color: getRatingColor(scoreData.rating) }}>
                      {scoreData.percentage.toFixed(1)}%
                    </div>
                    <div className="score-details">
                      <span className="score-fraction">{scoreData.score}/{scoreData.total} correct</span>
                      <span 
                        className="score-rating"
                        style={{ backgroundColor: getRatingColor(scoreData.rating) }}
                      >
                        {scoreData.rating}
                      </span>
                    </div>
                  </div>

                  <div className="progress-container">
                    <div className="progress-bar">
                      <div 
                        className="progress-fill"
                        style={{ 
                          width: `${scoreData.percentage}%`,
                          backgroundColor: getRatingColor(scoreData.rating)
                        }}
                      ></div>
                    </div>
                    <span className="progress-text">{scoreData.percentage.toFixed(1)}%</span>
                  </div>

                  <div className="card-footer">
                    <span className="attempt-date">Attempted on: {scoreData.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Feedback Section */}
          <div className="feedback-section">
            <h2>Share Your Feedback</h2>
            <p>We'd love to hear your thoughts on the quizzes!</p>
            <form onSubmit={submitFeedback} className="feedback-form">
              <textarea
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="Enter your feedback here..."
                rows="4"
                required
              />
              <button type="submit" className="submit-feedback-btn">Submit Feedback</button>
            </form>
            {feedbackList.length > 0 && (
              <div className="feedback-list">
                <h3>Previous Feedback</h3>
                {feedbackList.map((item) => (
                  <div key={item.id} className="feedback-item">
                    <p>{item.text}</p>
                    <small>{item.date}</small>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Rating Legend */}
          <div className="rating-legend">
            <h4>Rating System:</h4>
            <div className="legend-items">
              <div className="legend-item">
                <span className="legend-color" style={{ backgroundColor: "#4caf50" }}></span>
                <span>Excellent (90-100%)</span>
              </div>
              <div className="legend-item">
                <span className="legend-color" style={{ backgroundColor: "#2196f3" }}></span>
                <span>Good (75-89%)</span>
              </div>
              <div className="legend-item">
                <span className="legend-color" style={{ backgroundColor: "#ff9800" }}></span>
                <span>Average (60-74%)</span>
              </div>
              <div className="legend-item">
                <span className="legend-color" style={{ backgroundColor: "#f44336" }}></span>
                <span>Need Improvement (0-59%)</span>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ScorePage;