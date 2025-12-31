import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

export default function Home() {
  const [teams, setTeams] = useState([]);
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedLeague, setSelectedLeague] = useState("PL");
  const API_KEY = "77b7ceba98ba4b5f88fe99e7356ed6cd";

  const leagues = [
    { code: "PL", name: "Premier League", country: "England", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿" },
    { code: "LA_LIGA", name: "La Liga", country: "Spain", flag: "🇪🇸" },
    { code: "BL1", name: "Bundesliga", country: "Germany", flag: "🇩🇪" },
    { code: "SA", name: "Serie A", country: "Italy", flag: "🇮🇹" },
    { code: "FL1", name: "Ligue 1", country: "France", flag: "🇫🇷" }
  ];

  useEffect(() => {
    setLoading(true);
    Promise.all([
      fetch(`/v4/competitions/${selectedLeague}/teams`, {
        headers: { "X-Auth-Token": API_KEY }
      }).then(res => res.json()),
      
      fetch(`/v4/competitions/${selectedLeague}/matches?status=SCHEDULED`, {
        headers: { "X-Auth-Token": API_KEY }
      }).then(res => res.json())
    ])
      .then(([teamsData, matchesData]) => {
        setTeams(teamsData.teams || []);
        const nextMatches = matchesData.matches ? matchesData.matches.slice(0, 10) : [];
        setMatches(nextMatches);
      })
      .catch(error => console.error("Error fetching data:", error))
      .finally(() => setLoading(false));
  }, [selectedLeague]);

  const currentLeague = leagues.find(l => l.code === selectedLeague);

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

  const getTimeOnly = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  };

  const getDateLabel = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else {
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
      });
    }
  };

  return (
    <div className="home-container">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <h1 className="logo">⚽ Football Leagues</h1>
          <p className="subtitle">Europe's Top 5 Leagues</p>
          
          {/* League Selector */}
          <div className="league-selector">
            {leagues.map(league => (
              <button
                key={league.code}
                className={`league-btn ${selectedLeague === league.code ? 'active' : ''}`}
                onClick={() => setSelectedLeague(league.code)}
              >
                <span className="league-flag">{league.flag}</span>
                <span className="league-name">{league.name}</span>
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        {/* Next Matchday Section */}
        <section className="section">
          <h2 className="section-title">{currentLeague?.flag} {currentLeague?.name} - Upcoming Matches</h2>

          {loading ? (
            <div className="loading">Loading matches...</div>
          ) : matches.length > 0 ? (
            <div className="matches-list">
              {matches.map((match, idx) => (
                <div key={idx} className="match-item">
                  <div className="match-teams">
                    <div className="team-info home">
                      <img src={match.homeTeam?.crest} alt={match.homeTeam?.name} className="team-logo-small" />
                      <span className="team-name-short">{match.homeTeam?.tinyName || match.homeTeam?.shortName}</span>
                    </div>
                    <div className="match-center">
                      <div className="match-time">{getTimeOnly(match.utcDate)}</div>
                      <div className="match-date">{getDateLabel(match.utcDate)}</div>
                    </div>
                    <div className="team-info away">
                      <span className="team-name-short">{match.awayTeam?.tinyName || match.awayTeam?.shortName}</span>
                      <img src={match.awayTeam?.crest} alt={match.awayTeam?.name} className="team-logo-small" />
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
          <h2 className="section-title">{currentLeague?.flag} {currentLeague?.name} - All Teams</h2>

          {loading ? (
            <div className="loading">Loading teams...</div>
          ) : (
            <div className="teams-container">
              {teams.map((team) => (
                <Link key={team.id} to={`/teams/${team.id}`} className="team-link">
                  <div className="team-item">
                    <img src={team.crest} alt={team.name} className="team-logo" />
                    <div className="team-details">
                      <h3>{team.shortName}</h3>
                      <p>{team.name}</p>
                    </div>
                    <span className="team-arrow">›</span>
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
