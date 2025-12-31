import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import "./Home.css";
import { setSelectedLeague } from "../store/leagueSlice";
import { loadCompetition } from "../store/competitionsSlice";
import { fetchTeamsAndMatches } from "../store/teamsSlice";
import { formatDate, getTimeOnly, getDateLabel } from "../utils/date";

export default function Home() {
  const dispatch = useDispatch();
  const selectedLeague = useSelector((state) => state.league.selectedLeague);
  const competitions = useSelector((state) => state.competitions.entities);
  const teams = useSelector((state) => state.teams.byLeague[selectedLeague] || []);
  const matches = useSelector((state) => state.teams.matchesByLeague[selectedLeague] || []);
  const teamsStatus = useSelector((state) => state.teams.status);
  const compsLoading = useSelector((state) => state.competitions.loading);
  const loading = teamsStatus === 'loading' || compsLoading === true;

  const leagues = [
    { code: "PL", name: "Premier League", country: "England" },
    { code: "LA_LIGA", name: "La Liga", country: "Spain" },
    { code: "BL1", name: "Bundesliga", country: "Germany" },
    { code: "SA", name: "Serie A", country: "Italy" },
    { code: "FL1", name: "Ligue 1", country: "France" }
  ];

  // Fetch competition data once on mount (simple and clear)
  useEffect(() => {
    leagues.forEach((league) => dispatch(loadCompetition(league.code)));
  }, [dispatch]);

  useEffect(() => {
    if (selectedLeague) {
      dispatch(fetchTeamsAndMatches(selectedLeague));
      // If we don't have competition data yet, load it
      if (!competitions[selectedLeague]) {
        dispatch(loadCompetition(selectedLeague));
      }
    }
  }, [dispatch, selectedLeague, competitions]);

  const currentLeague = leagues.find(l => l.code === selectedLeague);
  const currentCompetition = competitions[selectedLeague];

  // Simple date helpers are imported from `src/utils/date.js` (formatDate, getTimeOnly, getDateLabel)


  return (
    <div className="home-container">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <h1 className="logo">⚽ Football Leagues</h1>
          <p className="subtitle">Europe's Top 5 Leagues</p>
          
          {/* League Selector */}
          <div className="league-selector">
            {leagues.map(league => {
              const comp = competitions[league.code];
              return (
                <button
                  key={league.code}
                  className={`league-btn ${selectedLeague === league.code ? 'active' : ''}`}
                  onClick={() => dispatch(setSelectedLeague(league.code))}
                  title={league.name}
                >
                  {comp?.emblem ? (
                    <img src={comp.emblem} alt={league.name} className="league-logo" />
                  ) : (
                    <span className="league-name">{league.name}</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        {/* Next Matchday Section */}
        <section className="section">
          <div className="section-header">
            {currentCompetition?.emblem && (
              <img src={currentCompetition.emblem} alt={currentLeague?.name} className="section-logo" />
            )}
            <h2 className="section-title">{currentLeague?.name} - Upcoming Matches</h2>
          </div>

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
          <div className="section-header">
            {currentCompetition?.emblem && (
              <img src={currentCompetition.emblem} alt={currentLeague?.name} className="section-logo" />
            )}
            <h2 className="section-title">{currentLeague?.name} - All Teams</h2>
          </div>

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
