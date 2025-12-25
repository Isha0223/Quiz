import React from "react";
import { useNavigate } from "react-router-dom";
import './Admin.css';

export default function AdminDashboard() {
  const navigate = useNavigate();

  return (
    <div className="admin">
      <h2>Welcome, Admin 👋</h2>
      <p>You can manage all quiz content from here.</p>

      <button onClick={() => navigate("/admin/add")}>
        ➕ Add Questions
      </button>

      <button onClick={() => navigate("/admin/view")}>
        📄 View All Questions
      </button>

      <button onClick={() => navigate("/")}>
        🚪 Logout
      </button>
    </div>
  );
}
