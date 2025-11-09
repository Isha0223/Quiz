import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Select.css";

export default function Select() {
  const navigate = useNavigate();
  const [selectedLanguage, setSelectedLanguage] = useState("None");

  const languages = [
    { name: "Python", key: "python" },
    { name: "JavaScript", key: "javascript" },
    { name: "Java", key: "java" },
    { name: "C", key: "c" },
    { name: "CSS", key: "css" },
    { name: "HTML", key: "html" },
  ];

  const handleLanguageClick = (langKey, langName) => {
    if (selectedLanguage === langName) {
      // 🟢 Second click → navigate to quiz page with selected language
      navigate("/quiz", { state: { language: langKey } });
    } else {
      // 🟡 First click → just select the language
      setSelectedLanguage(langName);
    }
  };

  return (
    <div className="select-container">
      <h1 className="title">Select a Programming Language</h1>

      <div className="button-grid">
        {languages.map((lang) => (
          <button
            key={lang.key}
            className={`lang-btn ${
              selectedLanguage === lang.name ? "active" : ""
            }`}
            onClick={() => handleLanguageClick(lang.key, lang.name)}
          >
            {lang.name}
          </button>
        ))}
      </div>

      <div className="selection-display">
        <h2>
          Your Selection:{" "}
          <span className="selected-lang">
            {selectedLanguage === "None" ? "None" : selectedLanguage}
          </span>
        </h2>
        <p>Click once to select, click again to start the quiz</p>
      </div>
    </div>
  );
}
