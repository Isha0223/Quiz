import "./Admin.css";
import { useNavigate } from "react-router-dom";

export default function Admin() {
  const navigate = useNavigate();

  const languages = ["HTML", "CSS", "JavaScript", "Python", "C", "Java"];
  const types = ["MCQ", "Fill in the Blank", "Open Ended"];

  return (
    <div className="admin-container">
      <h1 className="admin-title">Admin Dashboard</h1>

      <div className="admin-card">
        <h2>Welcome, Admin 👋</h2>
        <p>You can manage all quiz content from here.</p>

        <h3>Select Language</h3>
        <div className="grid-box">
          {languages.map((lang) => (
            <button className="grid-btn" key={lang}>
              {lang}
            </button>
          ))}
        </div>

        <h3>Select Question Type</h3>
        <div className="grid-box">
          {types.map((t) => (
            <button className="grid-btn" key={t}>
              {t}
            </button>
          ))}
        </div>

        <div className="admin-buttons">
          <button onClick={() => navigate("/AddQuestions")}>➕ Add Questions</button>
          <button onClick={() => navigate("/AllQuestions")}>📄 View All Questions</button>

          {/* Removed Switch to User Mode */}
          
          <button
            className="logout-btn"
            onClick={() => {
              alert("Logged out successfully!");
              navigate("/");
            }}
          >
            🚪 Logout
          </button>
        </div>
      </div>
    </div>
  );
}
