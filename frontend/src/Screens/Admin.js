import React, { useState, useEffect } from "react";
import "./Admin.css";

const Admin = () => {
  const ADMIN_EMAIL = "admin@gmail.com";
  const ADMIN_PASSWORD = "12345";

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [questions, setQuestions] = useState([]);
  const [newQuestion, setNewQuestion] = useState({
    question: "",
    options: ["", "", "", ""],
    correctAnswer: "",
    section: "",
  });

  // Handle login input
  const handleLoginChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  // Login submit
  const handleLoginSubmit = (e) => {
    e.preventDefault();

    if (
      loginData.email === ADMIN_EMAIL &&
      loginData.password === ADMIN_PASSWORD
    ) {
      setIsLoggedIn(true);
      alert("Login successful!");
    } else {
      alert("Invalid email or password");
    }
  };

  // Fetch questions (only after login)
  useEffect(() => {
    if (isLoggedIn) {
      fetch("http://localhost:5000/api/questions")
        .then((res) => res.json())
        .then((data) => setQuestions(data))
        .catch((err) => console.error("Error fetching questions:", err));
    }
  }, [isLoggedIn]);

  const handleChange = (e) => {
    setNewQuestion({ ...newQuestion, [e.target.name]: e.target.value });
  };

  const handleOptionChange = (index, value) => {
    const updatedOptions = [...newQuestion.options];
    updatedOptions[index] = value;
    setNewQuestion({ ...newQuestion, options: updatedOptions });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newQuestion),
      });

      if (res.ok) {
        alert("Question added successfully!");
        setNewQuestion({
          question: "",
          options: ["", "", "", ""],
          correctAnswer: "",
          section: "",
        });

        const data = await fetch("http://localhost:5000/api/questions").then(
          (r) => r.json()
        );
        setQuestions(data);
      } else {
        alert("Failed to add question");
      }
    } catch (error) {
      console.error("Error adding question:", error);
    }
  };

  // --------------------------------
  //        UI RETURN PART
  // --------------------------------

  // 🔒 If not logged in → show login form
  if (!isLoggedIn) {
    return (
      <div className="admin-login">
        <h2>Admin Login</h2>
        <form onSubmit={handleLoginSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Enter admin email"
            value={loginData.email}
            onChange={handleLoginChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Enter password"
            value={loginData.password}
            onChange={handleLoginChange}
            required
          />
          <button type="submit">Login</button>
        </form>
      </div>
    );
  }

  // 🔓 If logged in → show admin panel
  return (
    <div className="admin-container">
      <h2>Add New Question</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="question"
          placeholder="Enter question"
          value={newQuestion.question}
          onChange={handleChange}
          required
        />

        {newQuestion.options.map((opt, index) => (
          <input
            key={index}
            type="text"
            placeholder={`Option ${index + 1}`}
            value={opt}
            onChange={(e) => handleOptionChange(index, e.target.value)}
            required
          />
        ))}

        <input
          type="text"
          name="correctAnswer"
          placeholder="Correct Answer"
          value={newQuestion.correctAnswer}
          onChange={handleChange}
          required
        />

        <select
          name="section"
          value={newQuestion.section}
          onChange={handleChange}
          required
        >
          <option value="">Select Section</option>
          <option value="HTML">HTML</option>
          <option value="CSS">CSS</option>
          <option value="C">C</option>
          <option value="Java">Java</option>
          <option value="Python">Python</option>
          <option value="JS">JavaScript</option>
        </select>

        <button type="submit">Add Question</button>
      </form>

      <h3>Existing Questions</h3>
      <ul>
        {questions.map((q, index) => (
          <li key={index}>
            <strong>{q.section}</strong>: {q.question}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Admin;
