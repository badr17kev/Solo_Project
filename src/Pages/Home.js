import { Link } from "react-router-dom";
import "./Home.css"


export default function Home(){
    return(
        <div className="container">
            <video autoPlay loop  playsInline className="backgroundvid">
                <source src="./edit.mp4"    type="video/mp4"/>
            </video>
            <div className="content">
                    <h1>The Premier League</h1>  

                    <Link to="teams" className="anchor">
                        <button className="link">
                            See the teams
                        </button>
                    </Link>
                    
            </div>
                
        </div>
        
        
    )
}