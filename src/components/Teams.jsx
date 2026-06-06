import React, { useState } from "react";
import { teams } from "../data/iplData";

export default function Teams() {
  const [selected, setSelected] = useState(null);
  const team = teams.find((t) => t.id === selected);

  return (
    <div className="teams-page">
      <div className="page-header">
        <h1>IPL Teams</h1>
        <p className="subtitle">10 franchises · Click a team to explore</p>
      </div>

      <div className="teams-grid-wrap">
        {teams.map((t) => (
          <div
            key={t.id}
            className={`team-tile ${selected === t.id ? "active" : ""}`}
            style={{ "--tc": t.color }}
            onClick={() => setSelected(selected === t.id ? null : t.id)}
          >
            <div className="team-tile-emoji">{t.emoji}</div>
            <div className="team-tile-short">{t.shortName}</div>
            <div className="team-tile-name">{t.name}</div>
            <div className="team-tile-titles">
              {t.titles > 0 ? "🏆".repeat(Math.min(t.titles, 5)) : "—"}
              {t.titles > 0 && <span className="team-tile-title-count">{t.titles} title{t.titles > 1 ? "s" : ""}</span>}
            </div>
          </div>
        ))}
      </div>

      {team && (
        <div className="team-detail-panel" style={{ "--tc": team.color }}>
          <div className="tdp-header">
            <span className="tdp-emoji">{team.emoji}</span>
            <div>
              <div className="tdp-name">{team.name}</div>
              <span className="tdp-short">{team.shortName}</span>
            </div>
          </div>
          <div className="tdp-stats">
            <div className="tdp-stat">
              <span className="tdp-stat-label">Captain</span>
              <span className="tdp-stat-val">👑 {team.captain}</span>
            </div>
            <div className="tdp-stat">
              <span className="tdp-stat-label">Home Ground</span>
              <span className="tdp-stat-val">🏟️ {team.homeGround}</span>
            </div>
            <div className="tdp-stat">
              <span className="tdp-stat-label">IPL Titles</span>
              <span className="tdp-stat-val">🏆 {team.titles > 0 ? team.titles : "None yet"}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
