import React from "react";
import { pointsTable, recentMatches, topBatsmen } from "../data/iplData";

export default function Dashboard() {
  return (
    <div className="dashboard">
      <div className="page-header">
        <h1>IPL 2024 — Season Overview</h1>
        <p>Indian Premier League · Season 17 · 74 matches</p>
      </div>

      <div className="dash-grid">
        {/* Playoff Zone */}
        <div className="dash-card">
          <div className="dash-card-title"><span>🏆</span> Playoff Contenders</div>
          <div className="playoff-rows">
            {pointsTable.slice(0, 4).map((r, i) => (
              <div className="playoff-row" key={r.team}>
                <span className="pr-rank">#{i + 1}</span>
                <span className="pr-team">{r.team}</span>
                <span className="pr-pts">{r.points} pts</span>
                <span className={`pr-nrr ${parseFloat(r.nrr) >= 0 ? "nrr-up" : "nrr-dn"}`}>
                  {r.nrr}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Matches */}
        <div className="dash-card">
          <div className="dash-card-title"><span>📅</span> Recent Results</div>
          <div className="match-rows">
            {recentMatches.slice(0, 3).map((m) => (
              <div className="match-row" key={m.id}>
                <div className="match-row-top">
                  <div className="match-team-score">
                    <span className={`mts-name ${m.winner === m.team1 ? "winner" : "loser"}`}>{m.team1}</span>
                    <span className="mts-score">{m.score1}</span>
                  </div>
                  <span className="match-divider">vs</span>
                  <div className="match-team-score">
                    <span className={`mts-name ${m.winner === m.team2 ? "winner" : "loser"}`}>{m.team2}</span>
                    <span className="mts-score">{m.score2}</span>
                  </div>
                </div>
                <div className="match-row-bot">{m.venue} · {m.date}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Orange Cap */}
        <div className="dash-card">
          <div className="dash-card-title"><span>🟠</span> Orange Cap Race</div>
          <div className="cap-rows">
            {topBatsmen.slice(0, 4).map((p, i) => (
              <div className="cap-row" key={p.name}>
                <span className="cap-rank">#{i + 1}</span>
                <div className="cap-info">
                  <div className="cap-name">{p.name}</div>
                  <div className="cap-team-tag">{p.team}</div>
                </div>
                <div>
                  <div className="cap-runs">{p.runs}</div>
                  <div className="cap-runs-label">runs</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Fun Facts */}
        <div className="dash-card fact-card">
          <div className="dash-card-title"><span>⚡</span> IPL Facts</div>
          <div className="fact-list">
            {[
              "MI & CSK both hold 5 IPL titles — the most in history",
              "Virat Kohli has scored 8,000+ runs in IPL — an all-time record",
              "RCB has never won the IPL in 17 seasons of trying",
              "The highest team total is 287/2 — scored by RCB in 2013",
              "IPL is valued at over $10 billion — one of the richest leagues on earth",
            ].map((f, i) => (
              <div className="fact-item" key={i}>
                <span className="fact-dot">›</span>
                <span>{f}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
