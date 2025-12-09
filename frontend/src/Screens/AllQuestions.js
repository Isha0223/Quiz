import { useEffect, useState } from "react";
import "./AllQuestions.css";

export default function AllQuestions() {
  const [questions, setQuestions] = useState([]);

  useEffect(() => {
    // Replace this with MongoDB fetch later
    const sampleData = [
      {
        language: "Python",
        type: "MCQ",
        question: "Which function prints output?",
        options: ["echo()", "say()", "print()", "display()"],
        correctAnswer: "print()",
      },
      {
        language: "HTML",
        type: "Open Ended",
        question: "What does <p> stand for?",
        correctAnswer: "Paragraph",
      },
    ];

    setQuestions(sampleData);
  }, []);

  return (
    <div className="all-container">
      <h2>All Questions</h2>

      <div className="question-list">
        {questions.map((q, index) => (
          <div className="question-card" key={index}>
            <h3>
              {index + 1}. {q.question}
            </h3>

            <p>
              <strong>Language:</strong> {q.language}
            </p>

            <p>
              <strong>Type:</strong> {q.type}
            </p>

            {q.options && q.options.length > 0 && (
              <div>
                <strong>Options:</strong>
                <ul>
                  {q.options.map((op, i) => (
                    <li key={i}>{op}</li>
                  ))}
                </ul>
              </div>
            )}

            <p>
              <strong>Correct Answer:</strong> {q.correctAnswer}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
