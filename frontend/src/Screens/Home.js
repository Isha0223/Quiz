import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

export default function Home() {
  const navigate = useNavigate();

  const LANGUAGES = [
    { name: "HTML", key: "html" },
    { name: "CSS", key: "css" },
    { name: "JavaScript", key: "js" },
    { name: "Python", key: "python" },
    { name: "Java", key: "java" },
    { name: "C", key: "c" }
  ];

  const QUESTION_TYPES = [
    "Fill in the blank",
    "Multiple choice",
    "Drag & Drop",
    "Poll",
    "Slides",
    "Open ended",
    "Drop down"
  ];

  const SAMPLE_OPTIONS = {
    html: ["<div>", "<span>", "<a>", "<img>"],
    css: ["color", "margin", "padding", "display"],
    js: ["console.log()", "let", "=>", "Array.prototype.map"],
    python: ["print()", "def", "lambda", "list.append"],
    java: ["System.out.println", "class", "public", "static"],
    c: ["printf()", "malloc", "int", "ptr"]
  };

  const [selectedLang, setSelectedLang] = useState(LANGUAGES[0]);
  const [activeType, setActiveType] = useState("Fill in the blank");
  const typesRef = useRef(null);

  const sampleChips = SAMPLE_OPTIONS[selectedLang.key] || [];

  // -----------------------------------------
  // PREVIEW CONTENT FOR ONLY YOUR 7 TYPES
  // -----------------------------------------
  const PREVIEW_CONTENT = {
    "Fill in the blank": (
      <h3 className="preview-question">
        Complete the HTML tag: {" "}
        &lt;div <span className="drop-slot">_______</span>&gt;
      </h3>
    ),

    "Multiple choice": (
      <div className="mcq-box">
        <label><input type="radio" /> Option A</label>
        <label><input type="radio" /> Option B</label>
        <label><input type="radio" /> Option C</label>
      </div>
    ),

    "Drag & Drop": (
      <>
        <h3 className="preview-question">
          Drag the correct option to complete the code
        </h3>

        <div className="chip-row">
          {sampleChips.map((c, i) => (
            <div key={i} className="option-chip">{c}</div>
          ))}
        </div>
      </>
    ),

    "Poll": (
      <div className="poll-box">
        <button>Option 1</button>
        <button>Option 2</button>
      </div>
    ),

    "Slides": (
      <div className="slide-box">📄 Your slide preview appears here</div>
    ),

    "Open ended": (
      <textarea className="open-ended-box" placeholder="Type your answer..." />
    ),

    "Drop down": (
      <select className="dropdown-box">
        <option>Select an answer</option>
        <option>Choice 1</option>
        <option>Choice 2</option>
      </select>
    )
  };

  function handleLanguageClick(lang) {
    setSelectedLang(lang);
    setTimeout(() => {
      typesRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  }

  return (
    <div className="home-root">
      <div className="container">

        {/* Header */}
        <header className="header">
          <h1 className="title">Coding Quiz Hub</h1>
          <p className="subtitle">Test your coding knowledge across 6 languages</p>
        </header>

        {/* Language Cards */}
        <div className="lang-grid">
          {LANGUAGES.map((lang) => (
            <div
              key={lang.key}
              className={`lang-card ${selectedLang.key === lang.key ? "lang-card--active" : ""}`}
              onClick={() => handleLanguageClick(lang)}
            >
              {lang.name}
            </div>
          ))}
        </div>

        {/* Login Buttons */}
        {/* Login Buttons */}
        <div className="btn-row">
           <button className="btn user" onClick={() => navigate("/first")}> Sign Up</button>

           <button className="btn admin" onClick={() => navigate("/first")}> Login</button>
</div>


        {/* Question Types */}
        <section className="question-types-section" ref={typesRef}>
          <h2 className="types-title">Choose Your Question Type</h2>

          <div className="types-grid">
            {QUESTION_TYPES.map((type) => (
              <button
                key={type}
                className={`type-btn ${activeType === type ? "active" : ""}`}
                onClick={() => setActiveType(type)}
              >
                {type}
              </button>
            ))}
          </div>

          <p className="types-description">
            Motivate learners by selecting your preferred question type below.
          </p>

          {/* Dynamic Preview */}
          <div className="preview-wrap">
            <div className="preview-card">
              <div className="preview-topbar">
                <div className="dot" /><div className="dot" /><div className="dot" />
              </div>

              <div className="preview-body">
                {PREVIEW_CONTENT[activeType]}
              </div>

            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
