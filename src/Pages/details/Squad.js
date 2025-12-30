import { useState } from "react";
import "./Squad.css"

export default function Squad({ squad }) {
  const [selectedPosition, setSelectedPosition] = useState("all");

  // Get unique positions
  const positions = ["all", ...new Set(squad.map(p => p.position).filter(p => p))];

  // Filter squad by position
  const filteredSquad = selectedPosition === "all" 
    ? squad 
    : squad.filter(player => player.position === selectedPosition);

  return (
    <div className="squad">
      <div className="squad-header">
        <h3 className="sectionTitle">Squad</h3>
        <div className="filter-group">
          <label htmlFor="position-filter">Filter by Position:</label>
          <select 
            id="position-filter"
            className="position-filter"
            value={selectedPosition}
            onChange={(e) => setSelectedPosition(e.target.value)}
          >
            {positions.map(pos => (
              <option key={pos} value={pos}>
                {pos === "all" ? "All Positions" : pos}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="squadGrid">
        {filteredSquad.map((player) => (
          <div className="playerCard" key={player.id}>
            <p className="playerName">{player.name}</p>
            <p className="playerMeta">{player.position || "—"}</p>
            <p className="playerMeta">{player.nationality || ""}</p>
          </div>
        ))}
      </div>
      {filteredSquad.length === 0 && (
        <div className="no-players">No players found for this position</div>
      )}
    </div>
  );
}
