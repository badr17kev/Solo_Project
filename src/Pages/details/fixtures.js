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

    return(
        <div className="fixtures-container">
            <h3>Upcoming Fixtures</h3>
            {loading ? (
                <div className="loading-text">Loading fixtures...</div>
            ) : matches.length > 0 ? (
                <div className="fixtures-list">
                    {matches.map((match)=>(
                        <div className="fixture-row" key={match.id}>
                            <div className="fixture-date">
                                {formatDate(match.utcDate)}
                            </div>
                            <div className="fixture-teams">
                                <div className="team home">
                                    <span className="team-name">{match.homeTeam?.name}</span>
                                    {match.homeTeam?.crest && (
                                        <img src={match.homeTeam.crest} alt={match.homeTeam.name} />
                                    )}
                                </div>
                                <div className="vs">VS</div>
                                <div className="team away">
                                    {match.awayTeam?.crest && (
                                        <img src={match.awayTeam.crest} alt={match.awayTeam.name} />
                                    )}
                                    <span className="team-name">{match.awayTeam?.name}</span>
                                </div>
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
