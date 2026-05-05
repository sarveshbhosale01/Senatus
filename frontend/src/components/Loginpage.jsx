import React, { useState } from "react";
import "./LoginPage.css";

export default function LoginPage() {
  const [tab, setTab] = useState("login");

  return (
    <div className="page">

      <div className="bg"></div>

      <div className="content">

        {/* HEADER */}
        <div className="hero-text">
          <h1>SenatusAI</h1>
          <p>Where Intelligence Meets Judgment</p>
        </div>

        {/* MAIN CARD */}
        <div className="auth-container">

          {/* LEFT PANEL */}
          <div className="left-panel">

            <div className="logo-wrapper">
              <img src="/Logo.png" alt="logo" />
            </div>

            <h2>SenatusAI</h2>
            <p>Unveiling the best performing AI search model.</p>

          </div>

          {/* RIGHT PANEL */}
          <div className="right-panel">

            {/* TABS */}
            <div className="tabs">
              <span
                className={tab === "login" ? "active" : ""}
                onClick={() => setTab("login")}
              >
                Login
              </span>
              <span
                className={tab === "signup" ? "active" : ""}
                onClick={() => setTab("signup")}
              >
                Sign Up
              </span>
            </div>

            {/* FORM */}
            <div className="form">

              <h3>
                {tab === "login" ? "Welcome Back" : "Create Account"}
              </h3>

              <div className="input">
                <input type="email" placeholder="Email address" />
              </div>

              <div className="input">
                <input type="password" placeholder="Password" />
              </div>

              {tab === "signup" && (
                <div className="input">
                  <input type="password" placeholder="Confirm Password" />
                </div>
              )}

              <button className="btn">
                {tab === "login" ? "Login" : "Sign Up"}
              </button>

              <div className="divider">or continue with</div>

              <div className="social">
                <div>G</div>
                <div>🪟</div>
                <div></div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}