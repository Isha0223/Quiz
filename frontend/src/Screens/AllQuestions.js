import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import './AllQuestions.css';

export default function AdminViewQuestions() {
  const [questions, setQuestions] = useState([]);
  const navigate = useNavigate();

  /* LOAD QUESTIONS ON PAGE LOAD */
  useEffect(() => {
    loadQuestions();
  }, []);

  const loadQuestions = () => {
    const storedQuestions =
      JSON.parse(localStorage.getItem("quizQuestions")) || [];
    setQuestions(storedQuestions);
  };

  /* DELETE QUESTION */
  const deleteQuestion = id => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this question?"
    );
    if (!confirmDelete) return;

    const updatedQuestions = questions.filter(q => q.id !== id);
    localStorage.setItem(
      "quizQuestions",
      JSON.stringify(updatedQuestions)
    );
    setQuestions(updatedQuestions);
  };

  /* EDIT QUESTION */
  const editQuestion = id => {
    navigate(`/admin/edit/${id}`);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>📄 All Questions</h2>

      {questions.length === 0 && (
        <p>No questions added yet.</p>
      )}

      {questions.map(q => (
        <div
          key={q.id}
          style={{
            border: "1px solid #d1d5db",
            borderRadius: 8,
            padding: 15,
            marginBottom: 15,
            background: "#f9fafb"
          }}
        >
          <p>
            <strong>Language:</strong> {q.language} |{" "}
            <strong>Type:</strong> {q.type}
          </p>

          <p>
            <strong>Question:</strong> {q.question}
          </p>

          {q.options && q.options.length > 0 && (
            <ul>
              {q.options.map((opt, index) => (
                <li key={index}>{opt}</li>
              ))}
            </ul>
          )}

          <p>
            <strong>Correct Answer:</strong>{" "}
            {q.correctAnswer}
          </p>

          <button
            onClick={() => editQuestion(q.id)}
            style={{
              padding: "6px 12px",
              marginRight: 10,
              cursor: "pointer"
            }}
          >
            ✏️ Edit
          </button>

          <button
            onClick={() => deleteQuestion(q.id)}
            style={{
              padding: "6px 12px",
              cursor: "pointer",
              color: "red"
            }}
          >
            🗑️ Delete
          </button>
        </div>
      ))}
    </div>
  );
}
