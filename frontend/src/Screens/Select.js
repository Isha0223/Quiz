import React from "react";
import "./Select.css";
import { useNavigate } from "react-router-dom";

const Select = () => {
  const navigate = useNavigate();

  const languages = [
    { name: "HTML", desc: "HyperText Markup Language", icon: "🌐" },
    { name: "CSS", desc: "Cascading Style Sheets", icon: "🎨" },
    { name: "JavaScript", desc: "Dynamic Programming Language", icon: "⚡" },
    { name: "Python", desc: "High-Level Programming", icon: "🐍" },
    { name: "Java", desc: "Object-Oriented Programming", icon: "☕" },
    { name: "C", desc: "System Programming Language", icon: "⚙️" },
  ];

  return (
    <div className="select-body">
      <div className="select-container">
        <div className="grid-box">
          {languages.map((lang, i) => (
            <div key={i} className="card">
              <div className="icon">{lang.icon}</div>
              <h2>{lang.name}</h2>
              <p>{lang.desc}</p>

              <button
                className="start-btn"
                onClick={() => navigate(`/quiz/${lang.name.toLowerCase()}`)}
               >
                <span>{"</>"}</span> Start Quiz
              </button>

            </div>
          ))}
        </div>

        <div className="how-box">
          <h2>How It Works</h2>
          <p>
            Each quiz contains 20+ questions designed to test your knowledge
            comprehensively
          </p>

          <ul>
            <li><span>1</span> Choose a programming language from above</li>
            <li><span>2</span> Answer questions with Previous/Next navigation</li>
            <li><span>3</span> Submit your quiz and see your score</li>
            <li><span>4</span> Share your feedback to help us improve</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Select;
