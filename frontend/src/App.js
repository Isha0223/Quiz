import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./Component/Navbar";
import First from "./Screens/First";
import Select from "./Screens/Select";
import Home from "./Screens/Home";
import Quiz from "./Component/Quiz";   // <-- Import your Quiz component
import ScorePage from "./Component/ScorePage";

export default function App() {
  return (
    <Router>
      <Navbar />

      <Routes>

        {/* 🔹 Default route → Redirect to Home page */}
        <Route path="/" element={<Navigate to="/Home" />} />

        {/* 🔹 Pages */}
        <Route path="/first" element={<First />} />
        <Route path="/select" element={<Select />} />
        <Route path="/home" element={<Home />} />

        {/* 🔹 Quiz page (language-based) */}
        <Route path="/quiz/:language" element={<Quiz />} />

        {/* 🔹 Score Page */}
        <Route path="/score" element={<ScorePage />} />

        {/* 🔹 Fallback for unknown URLs */}
        <Route path="*" element={<p style={{ padding: 40 }}>Page not found 😕</p>} />

      </Routes>
    </Router>
  );
}
