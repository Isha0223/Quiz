import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Quiz.css";

export default function QuizPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const language = location.state?.language; // Get selected language

  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  // Fetch questions for the selected language
  useEffect(() => {
    if (!language) {
      navigate("/"); // If no language selected, go back
      return;
    }

    async function fetchQuestions() {
      try {
const res = await fetch(`http://localhost:5000/api/questions/${language}`);
        
        if (!res.ok) throw new Error("Failed to load questions");
        
        const data = await res.json();
        const langQuestions = data[language] || [];

        if (langQuestions.length === 0) {
          throw new Error(`No questions found for ${language}`);
        }

        setQuestions(langQuestions.slice(0, 20)); // Only 20 questions
        setLoading(false);
      } catch (err) {
        console.error("❌ Error fetching questions:", err);
        setError("Could not load questions. Please try again later.");
        setLoading(false);
      }
    }

    fetchQuestions();
  }, [language, navigate]);

  const handleOptionClick = (opt) => {
    if (isSubmitted) return;
    setSelectedOption(opt);
  };

  const handleSubmit = () => {
    if (selectedOption === null) return;

    const correctAnswer = questions[currentIndex].answer;
    if (selectedOption === correctAnswer) setScore((prev) => prev + 1);

    setIsSubmitted(true);
  };

  const handleNext = () => {
    if (currentIndex === questions.length - 1) {
      navigate("/score", { state: { score, total: questions.length } });
      return;
    }
    setCurrentIndex((prev) => prev + 1);
    setSelectedOption(null);
    setIsSubmitted(false);
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
      setSelectedOption(null);
      setIsSubmitted(false);
    }
  };

  const handleQuestionClick = (index) => {
    setCurrentIndex(index);
    setSelectedOption(null);
    setIsSubmitted(false);
  };

  if (loading) return <div className="loading">Loading questions...</div>;
  if (error) return <div className="error">{error}</div>;

  const q = questions[currentIndex];

  return (
    <div className="quiz-container">
      <h2>{language.toUpperCase()} Quiz</h2>

      {/* Question Navigation Buttons (1–20) */}
      <div className="question-nav">
        {questions.map((_, i) => (
          <button
            key={i}
            className={`nav-btn ${i === currentIndex ? "active" : ""}`}
            onClick={() => handleQuestionClick(i)}
          >
            {i + 1}
          </button>
        ))}
      </div>

      {/* Question Display */}
      <div className="question-card">
        <h3>
          {currentIndex + 1}. {q.question}
        </h3>

        <div className="options">
          {q.options.map((opt, i) => {
            const isSelected = selectedOption === opt;
            const isCorrect = opt === q.answer;
            let className = "option";

            if (isSubmitted) {
              if (isSelected && isCorrect) className += " correct";
              else if (isSelected && !isCorrect) className += " wrong";
              else if (isCorrect) className += " correct-answer";
            } else if (isSelected) {
              className += " selected";
            }

            return (
              <button
                key={i}
                className={className}
                onClick={() => handleOptionClick(opt)}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {/* Control Buttons */}
        <div className="controls">
          <button
            className="prev-btn"
            onClick={handlePrev}
            disabled={currentIndex === 0}
          >
            Previous
          </button>

          {!isSubmitted ? (
            <button
              className="submit-btn"
              onClick={handleSubmit}
              disabled={selectedOption === null}
            >
              Submit
            </button>
          ) : (
            <button className="next-btn" onClick={handleNext}>
              {currentIndex === questions.length - 1
                ? "Finish Quiz"
                : "Next"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
