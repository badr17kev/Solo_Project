import { useEffect, useState } from "react";
import "./Fixtures.css";
import { getTimeOnly, getDateLabel } from "../../utils/date";
import { API_KEY } from "../../config/api";

export default function Fixtures({ id }) {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`/v4/teams/${id}/matches?status=SCHEDULED`, {
      headers: { "X-Auth-Token": API_KEY }
    })
      .then(res => res.json())
      .then(data => {
        setMatches(data?.matches || []);
      })
      .catch(err => {
        console.error("Error loading fixtures:", err);
        setMatches([]);
      })
      .finally(() => setLoading(false));
  }, [id]);

  // Group matches by competition code using a plain for-loop so it's easy to follow
  const groupedMatches = {};
  for (let i = 0; i < matches.length; i++) {
    const match = matches[i];
    const compCode = match.competition?.code || 'OTHER';
    if (!groupedMatches[compCode]) {
      groupedMatches[compCode] = { competition: match.competition, matches: [] };
    }
    groupedMatches[compCode].matches.push(match);
  }


    return(
        <div className="fixtures-container">
            <h3>Upcoming Fixtures</h3>
            {loading ? (
                <div className="loading-text">Loading fixtures...</div>
            ) : matches.length > 0 ? (
                <div className="fixtures-sections">
                    {/** Use a simple for-loop to render grouped matches for beginners */}
                    {(() => {
                      const sections = [];
                      for (const compCode in groupedMatches) {
                        const data = groupedMatches[compCode];
                        sections.push(
                          <div key={compCode} className="competition-section">
                            <div className="competition-header">
                              {data.competition?.emblem ? (
                                <img src={data.competition.emblem} alt={data.competition.name} className="competition-emblem" />
                              ) : (
                                <span className="competition-badge">⚽</span>
                              )}
                              <h4 className="competition-name">{data.competition?.name || 'Other'}</h4>
                            </div>
                            <div className="fixtures-list">
                              {data.matches.map((match) => (
                                <div className="fixture-row" key={match.id}>
                                  <div className="team home">
                                    {match.homeTeam?.crest && (
                                      <img src={match.homeTeam.crest} alt={match.homeTeam.name} />
                                    )}
                                    <span className="team-name">{match.homeTeam?.shortName}</span>
                                  </div>
                                  <div className="fixture-center">
                                    <div className="fixture-time">{getTimeOnly(match.utcDate)}</div>
                                    <div className="fixture-date">{getDateLabel(match.utcDate)}</div>
                                  </div>
                                  <div className="team away">
                                    <span className="team-name">{match.awayTeam?.shortName}</span>
                                    {match.awayTeam?.crest && (
                                      <img src={match.awayTeam.crest} alt={match.awayTeam.name} />
                                    )}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        );
                      }
                      return sections;
                    })()}
                </div>
            ) : (
                <div className="no-data">No upcoming fixtures</div>
            )}
        </div>
    )
}
