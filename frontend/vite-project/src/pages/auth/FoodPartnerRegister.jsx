import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import "../../style/auth-shared.css";
import DarkModeToggle from "./DarkModeToggle.jsx";

export default function FoodPartnerRegister() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const data = {
      businessName: e.target.businessName.value.trim(),
      name: e.target.contactName.value.trim(),
      phone: e.target.phone.value.trim(),
      email: e.target.email.value.trim(),
      password: e.target.password.value,
      address: e.target.address.value.trim(),
    };

    if (!data.businessName || !data.name || !data.phone || !data.email || !data.password || !data.address) {
      setError("All fields are required");
      setLoading(false);
      return;
    }

    try {
      await axios.post(
        "http://localhost:3000/api/auth/food-partner/register",
        data,
        { withCredentials: true }
      );

      navigate("/partner/login");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <DarkModeToggle />
      <div className="form-title">Food Partner Registration</div>
      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="businessName">Business Name</label>
          <input id="businessName" type="text" name="businessName" required autoComplete="organization" />
        </div>
        <div className="form-group">
          <label htmlFor="contactName">Contact Name</label>
          <input id="contactName" type="text" name="contactName" required autoComplete="name" />
        </div>
        <div className="form-group">
          <label htmlFor="phone">Phone</label>
          <input id="phone" type="tel" name="phone" required autoComplete="tel" />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" name="email" required autoComplete="email" />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input id="password" type="password" name="password" required autoComplete="new-password" />
        </div>
        <div className="form-group">
          <label htmlFor="address">Address</label>
          <input id="address" type="text" name="address" required autoComplete="street-address" />
        </div>

        <button type="submit" className="button" disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </button>
      </form>

      <Link className="switch-link" to="/partner/login">
        Already have an account? Login
      </Link>
    </div>
  );
}
