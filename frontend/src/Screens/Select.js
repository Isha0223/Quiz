import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Select.css";

export default function Select() {
  const navigate = useNavigate();

  // ----------------------------- LANGUAGES
  const LANGUAGES = [
    { name: "HTML", icon: "🌐", key: "html", iconClass: "icon-html" },
    { name: "CSS", icon: "🎨", key: "css", iconClass: "icon-css" },
    { name: "JavaScript", icon: "💛", key: "javascript", iconClass: "icon-js" },
    { name: "Python", icon: "🐍", key: "python", iconClass: "icon-python" },
    { name: "Java", icon: "☕", key: "java", iconClass: "icon-java" },
    { name: "C", icon: "🔵", key: "c", iconClass: "icon-c" },
  ];

  // ----------------------------- QUESTION TYPES
  const QUESTION_TYPES = [
    { label: "Fill in the blank", value: "fillblank" },
    { label: "Multiple choice", value: "mcq" },
    { label: "Open ended", value: "openended" },
  ];

  const [selectedLang, setSelectedLang] = useState(null);
  const [selectedType, setSelectedType] = useState(null);

  // ----------------------------- START BUTTON
  const handleStart = () => {
    if (!selectedLang || !selectedType) {
      alert("Please select both Language and Question Type");
      return;
    }

    // SAVE TO LOCAL STORAGE (for ScorePage)
    localStorage.setItem("selectedLanguageName", selectedLang.name);
    localStorage.setItem("selectedLanguageKey", selectedLang.key);

    localStorage.setItem("selectedType", selectedType);
    localStorage.setItem(
      "selectedTypeLabel",
      QUESTION_TYPES.find((t) => t.value === selectedType)?.label
    );

    // Navigate to quiz route
    navigate(`/quiz/${selectedLang.key}/${selectedType}`);
  };

  return (
    <div className="select-body">
      <h1 className="select-title">Choose Language & Question Type</h1>

      <div className="select-container">

        {/* ---------------- LANGUAGE SECTION ---------------- */}
        <h2 className="text-center mb-4">Select Language</h2>

        <div className="grid-box languages">
          {LANGUAGES.map((lang) => (
            <div
              key={lang.key}
              className={`lang-card ${selectedLang?.key === lang.key ? "active" : ""}`}
              onClick={() => setSelectedLang(lang)}
            >
              <span className={`icon ${lang.iconClass}`}>{lang.icon}</span>
              <p>{lang.name}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-3">
          {selectedLang ? (
            <p className="selected-msg">
              ✅ <strong>Selected Language:</strong> {selectedLang.name}
            </p>
          ) : (
            <p className="selected-msg-muted">Please select a language</p>
          )}
        </div>

        {/* ---------------- QUESTION TYPE SECTION ---------------- */}
        <h2 className="text-center mt-5 mb-4">Select Question Type</h2>

        <div className="grid-box types">
          {QUESTION_TYPES.map((t) => (
            <div
              key={t.value}
              className={`lang-card ${selectedType === t.value ? "active" : ""}`}
              onClick={() => setSelectedType(t.value)}
            >
              <p>{t.label}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-3">
          {selectedType ? (
            <p className="selected-msg">
              🎯 <strong>Selected Type:</strong>{" "}
              {QUESTION_TYPES.find((t) => t.value === selectedType)?.label}
            </p>
          ) : (
            <p className="selected-msg-muted">Please select a question type</p>
          )}
        </div>

        {/* ---------------- START BUTTON ---------------- */}
        <div className="text-center mt-5">
          <button
            className="start-btn"
            disabled={!selectedLang || !selectedType}
            onClick={handleStart}
          >
            🚀 START QUIZ
          </button>
        </div>

      </div>
    </div>
  );
}
