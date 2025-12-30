import { useEffect, useState } from "react";

export default function Fixtures({id}){
    const [matches,setMatches]=useState([]);
    
    

    

    useEffect(()=>{
        fetch(`/v4/teams/${id}/matches?status=SCHEDULED`,{
            headers:{
                "X-Auth-Token":"77b7ceba98ba4b5f88fe99e7356ed6cd"
            }
            })
            .then(res=>res.json())
            .then(data=>setMatches(data.matches))
            
        
    },[id])
    return(
        <div><h1>Next Game</h1>
            <div>
                
            </div>
            <h1>Fixtures:</h1>
            <div>
                {
                    matches.map((match)=>(

                        <div className="matchRow" key={match.id}>
                        {match.homeTeam.name} vs {match.awayTeam.name}
                        </div>

                    ))
                    
                }
            </div>
        </div>
    )
}