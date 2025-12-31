import "./Squad.css"

export default function Squad({ squad }) {
  // Group players by position
  const groupPlayersByPosition = (players) => {
    const groups = {
      'Goalkeeper': [],
      'Defender': [],
      'Midfielder': [],
      'Attacker': []
    };

    players.forEach(player => {
      const pos = (player.position || '').toLowerCase();
      
      // Goalkeeper
      if (pos.includes('goalkeeper')) {
        groups['Goalkeeper'].push(player);
      }
      // Defender - includes CB, RB, LB, RWB, LWB, Centre-Back, Left-Back, Right-Back, Wing-Back, etc.
      else if (
        pos.includes('defender') || 
        pos.includes('back') || 
        pos.includes('centre-back') ||
        pos.includes('center-back') ||
        pos === 'rb' || pos === 'lb' || pos === 'cb' || 
        pos === 'rwb' || pos === 'lwb' || pos === 'rcb' || pos === 'lcb'
      ) {
        groups['Defender'].push(player);
      }
      // Midfielder - includes CM, CAM, CDM, RM, LM, Centre-Midfield, etc.
      else if (
        pos.includes('midfielder') || 
        pos.includes('midfield') ||
        pos === 'cm' || pos === 'cam' || pos === 'cdm' || 
        pos === 'rm' || pos === 'lm' || pos === 'ram' || pos === 'lam'
      ) {
        groups['Midfielder'].push(player);
      }
      // Attacker - includes ST, CF, FW, RW, LW, Wing, Forward, Centre-Forward, etc.
      else if (
        pos.includes('forward') || 
        pos.includes('attacker') ||
        pos.includes('wing') ||
        pos === 'st' || pos === 'cf' || pos === 'fw' || 
        pos === 'rw' || pos === 'lw' || pos === 'rwa' || pos === 'lwa'
      ) {
        groups['Attacker'].push(player);
      }
    });

    return groups;
  };

  const positionGroups = groupPlayersByPosition(squad);

  return (
    <div className="squad">
      {Object.entries(positionGroups).map(([position, players]) => (
        players.length > 0 && (
          <div key={position} className="position-group">
            <h3 className="position-title">{position}s</h3>
            <div className="squadGrid">
              {players.map((player) => (
                <div className="playerCard" key={player.id}>
                  <p className="playerName">{player.name}</p>
                  <p className="playerMeta">{player.position || "—"}</p>
                  <p className="playerMeta">{player.nationality || ""}</p>
                </div>
              ))}
            </div>
          </div>
        )
      ))}
    </div>
  );
}
