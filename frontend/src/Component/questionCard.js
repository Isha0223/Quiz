import React, { useState } from "react";
import "./questionCard.css";

export default function QuestionCard({ question, onAnswer }) {
  const [selected, setSelected] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);

  const handleSelect = (option) => {
    setSelected(option);
    const correct = option === question.correctAnswer;
    setIsCorrect(correct);
    onAnswer(correct); // Notify parent component
  };

  return (
    <div className="question-card">
      <h3>{question.questionText}</h3>

      <div className="options">
        {question.options.map((opt, i) => {
          let className = "option";
          if (selected) {
            if (opt === selected) {
              // Highlight selected option
              className += opt === question.correctAnswer ? " correct" : " wrong";
            } else if (opt === question.correctAnswer) {
              // If user chose wrong, highlight correct one
              className += " correct-answer";
            }
          }

          return (
            <button
              key={i}
              className={className}
              onClick={() => handleSelect(opt)}
              disabled={!!selected}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {selected && (
        <p className="feedback">
          {isCorrect ? "✅ Correct!" : `❌ Wrong! Correct: ${question.correctAnswer}`}
        </p>
      )}
    </div>
  );
}
