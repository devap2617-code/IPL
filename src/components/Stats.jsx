import React, { useState } from "react";
import { topBatsmen, topBowlers } from "../data/iplData";

export default function Stats() {
  const [view, setView] = useState("batting");
  const players = view === "batting" ? topBatsmen : topBowlers;
  const leader = players[0];

  return (
    <div className="stats-page">
      <div className="page-header">
        <h1>Player Statistics</h1>
        <p className="subtitle">IPL 2024 · Orange & Purple Cap race</p>
      </div>

      <div className="tab-switcher">
        <button className={`tab-switch-btn ${view === "batting" ? "active" : ""}`} onClick={() => setView("batting")}>
          🟠 Batting
        </button>
        <button className={`tab-switch-btn ${view === "bowling" ? "active" : ""}`} onClick={() => setView("bowling")}>
          🟣 Bowling
        </button>
      </div>

      {/* Leader banner */}
      <div className="stats-leader-banner">
        <div>
          <div className="slb-badge">{view === "batting" ? "🟠 Orange Cap" : "🟣 Purple Cap"}</div>
          <div className="slb-name" style={{ marginTop: 8 }}>{leader.name}</div>
          <div className="slb-team">{leader.team}</div>
        </div>
        <div className="slb-nums">
          {view === "batting" ? (
            <>
              <div className="slb-num"><span className="slb-num-val">{leader.runs}</span><span className="slb-num-label">Runs</span></div>
              <div className="slb-num"><span className="slb-num-val">{leader.avg}</span><span className="slb-num-label">Avg</span></div>
              <div className="slb-num"><span className="slb-num-val">{leader.sr}</span><span className="slb-num-label">SR</span></div>
            </>
          ) : (
            <>
              <div className="slb-num"><span className="slb-num-val">{leader.wickets}</span><span className="slb-num-label">Wkts</span></div>
              <div className="slb-num"><span className="slb-num-val">{leader.avg}</span><span className="slb-num-label">Avg</span></div>
              <div className="slb-num"><span className="slb-num-val">{leader.eco}</span><span className="slb-num-label">Eco</span></div>
            </>
          )}
        </div>
      </div>

      {/* Rest of the list */}
      <div className="stats-grid">
        {players.slice(1).map((p, i) => (
          <div className="stat-row-card" key={p.name}>
            <span className="src-rank">#{i + 2}</span>
            <div className="src-info">
              <div className="src-name">{p.name}</div>
              <div className="src-team">{p.team}</div>
            </div>
            <div className="src-nums">
              {view === "batting" ? (
                <>
                  <div className="src-num"><span className="src-num-val">{p.runs}</span><span className="src-num-label">Runs</span></div>
                  <div className="src-num"><span className="src-num-val">{p.sr}</span><span className="src-num-label">SR</span></div>
                </>
              ) : (
                <>
                  <div className="src-num"><span className="src-num-val">{p.wickets}</span><span className="src-num-label">Wkts</span></div>
                  <div className="src-num"><span className="src-num-val">{p.eco}</span><span className="src-num-label">Eco</span></div>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
