import React, { useState } from "react";
import { teams, pointsTable } from "../data/iplData";

function predict(t1, t2) {
  const r1 = pointsTable.find((r) => r.team === t1.shortName);
  const r2 = pointsTable.find((r) => r.team === t2.shortName);
  if (!r1 || !r2) return null;

  const s1 = r1.points * 2 + parseFloat(r1.nrr) * 10 + r1.won;
  const s2 = r2.points * 2 + parseFloat(r2.nrr) * 10 + r2.won;
  const total = s1 + s2;
  const pct1 = Math.round((s1 / total) * 100);
  const pct2 = 100 - pct1;

  return { winner: pct1 >= pct2 ? t1 : t2, loser: pct1 >= pct2 ? t2 : t1, pct1, pct2 };
}

const closingLines = [
  "The oracle has spoken.",
  "Based on current form and NRR.",
  "History favours this outcome.",
  "A nail-biter, but the numbers don't lie.",
];

export default function Predictor() {
  const [t1, setT1] = useState("");
  const [t2, setT2] = useState("");
  const [result, setResult] = useState(null);

  const team1 = teams.find((t) => t.shortName === t1);
  const team2 = teams.find((t) => t.shortName === t2);

  const handlePredict = () => {
    if (!team1 || !team2) return;
    setResult(predict(team1, team2));
  };

  const reset = () => { setT1(""); setT2(""); setResult(null); };

  const winnerPct = result
    ? result.winner.shortName === t1 ? result.pct1 : result.pct2
    : 0;
  const loserPct = 100 - winnerPct;

  return (
    <div className="predictor-page">
      <div className="page-header">
        <h1>Match Predictor</h1>
        <p className="subtitle">Pick two teams · Let the data decide</p>
      </div>

      <div className="predictor-box">
        <div className="predictor-row">
          <div className="pred-select-wrap">
            <label>Team 1</label>
            <select
              className="pred-select"
              value={t1}
              onChange={(e) => { setT1(e.target.value); setResult(null); }}
            >
              <option value="">Select team…</option>
              {teams.map((t) => (
                <option key={t.shortName} value={t.shortName}>{t.name}</option>
              ))}
            </select>
          </div>

          <div className="pred-vs">VS</div>

          <div className="pred-select-wrap">
            <label>Team 2</label>
            <select
              className="pred-select"
              value={t2}
              onChange={(e) => { setT2(e.target.value); setResult(null); }}
            >
              <option value="">Select team…</option>
              {teams.filter((t) => t.shortName !== t1).map((t) => (
                <option key={t.shortName} value={t.shortName}>{t.name}</option>
              ))}
            </select>
          </div>
        </div>

        <button
          className="predict-btn"
          onClick={handlePredict}
          disabled={!t1 || !t2}
        >
          🔮 Predict Winner
        </button>
      </div>

      {result && (
        <div className="pred-result">
          <div className="pred-result-label">Predicted Winner</div>
          <div className="pred-result-winner">
            {result.winner.emoji} {result.winner.name}
          </div>
          <div className="pred-result-margin">
            {closingLines[Math.floor(Math.random() * closingLines.length)]}
          </div>

          <div className="pred-bars">
            <div className="pred-bar-row">
              <span className="pred-bar-name">{result.winner.shortName}</span>
              <div className="pred-bar-track">
                <div
                  className="pred-bar-fill"
                  style={{ width: `${winnerPct}%`, background: result.winner.color }}
                />
              </div>
              <span className="pred-bar-pct">{winnerPct}%</span>
            </div>
            <div className="pred-bar-row">
              <span className="pred-bar-name">{result.loser.shortName}</span>
              <div className="pred-bar-track">
                <div
                  className="pred-bar-fill"
                  style={{ width: `${loserPct}%`, background: result.loser.color, opacity: 0.6 }}
                />
              </div>
              <span className="pred-bar-pct">{loserPct}%</span>
            </div>
          </div>

          <button className="pred-try-again" onClick={reset}>Try another matchup</button>
        </div>
      )}
    </div>
  );
}
