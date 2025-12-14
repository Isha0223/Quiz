// ScorePage.js
import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import "./ScorePage.css";

const ScorePage = () => {
  const navigate = useNavigate();

  const [score, setScore] = useState(0);
  const [percentage, setPercentage] = useState(0);
  const [leaderboard, setLeaderboard] = useState([]);

  // Retrieve data from localStorage
  const selectedLanguage =
    localStorage.getItem("selectedLanguageName") || "Unknown";

  const selectedType =
    localStorage.getItem("selectedTypeLabel") || "Quiz";

  // The name the user signed in with:
  const userName = localStorage.getItem("userName") || "User";

  /* ---------------------------------------------------------
     Function to load data and set sample leaderboard
  --------------------------------------------------------- */
  const loadLeaderboard = useCallback(() => {
    const s = parseInt(localStorage.getItem("score")) || 0;
    const total = parseInt(localStorage.getItem("totalQuestions")) || 10;

    setScore(s);
    setPercentage(Math.round((s / total) * 100));

    // Sample data (including current user placeholder)
    const initialSampleLeaderboard = [
      { id: 1, name: "Sarah University", score: 9, percent: 90 },
      { id: 2, name: "Bella Booksmart", score: 8, percent: 80 },
      // NOTE: Using 'User' here ensures that if the signed-in name is different,
      // it gets added below, making the list more realistic.
      { id: 4, name: "Larry Learner", score: 7, percent: 70 },
      { id: 5, name: "Eddie Education", score: 6, percent: 60 },
    ];

    // Load existing data or use sample
    let lb = JSON.parse(localStorage.getItem("leaderboard")) || initialSampleLeaderboard;
    
    // Ensure the current user's score from the last quiz is present with a unique ID
    const currentUserScoreExists = lb.some(entry => entry.name === userName && entry.score === s && entry.percent === Math.round((s / total) * 100));
    
    if (!currentUserScoreExists) {
        // Add current score with the actual logged-in userName
        lb.push({ id: Date.now(), name: userName, score: s, percent: Math.round((s / total) * 100) });
    }

    // Sort the final list by percent descending
    const sortedLb = lb.sort((a, b) => b.percent - a.percent);
    
    // Save the combined/sorted data back to localStorage
    localStorage.setItem("leaderboard", JSON.stringify(sortedLb));

    setLeaderboard(sortedLb);
  }, [userName]);


  /* ---------------------------------------------------------
     Delete Handler - Deletes a single row based on unique ID
  --------------------------------------------------------- */
  const handleDeleteEntry = (entryId) => {
    // Confirmation is usually recommended before permanent deletion
    if (window.confirm(`Are you sure you want to delete this score entry?`)) {
      // Filter the list to exclude the entry with the matching unique ID
      const updatedLeaderboard = leaderboard.filter(entry => entry.id !== entryId);
      
      // Update state
      setLeaderboard(updatedLeaderboard);
      
      // Update localStorage (simulate deletion permanence)
      localStorage.setItem("leaderboard", JSON.stringify(updatedLeaderboard));
    }
  };

  /* ---------------------------------------------------------
     LOAD DATA ON PAGE LOAD
  --------------------------------------------------------- */
  useEffect(() => {
    loadLeaderboard();
  }, [loadLeaderboard]);

  /* ---------------------------------------------------------
     UI RETURN
  --------------------------------------------------------- */
  return (
    <div className="score-body">
      <div className="score-card">
        {/* SCORE CIRCLE */}
        <div className="score-circle">
          <p>Your Score</p>
          <h2>{score}/10</h2>
        </div>

        <h3 className="percent-text">{percentage}%</h3>

        <h4 className="status-text">
          {percentage >= 70
            ? "Excellent 🎉"
            : percentage >= 50
            ? "Good Job 🙂"
            : "Try Again 😔"}
        </h4>

        <p className="completed-text">
          Great job **{userName}**! You completed the{" "}
          <b>{selectedLanguage} / {selectedType}</b> quiz.
        </p>

        {/* LEADERBOARD */}
        <h3 className="leaderboard-title">
          🏆 Leaderboard – {selectedLanguage} / {selectedType}
        </h3>

        <div className="leaderboard-box">
          {leaderboard.length === 0 ? (
            <p className="no-records">No scores recorded yet.</p>
          ) : (
            <table className="leaderboard-table">
              <thead>
                <tr>
                  <th>Pos.</th>
                  <th>Name</th> 
                  <th>Points</th>
                  <th>Result</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {leaderboard.map((entry, index) => (
                  <tr 
                    key={entry.id} 
                    // Highlight the current user's row using the actual signed-in name
                    className={entry.name === userName && entry.score === score && entry.percent === percentage ? "current-user-row" : ""}
                  >
                    <td>{index + 1}</td>
                    <td>
                      {entry.name} 
                      {/* Removed: {entry.name === userName && <span className="you-tag">(You)</span>} */}
                    </td>
                    <td>{entry.score}/10</td> 
                    <td>{entry.percent}%</td>
                    <td>
                      {/* Only allow deletion of the current user's specific score entry */}
                      {entry.name === userName && entry.score === score ? (
                          <button 
                            className="btn delete-btn" 
                            onClick={() => handleDeleteEntry(entry.id)}
                          >
                            Delete
                          </button>
                        ) : (
                          // Optionally disable delete for other users/entries
                          <span className="no-delete-text">N/A</span> 
                        )
                      }
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* BUTTONS */}
        <button
          className="btn small retake-btn"
          onClick={() => navigate("/select")}
        >
          Retake Quiz
        </button>

        <button
          className="btn small home-btn"
          onClick={() => navigate("/")}
        >
          Back To Home
        </button>
      </div>
    </div>
  );
};

export default ScorePage;