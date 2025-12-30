import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

export default function Home() {
  const [teams, setTeams] = useState([]);
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const API_KEY = "77b7ceba98ba4b5f88fe99e7356ed6cd";

  useEffect(() => {
    setLoading(true);
    // Fetch teams
    Promise.all([
      fetch("/v4/competitions/PL/teams", {
        headers: { "X-Auth-Token": API_KEY }
      }).then(res => res.json()),
      
      fetch("/v4/competitions/PL/matches?status=SCHEDULED", {
        headers: { "X-Auth-Token": API_KEY }
      }).then(res => res.json())
    ])
      .then(([teamsData, matchesData]) => {
        setTeams(teamsData.teams || []);
        
        // Get next matchday matches
        const nextMatches = matchesData.matches
          ? matchesData.matches.slice(0, 10)
          : [];
        setMatches(nextMatches);
      })
      .catch(error => console.error("Error fetching data:", error))
      .finally(() => setLoading(false));
  }, []);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="home-container">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <h1 className="logo">⚽ Premier League</h1>
          <p className="subtitle">Live standings and fixtures</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        {/* Next Matchday Section */}
        <section className="section">
          <div className="section-header">
            <h2>Next Matchday</h2>
          </div>

          {loading ? (
            <div className="loading">Loading matches...</div>
          ) : matches.length > 0 ? (
            <div className="matches-grid">
              {matches.map((match, idx) => (
                <div key={idx} className="match-card">
                  <div className="match-date">
                    {formatDate(match.utcDate)}
                  </div>
                  <div className="match-content">
                    <div className="team home-team">
                      <img 
                        src={match.homeTeam?.crest} 
                        alt={match.homeTeam?.name}
                        className="team-logo"
                      />
                      <span className="team-name">{match.homeTeam?.tinyName || match.homeTeam?.shortName}</span>
                    </div>
                    <div className="vs">VS</div>
                    <div className="team away-team">
                      <span className="team-name">{match.awayTeam?.tinyName || match.awayTeam?.shortName}</span>
                      <img 
                        src={match.awayTeam?.crest} 
                        alt={match.awayTeam?.name}
                        className="team-logo"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-data">No upcoming matches</div>
          )}
        </section>

        {/* Teams Section */}
        <section className="section">
          <div className="section-header">
            <h2>All Teams</h2>
          </div>

          {loading ? (
            <div className="loading">Loading teams...</div>
          ) : (
            <div className="teams-grid">
              {teams.map((team) => (
                <Link key={team.id} to={`/teams/${team.id}`} className="team-card-link">
                  <div className="team-card">
                    <div className="team-badge">
                      <img src={team.crest} alt={team.name} />
                    </div>
                    <h3 className="team-card-name">{team.shortName}</h3>
                    <p className="team-card-full">{team.name}</p>
                    <div className="card-arrow">→</div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
