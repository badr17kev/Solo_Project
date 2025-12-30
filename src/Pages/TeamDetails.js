import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom"
import "./TeamDetails.css"
import Squad from "./details/Squad";
import Fixtures from "./details/fixtures";

export default function TeamDetails(){

    const [details,setDetails]=useState({});
    const [coach,setCoach]=useState({});
    const[squad,setSquad]=useState([]);
    const [activeTab, setActiveTab] = useState("overview");

    const {id} =useParams();

    useEffect(()=>{
        fetch(`/v4/teams/${id}`,{
            headers:{
                "X-Auth-Token":"77b7ceba98ba4b5f88fe99e7356ed6cd"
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
        <div>
            
            
            <div className="container">
                        
                    <div className="top">
                        <div className="card">
                            <img src={details.crest}  alt={details.name}/>
                            
                            <h3>{details.shortName}</h3>
                            
                        </div>
                        <div className="overView">
                            <h2>{details.name}</h2>
                            <h4>Founded in {details.founded}</h4>
                            <h4>venue {details.venue}</h4>
                            <h4>Coach {coach.name}</h4>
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
                                    
                                    {
                                        activeTab === "squad" && <Squad  squad={squad}/>

                                    }
                                    {
                                        activeTab === "fixtures" && <Fixtures id={id}/>

                                    }
                                </div>


                                
                         </div>
                
            </div>
        </div>
    )
}