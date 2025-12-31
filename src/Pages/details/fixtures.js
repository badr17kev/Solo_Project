import { useEffect, useState } from "react";
import "./Fixtures.css";

export default function Fixtures({id}){
    const [matches,setMatches]=useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(()=>{
        setLoading(true);
        fetch(`/v4/teams/${id}/matches?status=SCHEDULED`,{
            headers:{
                "X-Auth-Token":"77b7ceba98ba4b5f88fe99e7356ed6cd"
            }
            })
            .then(res=>res.json())
            .then(data=>{
                setMatches(data?.matches || []);
            })
            .catch(err => {
                console.error("Error loading fixtures:", err);
                setMatches([]);
            })
            .finally(() => setLoading(false))
    },[id])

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
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        if (date.toDateString() === today.toDateString()) {
            return 'Today';
        } else if (date.toDateString() === tomorrow.toDateString()) {
            return 'Tomorrow';
        } else {
            return date.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric'
            });
        }
    };

    const getCompetitionBadge = (competition) => {
        const badges = {
            'PL': '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
            'LA_LIGA': '🇪🇸',
            'BL1': '🇩🇪',
            'SA': '🇮🇹',
            'FL1': '🇫🇷',
            'CL': '🏆',
            'EC': '🏆'
        };
        return badges[competition?.code] || '⚽';
    };

    const groupedMatches = {};
    matches.forEach(match => {
        const compCode = match.competition?.code || 'OTHER';
        if (!groupedMatches[compCode]) {
            groupedMatches[compCode] = { competition: match.competition, matches: [] };
        }
        groupedMatches[compCode].matches.push(match);
    });

    return(
        <div className="fixtures-container">
            <h3>Upcoming Fixtures</h3>
            {loading ? (
                <div className="loading-text">Loading fixtures...</div>
            ) : matches.length > 0 ? (
                <div className="fixtures-sections">
                    {Object.entries(groupedMatches).map(([compCode, data]) => (
                        <div key={compCode} className="competition-section">
                            <div className="competition-header">
                                <span className="competition-badge">{getCompetitionBadge(data.competition)}</span>
                                <h4 className="competition-name">{data.competition?.name || 'Other'}</h4>
                            </div>
                            <div className="fixtures-list">
                                {data.matches.map((match)=>(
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
                    ))}
                </div>
            ) : (
                <div className="no-data">No upcoming fixtures</div>
            )}
        </div>
    )
}
