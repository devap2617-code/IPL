import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import Teams from "./components/Teams";
import PointsTable from "./components/PointsTable";
import Stats from "./components/Stats";
import Predictor from "./components/Predictor";
import Intro from "./components/Intro";
import "./App.css";

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [activeTab, setActiveTab] = useState("Dashboard");

  const renderTab = () => {
    switch (activeTab) {
      case "Dashboard": return <Dashboard />;
      case "Teams": return <Teams />;
      case "Points Table": return <PointsTable />;
      case "Stats": return <Stats />;
      case "Predictor": return <Predictor />;
      default: return <Dashboard />;
    }
  };

  if (showIntro) {
    return (
      <div className="app">
        <Intro onEnter={() => setShowIntro(false)} />
      </div>
    );
  }

  return (
    <div className="app">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="main-content">
        {renderTab()}
      </main>
    </div>
  );
}
