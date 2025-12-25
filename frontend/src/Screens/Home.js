import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

/* ================= DATA ================= */
const FAQ_DATA = [
  {
    question: "Is Coding Quiz Hub free to use?",
    answer:
      "Yes, the basic practice and quiz features are completely free for all users."
  },
  {
    question: "What kind of questions can I add to my quiz?",
    answer:
      "You can create Fill in the Blank, Multiple Choice, and Open Ended questions."
  },
  {
    question: "How can participants join my quiz?",
    answer:
      "Participants join using a unique quiz code provided by the host."
  },
  {
    question: "How can I grade an online quiz?",
    answer:
      "Objective questions are graded automatically."
  },
  {
    question: "Where can I see quiz results?",
    answer:
      "Results are available in the Dashboard."
  }
];

const LANGUAGES = [
  { name: "HTML", key: "html" },
  { name: "CSS", key: "css" },
  { name: "JavaScript", key: "js" },
  { name: "Python", key: "python" },
  { name: "Java", key: "java" },
  { name: "C", key: "c" },
];

const QUESTION_TYPES = [
  "Fill in the blank",
  "Multiple choice",
  "Open ended",
];

/* ================= FAQ ITEM ================= */
function FAQItem({ question, answer, isActive, onClick }) {
  return (
    <div className="faq-item">
      <div className="faq-question" onClick={onClick}>
        <span>{question}</span>
        <span>{isActive ? "∧" : "∨"}</span>
      </div>
      {isActive && (
        <div className="faq-answer">
          <p>{answer}</p>
        </div>
      )}
    </div>
  );
}

/* ================= HOME ================= */
export default function Home() {
  const navigate = useNavigate();

  const typesRef = useRef(null);
  const aboutRef = useRef(null);
  const helpRef = useRef(null);

  const [selectedLang, setSelectedLang] = useState(LANGUAGES[0]);
  const [activeType, setActiveType] = useState(QUESTION_TYPES[0]);
  const [activeFAQ, setActiveFAQ] = useState(null);

  const PREVIEW_CONTENT = {
    "Fill in the blank": (
      <div className="fib-preview">
        <h3>Fill the missing code for {selectedLang.name}:</h3>
        <div className="fib-box">
          <span className="fib-text">
            {selectedLang.key === "html" && <>Complete the tag: &lt;img <span className="blank">______</span> /&gt;</>}
            {selectedLang.key === "css" && <>Add property: <span className="blank">______</span>: blue;</>}
            {selectedLang.key === "js" && <>console.log(<span className="blank">______</span>);</>}
            {selectedLang.key === "python" && <>def myFunc(<span className="blank">______</span>):</>}
            {selectedLang.key === "java" && <>System.out.println(<span className="blank">______</span>);</>}
            {selectedLang.key === "c" && <>printf(<span className="blank">______</span>);</>}
          </span>
          <input className="fib-input" placeholder="Your answer..." readOnly />
        </div>
      </div>
    ),

    "Multiple choice": (
      <div className="mcq-box">
        <label><input type="radio" readOnly /> Option A</label>
        <label><input type="radio" readOnly /> Option B</label>
        <label><input type="radio" readOnly /> Option C</label>
      </div>
    ),

    "Open ended": (
      <textarea className="open-ended-box" placeholder="Type your answer..." readOnly />
    )
  };

  return (
    <div className="home-root">

      {/* ================= NAVBAR ================= */}
      <nav className="navbar">
        <h2 className="nav-logo" onClick={() => navigate("/")}>
         
        </h2>

        <div className="nav-right">
          <button className="nav-link" onClick={() => aboutRef.current.scrollIntoView({ behavior: "smooth" })}>
            About
          </button>
          <button className="nav-link" onClick={() => helpRef.current.scrollIntoView({ behavior: "smooth" })}>
            Help
          </button>

          {/* ✅ FIXED */}
          <button
            className="nav-link login-btn"
            onClick={() => navigate("/first", { state: { showSignUp: true } })}
          >
            Sign Up
          </button>

          {/* ✅ FIXED */}
          <button
            className="nav-link signin-btn"
            onClick={() => navigate("/first", { state: { showSignUp: false } })}
          >
            Login
          </button>
        </div>
      </nav>

      {/* ================= MAIN ================= */}
      <div className="container">
        <header className="header">
          <h1 className="title">Coding Quiz Hub</h1>
          <p className="subtitle">Test your coding knowledge across 6 languages</p>
        </header>

        <div className="lang-grid">
          {LANGUAGES.map(lang => (
            <div
              key={lang.key}
              className={`lang-card ${selectedLang.key === lang.key ? "lang-card--active" : ""}`}
              onClick={() => {
                setSelectedLang(lang);
                setTimeout(() => typesRef.current.scrollIntoView({ behavior: "smooth" }), 100);
              }}
            >
              {lang.name}
            </div>
          ))}
        </div>

        <section ref={typesRef} className="question-types-section">
          <h2 className="types-title">Choose Your Question Type</h2>
          <div className="types-grid">
            {QUESTION_TYPES.map(type => (
              <button
                key={type}
                className={`type-btn ${activeType === type ? "active" : ""}`}
                onClick={() => setActiveType(type)}
              >
                {type}
              </button>
            ))}
          </div>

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

        <section ref={aboutRef} className="about-section">
          <h2 className="section-title">About Coding Quiz Hub</h2>
          <div className="about-grid">
            <div className="about-card"><h3>🚀 Learn by Practice</h3></div>
            <div className="about-card"><h3>🧠 Smart Evaluation</h3></div>
            <div className="about-card"><h3>🎯 For Everyone</h3></div>
          </div>
        </section>

        <section ref={helpRef} className="help-section">
          <h2 className="section-title">Need Help?</h2>
          <div className="help-grid">
            <div className="help-card"><h3>📘 Join Quiz</h3></div>
            <div className="help-card"><h3>📝 Create Quiz</h3></div>
            <div className="help-card"><h3>📊 Results</h3></div>
          </div>
        </section>

        <section className="faq-section">
          <h2 className="faq-title">FAQs</h2>
          {FAQ_DATA.map((faq, i) => (
            <FAQItem
              key={i}
              {...faq}
              isActive={activeFAQ === i}
              onClick={() => setActiveFAQ(activeFAQ === i ? null : i)}
            />
          ))}
        </section>
      </div>

      <footer className="footer">
  <div className="footer-container">
    <div className="footer-brand">
      <h3>Coding Quiz Hub</h3>
      <p>Practice • Create • Evaluate</p>
    </div>

    <div className="footer-links">
      <span onClick={() => aboutRef.current.scrollIntoView({ behavior: "smooth" })}>
        About
      </span>
      <span onClick={() => helpRef.current.scrollIntoView({ behavior: "smooth" })}>
        Help
      </span>
      <span onClick={() => navigate("/first")}>
        Login
      </span>
    </div>
  </div>

  <div className="footer-bottom">
    © 2025 Coding Quiz Hub • All Rights Reserved
  </div>
</footer>

    </div>
  );
}
