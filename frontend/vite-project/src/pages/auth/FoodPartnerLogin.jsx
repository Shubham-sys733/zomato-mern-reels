import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import "../../style/auth-shared.css";
import DarkModeToggle from "./DarkModeToggle.jsx";

export default function FoodPartnerLogin() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const email = e.target.email.value.trim();
    const password = e.target.password.value;

    if (!email || !password) {
      setError("Both email and password are required");
      setLoading(false);
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:3000/api/auth/food-partner/login",
        { email, password },
        { withCredentials: true } // include cookies if backend sets them
      );

      console.log("✅ Food Partner Login response:", res.data);

      // Save token & partner info for future requests
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("foodPartner", JSON.stringify(res.data.partner));

      // Redirect to profile page after login
      navigate(`/profile/${res.data.partner.id}`);
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || err.message || "Something went wrong";
      console.error("❌ Login error:", errorMessage);
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <DarkModeToggle />
      <div className="form-title">Food Partner Login</div>
      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            name="email"
            required
            autoComplete="email"
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            name="password"
            required
            autoComplete="current-password"
          />
        </div>

        <button type="submit" className="button" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>

      <Link className="switch-link" to="/partner/register">
        Don’t have an account? Register
      </Link>
    </div>
  );
}
