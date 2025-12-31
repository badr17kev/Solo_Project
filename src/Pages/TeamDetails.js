import { useEffect, useState } from "react";
import { useParams } from "react-router-dom"
import "./TeamDetails.css"
import Squad from "./details/Squad";
import Fixtures from "./details/fixtures";
import Stats from "./details/Stats";
import { API_KEY } from "../config/api";

export default function TeamDetails(){

    const [details,setDetails]=useState({});
    const [coach,setCoach]=useState({});
    const[squad,setSquad]=useState([]);
    const [activeTab, setActiveTab] = useState("overview");

    const {id} =useParams();

    useEffect(()=>{
        fetch(`/v4/teams/${id}`,{
            headers:{
                "X-Auth-Token": API_KEY
            }
            })
            .then(res=>res.json())
            .then(data=>{
                setDetails(data)
                setSquad(data.squad)
                setCoach(data.coach)
            })
            
        
    },[id])
    
    return (
        <div className="team-details-container">
            <div className="container">
                    <div className="top">
                        <div className="card">
                            {details.crest && <img src={details.crest} alt={details.name}/>}
                            <h3>{details.shortName || "Team"}</h3>
                        </div>
                        <div className="overView">
                            <h2>{details.name || "Team Details"}</h2>
                            <div className="team-info-grid">
                                <div className="info-item">
                                    <span className="label">Founded</span>
                                    <span className="value">{details.founded || "—"}</span>
                                </div>
                                <div className="info-item">
                                    <span className="label">Stadium</span>
                                    <span className="value">{details.venue || "—"}</span>
                                </div>
                                <div className="info-item">
                                    <span className="label">Manager</span>
                                    <span className="value">{coach.name || "—"}</span>
                                </div>
                                <div className="info-item">
                                    <span className="label">Website</span>
                                    <span className="value">{details.website ? <a href={details.website} target="_blank" rel="noreferrer">Visit</a> : "—"}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="content">
                        <nav className="tabs">
                            <ul className="tabs__list">
                                <li><button className={`tabs__btn ${(activeTab==="overview") ? "tabs__btn--active" : ""}`}
                                    onClick={()=>setActiveTab("overview")}
                                >Overview</button></li>

                                <li><button className={`tabs__btn ${(activeTab==="squad") ? "tabs__btn--active" : ""}`}
                                    onClick={()=>setActiveTab("squad")}
                                >Squad</button></li>

                                <li><button className={`tabs__btn ${(activeTab==="fixtures") ? "tabs__btn--active" : ""}`}
                                    onClick={()=>setActiveTab("fixtures")}
                                >Fixtures</button></li>
                                
                                <li><button className={`tabs__btn ${(activeTab==="stats") ? "tabs__btn--active" : ""}`}
                                    onClick={()=>setActiveTab("stats")}
                                >Stats</button></li>
                            </ul>
                        </nav>
                        <div className="showUP">
                            {activeTab === "overview" && (
                                <div className="overview-content">
                                    <div className="overview-section">
                                        <h3>Team Information</h3>
                                        <div className="info-list">
                                            <div className="info-row">
                                                <span className="info-label">Founded:</span>
                                                <span className="info-value">{details.founded || "—"}</span>
                                            </div>
                                            <div className="info-row">
                                                <span className="info-label">Stadium:</span>
                                                <span className="info-value">{details.venue || "—"}</span>
                                            </div>
                                            <div className="info-row">
                                                <span className="info-label">Manager:</span>
                                                <span className="info-value">{coach.name || "—"}</span>
                                            </div>
                                            <div className="info-row">
                                                <span className="info-label">Address:</span>
                                                <span className="info-value">{details.address || "—"}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                            
                            {activeTab === "squad" && <Squad squad={squad}/>}
                            {activeTab === "fixtures" && <Fixtures id={id}/>}
                            {activeTab === "stats" && <Stats team={details} squad={squad}/>}
                        </div>
                    </div>
            </div>
        </div>
    )
}