import React from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  const handleStart = () => {
    navigate("/quiz", { state: { language: "python" } });
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Choose Your Quiz</h1>
      <button
        onClick={handleStart}
        style={{
          backgroundColor: "#4CAF50",
          color: "white",
          padding: "15px 30px",
          fontSize: "18px",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
        }}
      >
        Python
      </button>
    </div>
  );
}
