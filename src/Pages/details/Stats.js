import "./Stats.css";

export default function Stats({ team, squad = [] }) {
  // Mock top scorers/assisters based on squad (in real app, would come from match data)
  const topPlayers = [
    { name: "Top Scorer", position: "Forward", goals: 12, assists: 3, icon: "⚽" },
    { name: "Top Assister", position: "Midfielder", goals: 4, assists: 8, icon: "🎯" },
  ];

  return (
    <div className="stats-container">
      {/* Top Players Section */}
      <div className="top-players-section">
        <h3>Top Players</h3>
        <div className="top-players-grid">
          {topPlayers.map((player, idx) => (
            <div className="top-player-card" key={idx}>
              <div className="player-rank">{idx + 1}</div>
              <div className="player-icon">{player.icon}</div>
              <div className="player-info">
                <div className="player-name">{player.name}</div>
                <div className="player-pos">{player.position}</div>
              </div>
              <div className="player-stats">
                <div className="stat">
                  <span className="stat-icon">⚽</span>
                  <span className="stat-value">{player.goals}</span>
                </div>
                <div className="stat">
                  <span className="stat-icon">🎯</span>
                  <span className="stat-value">{player.assists}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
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
        <h3>About {team.name}</h3>
        <div className="team-about">
          <div className="about-item">
            <label>Official Website</label>
            <value>{team.website ? <a href={team.website} target="_blank" rel="noreferrer">Visit</a> : "—"}</value>
          </div>
          <div className="about-item">
            <label>Email</label>
            <value>{team.email || "—"}</value>
          </div>
          <div className="about-item">
            <label>Phone</label>
            <value>{team.phone || "—"}</value>
          </div>
        </div>
      </div>
    </div>
  );
}
