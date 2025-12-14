import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// --- Component Imports ---
import Navbar from "./Component/Navbar";

// User Mode Screens
import First from "./Screens/First";
import Select from "./Screens/Select";
import Home from "./Screens/Home";
import Quiz from "./Component/Quiz";
import ScorePage from "./Component/ScorePage";

// Admin Screens
import Admin from "./Screens/Admin";
import AddQuestions from "./Screens/AddQuestions";
import AllQuestions from "./Screens/AllQuestions";

export default function App() {
  return (
    <Router>
      <Navbar />

        <Routes>
        {/* Default Route → Redirect to Home */}
        <Route path="/" element={<Navigate to="/home" replace />} />

        {/* USER MODE ROUTES */}
        <Route path="/first" element={<First />} />
        <Route path="/select" element={<Select />} />
        <Route path="/home" element={<Home />} />

        {/* QUIZ ROUTE WITH PARAMS */}
        <Route path="/quiz/:language/:type" element={<Quiz />} />

        {/* SCORE PAGE */}
        <Route path="/score" element={<ScorePage />} />

        {/* 2. CRITICAL: REVIEW ANSWERS ROUTE ADDED */}

        {/* ADMIN ROUTES */}
        <Route path="/admin" element={<Admin />} />
        <Route path="/AddQuestions" element={<AddQuestions />} />
        <Route path="/AllQuestions" element={<AllQuestions />} />

         {/* 404 PAGE */}
        <Route path="*" element={<p style={{ padding: 40 }}>Page not found 😕</p>} />
      </Routes>
    </Router>
  );
}