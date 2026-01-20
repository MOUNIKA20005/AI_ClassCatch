import React from "react";
import { useNavigate } from "react-router-dom";
import "./Landing.css";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing-container">
      {/* ✅ Top Navigation Bar */}
      <nav className="navbar">
        <h2 className="logo">AI ClassCatch</h2>
        <div className="nav-links">
          <button onClick={() => navigate("/about")}>About</button>
          <button onClick={() => navigate("/contact")}>Contact Us</button>
        </div>
      </nav>

      {/* ✅ Center Overlay */}
      <div className="overlay">
        <h1 className="title">Welcome to AI ClassCatch</h1>
        <p className="subtitle">
          More than Classes: Bridging Gaps, Unlocking Knowledge
        </p>

        <div className="buttons">
          <button onClick={() => navigate("/login")} className="btn">
            Login
          </button>
          <button onClick={() => navigate("/register")} className="btn">
            Register
          </button>
        </div>
      </div>
    </div>
  );
}
