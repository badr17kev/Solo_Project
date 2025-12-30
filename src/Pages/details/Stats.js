import "./Stats.css";

export default function Stats({ team }) {
  return (
    <div className="stats-container">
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
            <div className="stat-value">—</div>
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
