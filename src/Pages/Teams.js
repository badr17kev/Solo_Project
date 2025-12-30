import { useEffect, useState } from "react"
import "./TeamsPl.css"
import { Link } from "react-router-dom";

export default function Teams(){

    const [teams,setTeams]=useState([]);
    useEffect(()=>{

        fetch("/v4/competitions/PL/teams",{
                headers:{
                    "X-Auth-Token":"77b7ceba98ba4b5f88fe99e7356ed6cd"
                }
        })
            .then(res=>res.json())
            .then(data=>setTeams(data.teams));
            //.catch();
    },[])

    return(
        <div className="Container">
                <h1>Here is the teams</h1>
                <Link to="/" className="anchor">
                    <button className="link">Home</button>
                </Link>
                <div className="teams">

                {
                    teams.map(team=>(
                        <Link key={team.id} to={`/teams/${team.id}`}>
                                <div className="card">
                            
                                    <img src={team.crest}  alt={team.name}/>
                                    
                                    <h2 >
                                        {team.name}
                                    </h2>
                                    
                                </div>
                        </Link>
                        
                        
                    ))
                }
            </div>
        </div>
        
    )
}