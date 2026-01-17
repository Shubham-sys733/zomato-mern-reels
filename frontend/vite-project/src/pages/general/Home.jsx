import React from "react";
import { Link } from "react-router-dom";
import "../../style/App.css"; // replace with your existing CSS if needed

export default function Home() {
  return (
    <div className="landing-container">
      <h1>Welcome to Food Reels 🍔</h1>
      <p>Choose your role to continue</p>

      <div className="landing-buttons">
        <div>
          <h2>User</h2>
          <Link className="button" to="/user/login">Login</Link>
          <Link className="button" to="/user/register">Register</Link>
        </div>

        <div>
          <h2>Food Partner</h2>
          <Link className="button" to="/partner/login">Login</Link>
          <Link className="button" to="/partner/register">Register</Link>
        </div>
      </div>
    </div>
  );
}
