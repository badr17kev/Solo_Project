import { useState, useEffect } from "react";
import "./Stats.css";
import { API_KEY } from "../../config/api";

export default function Stats({ team, squad = [] }) {
  const [topScorers, setTopScorers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!team.id) return;
    
    setLoading(true);
    fetch(`/v4/teams/${team.id}/matches`, {
      headers: { "X-Auth-Token": API_KEY }
    })
      .then(res => res.json())
      .then(data => {
        // Extract player stats from matches
        const playerStats = {};
        if (data.matches) {
          data.matches.forEach(match => {
            // Try to get player stats from match events
            if (match.goals) {
              match.goals.forEach(goal => {
                const playerName = goal.scorer?.name || "Unknown";
                if (!playerStats[playerName]) {
                  playerStats[playerName] = { goals: 0, assists: 0 };
                }
                playerStats[playerName].goals++;
              });
            }
          });
        }
        
        // Convert to array and sort
        const sorted = Object.entries(playerStats)
          .map(([name, stats]) => ({ name, ...stats }))
          .sort((a, b) => b.goals - a.goals)
          .slice(0, 2);

        // Use defaults if no data
        setTopScorers(sorted.length > 0 ? sorted : [
          { name: "Top Scorer", goals: 0, assists: 0, icon: "⚽" },
          { name: "Top Assister", goals: 0, assists: 0, icon: "🎯" }
        ]);
      })
      .catch(err => {
        console.error("Error loading top scorers:", err);
        setTopScorers([
          { name: "Top Scorer", goals: 0, assists: 0, icon: "⚽" },
          { name: "Top Assister", goals: 0, assists: 0, icon: "🎯" }
        ]);
      })
      .finally(() => setLoading(false));
  }, [team.id]);

  return (
    <div className="stats-container">
      {/* Top Players Section */}
      <div className="top-players-section">
        <h3>Top Players</h3>
        {loading ? (
          <div className="loading-text">Loading player stats...</div>
        ) : topScorers.length > 0 ? (
          <div className="top-players-grid">
            {topScorers.map((player, idx) => (
              <div className="top-player-card" key={idx}>
                <div className="player-rank">{idx + 1}</div>
                <div className="player-icon">⚽</div>
                <div className="player-info">
                  <div className="player-name">{player.name}</div>
                  <div className="player-pos">Forward</div>
                </div>
                <div className="player-stats">
                  <div className="stat">
                    <span className="stat-icon">⚽</span>
                    <span className="stat-value">{player.goals || 0}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-data">No player stats available</div>
        )}
      </div>

      <div className="stats-section">
        <h3>Team Stats</h3>
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-label">Trophies</div>
            <div className="stat-value">—</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">League Titles</div>
            <div className="stat-value">—</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Cups Won</div>
            <div className="stat-value">—</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Players</div>
            <div className="stat-value">{squad.length || "—"}</div>
          </div>
        </div>
      </div>

      <div className="info-section">
        <h3>About {team?.name || "Team"}</h3>
        <div className="team-about">
          <div className="about-item">
            <label>Official Website</label>
            <value>{team?.website ? <a href={team.website} target="_blank" rel="noreferrer">Visit</a> : "—"}</value>
          </div>
          <div className="about-item">
            <label>Email</label>
            <value>{team?.email || "—"}</value>
          </div>
          <div className="about-item">
            <label>Phone</label>
            <value>{team?.phone || "—"}</value>
          </div>
        </div>
      </div>
    </div>
  );
}
