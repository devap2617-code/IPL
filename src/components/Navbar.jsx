import React from "react";

const tabs = ["Dashboard", "Teams", "Points Table", "Stats", "Predictor"];

export default function Navbar({ activeTab, setActiveTab }) {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="ipl-logo">🏏</span>
        <span className="brand-text">IPL <span className="brand-accent">2024</span></span>
      </div>
      <div className="navbar-tabs">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={`nav-tab ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>
    </nav>
  );
}
