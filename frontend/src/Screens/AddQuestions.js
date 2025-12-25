import React, { useState } from "react";
import "./AddQuestions.css";

export default function AdminAddQuestion() {
  const [language, setLanguage] = useState("HTML");
  const [type, setType] = useState("MCQ");
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", "", "", ""]);
  const [correct, setCorrect] = useState("");

  const saveQuestion = () => {
    if (!question) {
      alert("Question is required");
      return;
    }

    const stored =
      JSON.parse(localStorage.getItem("quizQuestions")) || [];

    const newQuestion = {
      id: Date.now(),
      language,
      type,
      question,
      options: type === "MCQ" ? options : [],
      correctAnswer:
        type === "Open Ended" ? "" : correct
    };

    stored.push(newQuestion);
    localStorage.setItem(
      "quizQuestions",
      JSON.stringify(stored)
    );

    alert("Question Added Successfully ✅");

    setQuestion("");
    setOptions(["", "", "", ""]);
    setCorrect("");
  };

  return (
    <div className="admin-add">
      <h2>➕ Add Question</h2>

      {/* LANGUAGE */}
      <select
        value={language}
        onChange={e => setLanguage(e.target.value)}
      >
        <option>HTML</option>
        <option>CSS</option>
        <option>JavaScript</option>
        <option>Python</option>
        <option>C</option>
        <option>Java</option>
      </select>

      {/* TYPE */}
      <select
        value={type}
        onChange={e => setType(e.target.value)}
      >
        <option>MCQ</option>
        <option>Fill in the Blank</option>
        <option>Open Ended</option>
      </select>

      {/* QUESTION */}
      <input
        placeholder="Enter Question"
        value={question}
        onChange={e => setQuestion(e.target.value)}
      />

      {/* MCQ OPTIONS */}
      {type === "MCQ" &&
        options.map((op, i) => (
          <input
            key={i}
            placeholder={`Option ${i + 1}`}
            value={op}
            onChange={e => {
              const copy = [...options];
              copy[i] = e.target.value;
              setOptions(copy);
            }}
          />
        ))}

      {/* CORRECT ANSWER */}
      {type !== "Open Ended" && (
        <input
          placeholder="Correct Answer"
          value={correct}
          onChange={e => setCorrect(e.target.value)}
        />
      )}

      <button onClick={saveQuestion}>
        Save Question
      </button>
    </div>
  );
}
