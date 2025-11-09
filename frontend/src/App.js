import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./Component/Navbar";
import First from "./Screens/First";
import Select from "./Screens/Select";
import Homepy from "./Component/Homepy";
import QuizPage from "./Component/QuizPage";
import ScorePage from './Component/ScorePage';

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        {/* 👇 Default route redirects to Sign Up page */}
        <Route path="/" element={<Navigate to="/First" state={{ showSignUp: true }} replace />} />        <Route path="/First" element={<First />} />
        <Route path="/select" element={<Select />} />
        <Route path="/First" element={<First />} />
        <Route path="/" element={<Homepy />} />
        <Route path="/quiz" element={<QuizPage />} />
        <Route path="/scorepage" element={<ScorePage />} />
      </Routes>
    </Router>
  );
}
