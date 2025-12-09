import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Select.css";

export default function Select() {
  const navigate = useNavigate();

  // -----------------------------
  // 🟦 LANGUAGES
  // -----------------------------
  const LANGUAGES = [
    { name: "HTML", icon: "🌐", key: "html", iconClass: "icon-html" },
    { name: "CSS", icon: "🎨", key: "css", iconClass: "icon-css" },
    {
      name: "JavaScript",
      icon: "💛",
      key: "javascript",
      iconClass: "icon-js",
    },
    { name: "Python", icon: "🐍", key: "python", iconClass: "icon-python" },
    { name: "Java", icon: "☕", key: "java", iconClass: "icon-java" },
    { name: "C", icon: "🔵", key: "c", iconClass: "icon-c" },
  ];

  // -----------------------------
  // 🟩 QUESTION TYPES (POLL REMOVED)
  // -----------------------------
  const QUESTION_TYPES = [
    { label: "Fill in the blank", value: "fillblank" },
    { label: "Multiple choice", value: "mcq" },
    { label: "Open ended", value: "openended" },
  ];

  const [selectedLang, setSelectedLang] = useState(null);
  const [selectedType, setSelectedType] = useState(null);

  // -----------------------------
  // 🟨 PREVIEW BOXES (NO POLL)
  // -----------------------------
  const PREVIEW_COMPONENTS = {
    fillblank: (
      <div className="preview-card p-3 text-center">
        <h3>Fill in the blank</h3>
        <p>
          console.log(<span className="blank">______</span>);
        </p>
      </div>
    ),

    mcq: (
      <div className="preview-card p-3">
        <h3>Select the correct option</h3>
        <label><input type="radio" /> Option A</label><br />
        <label><input type="radio" /> Option B</label><br />
        <label><input type="radio" /> Option C</label>
      </div>
    ),

    openended: (
      <textarea
        className="form-control p-3"
        placeholder="Write your answer..."
        rows="3"
      />
    ),
  };

  // -----------------------------
  // 🚀 START QUIZ HANDLER
  // -----------------------------
  const handleStart = () => {
    if (!selectedLang || !selectedType) {
      alert("Please select both Language and Question Type");
      return;
    }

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

        {/* ---------------- PREVIEW SECTION ---------------- */}
        <h2 className="text-center mt-5 mb-4">Preview</h2>

        <div className="preview-section">
          {selectedType ? (
            PREVIEW_COMPONENTS[selectedType]
          ) : (
            <p className="text-center text-muted">
              Select a type to preview...
            </p>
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
