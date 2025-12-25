import React, { useState, useEffect } from "react";
import "./AdminPage.css";

export default function AdminPage() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    question: "",
    options: ["", "", "", ""],
    correctAnswer: "",
    category: "",
    type: "",
  });

  const CATEGORIES = ["HTML", "CSS", "JavaScript", "Python", "C", "Java"];
  const TYPES = ["Multiple Choice", "Fill in the Blank", "Open Ended", "Poll"];

  // ------------------------------------
  // 🔁 FETCH QUESTIONS (REUSABLE)
  // ------------------------------------
  const fetchQuestions = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/admin/questions");
      const data = await res.json();
      setQuestions(data);
      setLoading(false);
    } catch (err) {
      console.log("Error fetching questions", err);
      setLoading(false);
    }
  };

  // Load questions on page load
  useEffect(() => {
    fetchQuestions();
  }, []);

  // ------------------------------------
  // FORM HANDLERS
  // ------------------------------------
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleOptionChange = (index, value) => {
    const updated = [...form.options];
    updated[index] = value;
    setForm({ ...form, options: updated });
  };

  // ------------------------------------
  // ADD QUESTION
  // ------------------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.question || !form.category || !form.type) {
      alert("Please fill all required fields");
      return;
    }

    try {
      const res = await fetch("/api/admin/add-question", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Failed");

      alert("Question added successfully!");

      // 🔥 Reload questions from backend
      fetchQuestions();

      // Reset form
      setForm({
        question: "",
        options: ["", "", "", ""],
        correctAnswer: "",
        category: "",
        type: "",
      });
    } catch (err) {
      alert("Error saving question");
    }
  };

  // ------------------------------------
  // DELETE QUESTION
  // ------------------------------------
  const deleteQuestion = async (id) => {
    if (!window.confirm("Delete this question?")) return;

    try {
      await fetch(`/api/admin/delete/${id}`, { method: "DELETE" });

      // 🔥 Reload questions from backend
      fetchQuestions();
    } catch (err) {
      alert("Error deleting question");
    }
  };

  // ------------------------------------
  // UI
  // ------------------------------------
  return (
    <div className="admin-container">
      <h1 className="admin-title">Admin Dashboard</h1>

      {/* ---------------- ADD QUESTION ---------------- */}
      <div className="admin-card">
        <h2>Add New Question</h2>

        <form onSubmit={handleSubmit}>
          <label>Question</label>
          <textarea
            name="question"
            value={form.question}
            onChange={handleChange}
            placeholder="Enter question here"
          />

          <div className="row">
            <div>
              <label>Category</label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
              >
                <option value="">Select</option>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label>Type</label>
              <select
                name="type"
                value={form.type}
                onChange={handleChange}
              >
                <option value="">Select</option>
                {TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {form.type === "Multiple Choice" && (
            <>
              <label>Options</label>
              {form.options.map((opt, i) => (
                <input
                  key={i}
                  type="text"
                  value={opt}
                  onChange={(e) => handleOptionChange(i, e.target.value)}
                  placeholder={`Option ${i + 1}`}
                />
              ))}

              <label>Correct Answer</label>
              <input
                type="text"
                name="correctAnswer"
                value={form.correctAnswer}
                onChange={handleChange}
                placeholder="Correct answer"
              />
            </>
          )}

          <button className="btn-primary">Add Question</button>
        </form>
      </div>

      {/* ---------------- VIEW QUESTIONS ---------------- */}
      <div className="admin-card">
        <h2>All Questions</h2>

        {loading ? (
          <p>Loading...</p>
        ) : questions.length === 0 ? (
          <p>No questions found</p>
        ) : (
          <div className="question-list">
            {questions.map((q) => (
              <div key={q._id} className="question-item">
                <p>
                  <strong>Q:</strong> {q.question}
                </p>
                <p>
                  <strong>Category:</strong> {q.category} |{" "}
                  <strong>Type:</strong> {q.type}
                </p>
                <button
                  className="btn-delete"
                  onClick={() => deleteQuestion(q._id)}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
