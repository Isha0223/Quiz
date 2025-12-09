import { useState } from "react";
import "./AddQuestions.css";

export default function AddQuestions() {
  const [language, setLanguage] = useState("");
  const [type, setType] = useState("");
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", "", "", ""]);
  const [correctAnswer, setCorrectAnswer] = useState("");

  const languages = ["HTML", "CSS", "JavaScript", "Python", "C", "Java"];
  const types = ["MCQ", "Fill in the Blank", "Open Ended"];

  const handleSubmit = () => {
    if (!language || !type || !question) {
      alert("Please fill all required fields!");
      return;
    }

    const data = {
      language,
      type,
      question,
      options: type === "MCQ" ? options : [],
      correctAnswer,
    };

    console.log("Saving Question:", data);

    alert("Question Added Successfully!");
    
    // Reset
    setLanguage("");
    setType("");
    setQuestion("");
    setOptions(["", "", "", ""]);
    setCorrectAnswer("");
  };

  return (
    <div className="add-container">
      <h2>Add a New Question</h2>

      <label>Language:</label>
      <select value={language} onChange={(e) => setLanguage(e.target.value)}>
        <option value="">Select Language</option>
        {languages.map((lang) => (
          <option key={lang}>{lang}</option>
        ))}
      </select>

      <label>Question Type:</label>
      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="">Select Type</option>
        {types.map((t) => (
          <option key={t}>{t}</option>
        ))}
      </select>

      <label>Question:</label>
      <textarea
        value={question}
        placeholder="Enter your question"
        onChange={(e) => setQuestion(e.target.value)}
      />

      {type === "MCQ" && (
        <>
          <label>Options:</label>
          {options.map((op, index) => (
            <input
              key={index}
              type="text"
              placeholder={`Option ${index + 1}`}
              value={op}
              onChange={(e) => {
                const newOptions = [...options];
                newOptions[index] = e.target.value;
                setOptions(newOptions);
              }}
            />
          ))}

          <label>Correct Answer:</label>
          <input
            type="text"
            value={correctAnswer}
            onChange={(e) => setCorrectAnswer(e.target.value)}
            placeholder="Correct option"
          />
        </>
      )}

      {type !== "MCQ" && (
        <>
          <label>Correct Answer:</label>
          <input
            type="text"
            value={correctAnswer}
            onChange={(e) => setCorrectAnswer(e.target.value)}
            placeholder="Correct answer"
          />
        </>
      )}

      <button className="save-btn" onClick={handleSubmit}>
        Save Question
      </button>
    </div>
  );
}
