import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import "../../assets/shared.css";

export default function UserRegister() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const fullName = e.target.fullName.value.trim();
    const email = e.target.email.value.trim();
    const password = e.target.password.value;

    if (!fullName || !email || !password) {
      setError("All fields are required");
      setLoading(false);
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:3000/api/auth/user/register",
        { fullName, email, password },
        { headers: { "Content-Type": "application/json" } }
      );

      console.log("✅ User Register response:", res.data);
      navigate("/user/login");
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || err.message || "Something went wrong";
      console.error("❌ Register error:", errorMessage);
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <div className="form-title">User Registration</div>
      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="fullName">Full Name</label>
          <input
            id="fullName"
            type="text"
            name="fullName"
            required
            autoComplete="name"
          />
        </div>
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
            autoComplete="new-password"
          />
        </div>
        <button type="submit" className="button" disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </button>
      </form>

      <Link className="switch-link" to="/user/login">
        Already have an account? Login
      </Link>
    </div>
  );
}
