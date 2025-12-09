import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

// --- Data ---
const FAQ_DATA = [
  {
    question: "Is Coding Quiz Hub free to use?",
    answer:
      "Yes, the basic practice and quiz features are completely free for all users. We may offer premium features or content in the future."
  },
  {
    question: "What kind of questions can I add to my quiz?",
    answer:
      "You can create quizzes using a variety of formats including Fill in the Blank, Multiple Choice, and Open Ended questions across 6 programming languages."
  },
  {
    question: "How can participants join my quiz?",
    answer:
      "Participants can join a quiz by entering a unique game code provided by the quiz host on the 'Join Quiz' page. They will need to sign up or log in first."
  },
  {
    question: "How can I grade an online quiz on Coding Quiz Hub?",
    answer:
      "Multiple Choice and Fill in the Blank questions are graded automatically. Open Ended questions must be graded manually by the quiz host."
  },
  {
    question: "Where can I find the results of my quiz?",
    answer:
      "Quiz results and reports are available in the 'My Quizzes' or 'Dashboard' section after the quiz ends."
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

// ❌ Poll removed
const QUESTION_TYPES = [
  "Fill in the blank",
  "Multiple choice",
  "Open ended",
];

// --- FAQ ITEM COMPONENT ---
function FAQItem({ question, answer, isActive, onClick }) {
  return (
    <div className="faq-item">
      <div className="faq-question" onClick={onClick}>
        <span>{question}</span>
        <span className="faq-icon">{isActive ? "∧" : "∨"}</span>
      </div>

      {isActive && (
        <div className="faq-answer">
          <p>{answer}</p>
        </div>
      )}
    </div>
  );
}

// --- HOME PAGE ---
export default function Home() {
  const navigate = useNavigate();
  const typesRef = useRef(null);

  const [selectedLang, setSelectedLang] = useState(LANGUAGES[0]);
  const [activeType, setActiveType] = useState(QUESTION_TYPES[0]);
  const [activeFAQ, setActiveFAQ] = useState(null);

  // ❌ Poll preview removed
  const PREVIEW_CONTENT = {
    "Fill in the blank": (
      <div className="fib-preview">
        <h3 className="preview-question">
          Fill the missing code for {selectedLang.name}:
        </h3>

        <div className="fib-box">
          <span className="fib-text">
            {selectedLang.key === "html" && <>Complete the tag: &lt;img <span className="blank">______</span> /&gt;</>}
            {selectedLang.key === "css" && <>Add property: <span className="blank">______</span>: blue;</>}
            {selectedLang.key === "js" && <>console.log(<span className="blank">______</span>);</>}
            {selectedLang.key === "python" && <>def myFunc(<span className="blank">______</span>):</>}
            {selectedLang.key === "java" && <>System.out.println(<span className="blank">______</span>);</>}
            {selectedLang.key === "c" && <>printf(<span className="blank">______</span>);</>}
          </span>

          <input type="text" className="fib-input" placeholder="Your answer..." readOnly />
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
      <textarea className="open-ended-box" placeholder="Type your answer..." readOnly></textarea>
    ),
  };

  const handleLanguageClick = (lang) => {
    setSelectedLang(lang);
    setTimeout(() => {
      typesRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const handleFAQClick = (index) => {
    setActiveFAQ(index === activeFAQ ? null : index);
  };

  return (
    <div className="home-root">

      {/* ⭐ NAVBAR */}
      <nav className="navbar">
        <div className="nav-left">
          <h2 className="nav-logo" onClick={() => navigate("/")}>Coding Quiz Hub</h2>
        </div>

        <div className="nav-right">
          <button className="nav-link">About</button>
          <button className="nav-link">Contact</button>
          <button className="nav-link">Help</button>

          <button
            className="nav-link login-btn"
            onClick={() => navigate("/first", { state: { showSignUp: false } })}
          >
            Sign Up
          </button>

          <button
            className="nav-link signin-btn"
            onClick={() => navigate("/first", { state: { showSignUp: true } })}
          >
            Login
          </button>
        </div>
      </nav>

      {/* ⭐ MAIN CONTENT */}
      <div className="container">

        {/* HEADER */}
        <header className="header">
          <h1 className="title">Coding Quiz Hub</h1>
          <p className="subtitle">Test your coding knowledge across 6 languages</p>
        </header>

        {/* LANGUAGES */}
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

        {/* QUESTION TYPES */}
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
            Choose the type of question you want to practice or create.
          </p>

          {/* Preview Window */}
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

        {/* FAQ */}
        <section className="faq-section">
          <h2 className="faq-title">FAQs</h2>
          <div className="faq-list">
            {FAQ_DATA.map((faq, index) => (
              <FAQItem
                key={index}
                question={faq.question}
                answer={faq.answer}
                isActive={activeFAQ === index}
                onClick={() => handleFAQClick(index)}
              />
            ))}
          </div>
        </section>

      </div>

      {/* ⭐ FOOTER */}
      <footer className="mega-footer">
        <div className="footer-top">

          <div className="footer-logo">
            <h2>Coding Quiz Hub</h2>
            <p>Practice • Learn • Improve</p>
          </div>

          <div className="footer-col">
            <h4>Resources</h4>
            <ul>
              <li>Quiz Blog</li>
              <li>Coding Guides</li>
              <li>Learning Paths</li>
              <li>Test Prep</li>
              <li>Interview Prep</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Support</h4>
            <ul>
              <li>Help Center</li>
              <li>Contact Us</li>
              <li>Report Issue</li>
              <li>FAQ</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li>About Us</li>
              <li>Careers</li>
              <li>Community</li>
              <li>Terms of Service</li>
              <li>Privacy Policy</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>More</h4>
            <ul>
              <li>Accessibility</li>
              <li>Inclusion</li>
              <li>AI Toolkit</li>
              <li>Sitemap</li>
            </ul>
          </div>

        </div>

        <div className="footer-bottom">
          <p>© 2025 Coding Quiz Hub • All Rights Reserved</p>
        </div>
      </footer>

    </div>
  );
}
