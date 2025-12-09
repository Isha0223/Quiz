import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./Quiz.css";

export default function QuizPage() {
    const { language, type } = useParams();
    const navigate = useNavigate();

    const [questions, setQuestions] = useState([]);
    const [index, setIndex] = useState(0);
    const [selected, setSelected] = useState(null);
    const [score, setScore] = useState(0);
    const [isLoading, setIsLoading] = useState(true);

    const [userInput, setUserInput] = useState("");

    const current = questions[index];
    const isLastQuestion = index === questions.length - 1;

    const fixedType = type.toLowerCase();

    // -----------------------------------------
    // FETCH QUESTIONS
    // -----------------------------------------
    useEffect(() => {
        setIsLoading(true);
        setQuestions([]);
        setIndex(0);
        setScore(0);

        const URL = `http://localhost:5000/api/questions?language=${language.toLowerCase()}&type=${fixedType}`;

        fetch(URL)
            .then((res) => res.json())
            .then((data) => setQuestions(data.questions || []))
            .catch(() => alert("Server error"))
            .finally(() => setIsLoading(false));
    }, [language, fixedType]);

    // -----------------------------------------
    // CHECK ANSWER (NO AUTO NEXT)
    // -----------------------------------------
    const handleSubmit = () => {
        if (!current) return;

        let userAnswer = selected ?? userInput;
        if (userAnswer == null) return;

        const right = current.correctAnswer?.toString().trim().toLowerCase();
        const user = userAnswer.toString().trim().toLowerCase();

        if (current.type === "mcq" || current.type === "fillblank") {
            if (user === right) setScore((p) => p + 1);
        }

        handleNext();
    };

    // -----------------------------------------
    // NEXT / PREVIOUS
    // -----------------------------------------
    const handleNext = () => {
        if (isLastQuestion) {
            navigate("/score", { state: { score, total: questions.length } });
            return;
        }

        setIndex((p) => p + 1);
        setSelected(null);
        setUserInput("");
    };

    const handlePrev = () => {
        if (index > 0) {
            setIndex((p) => p - 1);
            setSelected(null);
            setUserInput("");
        }
    };

    // -----------------------------------------
    // LOADING
    // -----------------------------------------
    if (isLoading) {
        return (
            <div className="quiz-loading">
                <h1>Loading...</h1>
                <p>Fetching {language} / {fixedType} questions...</p>
            </div>
        );
    }

    // -----------------------------------------
    // NO QUESTIONS
    // -----------------------------------------
    if (questions.length === 0) {
        return (
            <div className="quiz-no-data">
                <h1>No Questions Found 😥</h1>
                <p>No {fixedType} questions found for {language}.</p>
                <button className="btn-back" onClick={() => navigate("/select-quiz")}>
                    Go Back
                </button>
            </div>
        );
    }

    // -----------------------------------------
    // MAIN QUIZ UI
    // -----------------------------------------
    return (
        <div className="quiz-container">
            <h2 className="quiz-title">
                {language.toUpperCase()} • {fixedType.toUpperCase()}
            </h2>

            <div className="quiz-card">
                <h3 className="quiz-question">
                    Q{index + 1}: {current.question}
                </h3>

                {/* MCQ UPDATED */}
                {current.type === "mcq" && (
                    <>
                        {current.options?.map((opt, i) => {
                            let className = "quiz-option";

                            if (selected !== null) {
                                if (opt === current.correctAnswer) {
                                    className += " correct"; // Green
                                } else if (opt === selected) {
                                    className += " wrong"; // Red
                                }
                            }

                            return (
                                <button
                                    key={i}
                                    onClick={() => selected === null && setSelected(opt)}
                                    className={className}
                                    disabled={selected !== null}
                                >
                                    {opt}
                                </button>
                            );
                        })}

                        <div className="quiz-navigation">
                            <button
                                className="btn-prev"
                                onClick={handlePrev}
                                disabled={index === 0}
                            >
                                ← Previous
                            </button>

                            <button
                                className="btn-next"
                                onClick={handleSubmit}
                                disabled={selected === null}
                            >
                                {isLastQuestion ? "Submit Quiz" : "Next →"}
                            </button>
                        </div>
                    </>
                )}

                {/* FILL BLANK */}
                {current.type === "fillblank" && (
                    <div className="quiz-non-mcq-controls">
                        <input
                            type="text"
                            className="quiz-input"
                            placeholder="Enter your answer..."
                            value={userInput}
                            onChange={(e) => setUserInput(e.target.value)}
                        />

                        <button
                            className="btn-next"
                            onClick={handleSubmit}
                            disabled={userInput.trim() === ""}
                        >
                            {isLastQuestion ? "Submit Quiz" : "Next →"}
                        </button>
                    </div>
                )}

                {/* OPEN ENDED */}
                {current.type === "openended" && (
                    <div className="quiz-non-mcq-controls">
                        <textarea
                            className="quiz-textarea"
                            placeholder="Write your answer..."
                            value={userInput}
                            onChange={(e) => setUserInput(e.target.value)}
                        />

                        <button
                            className="btn-next"
                            onClick={handleNext}
                            disabled={userInput.trim() === ""}
                        >
                            {isLastQuestion ? "Submit Quiz" : "Next →"}
                        </button>
                    </div>
                )}

                {/* POLL */}
                {current.type === "poll" && (
                    <>
                        <p className="note-text">Polls are for data collection (no score).</p>

                        {current.options?.map((opt, i) => (
                            <button
                                key={i}
                                onClick={() => setSelected(opt)}
                                className={`quiz-option ${selected === opt ? "selected" : ""}`}
                            >
                                {opt}
                            </button>
                        ))}

                        <button
                            className="btn-next"
                            onClick={handleNext}
                            disabled={selected === null}
                        >
                            {isLastQuestion ? "Finish" : "Next →"}
                        </button>
                    </>
                )}

                <div className="quiz-footer">
                    <p className="quiz-counter">
                        Question {index + 1} / {questions.length}
                    </p>
                    <p className="quiz-score">Score: {score}</p>
                </div>
            </div>
        </div>
    );
}
