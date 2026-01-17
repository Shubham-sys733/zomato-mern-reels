import React from "react";
import { useNavigate, Link } from "react-router-dom";
import "../../style/auth-shared.css";
import DarkModeToggle from "./DarkModeToggle.jsx";

export default function AuthChoice() {
  const navigate = useNavigate();

  return (
    <div className="welcome-container">
      <DarkModeToggle />

      <div className="welcome-logo">
        <img src="/logo-light.png" alt="Logo" className="light" />
        <img src="/logo-dark.png" alt="Logo" className="dark" />
      </div>

      <h1 className="welcome-title">Welcome</h1>
      <p className="welcome-text">
        Register as a User or Food Partner
      </p>

      <div className="welcome-buttons">
        <button
          className="button"
          onClick={() => navigate("/user/register")}
        >
          Register as User
        </button>

        <button
          className="button partner-btn"
          onClick={() => navigate("/partner/register")}
        >
          Register as Food Partner
        </button>
      </div>

      <div className="welcome-links">
        <Link className="switch-link" to="/user/login">User Login</Link>
        <Link className="switch-link" to="/partner/login">Partner Login</Link>
      </div>
    </div>
  );
}
