import React from "react";
import { pointsTable } from "../data/iplData";

export default function PointsTable() {
  return (
    <div className="points-page">
      <div className="page-header">
        <h1>Points Table</h1>
        <p className="subtitle">IPL 2024 · Top 4 qualify for playoffs</p>
      </div>

      <div className="table-container">
        <table className="ipl-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Team</th>
              <th>P</th>
              <th>W</th>
              <th>L</th>
              <th>NRR</th>
              <th>Pts</th>
            </tr>
          </thead>
          <tbody>
            {pointsTable.map((row, i) => (
              <tr key={row.team} className={i < 4 ? "table-row-playoff" : ""}>
                <td className="tbl-rank">{i + 1}</td>
                <td className="tbl-team">{row.team}</td>
                <td>{row.played}</td>
                <td className="tbl-w">{row.won}</td>
                <td className="tbl-l">{row.lost}</td>
                <td className={parseFloat(row.nrr) >= 0 ? "tbl-nrr-p" : "tbl-nrr-n"}>{row.nrr}</td>
                <td className="tbl-pts">{row.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="tbl-legend">
          <span className="tbl-legend-dot">▌</span>
          Playoff qualification zone
        </div>
      </div>
    </div>
  );
}
