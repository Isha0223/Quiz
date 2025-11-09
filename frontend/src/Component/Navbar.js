import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light">
      <Link className="navbar-brand" to="/">Quiz</Link>
      <div className="collapse navbar-collapse" id="navbarNav">
      </div>
    </nav>
  );
}
