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
      const pos = player.position || '';
      if (pos.includes('Goalkeeper')) {
        groups['Goalkeeper'].push(player);
      } else if (pos.includes('Defender') || pos === 'Left-Back' || pos === 'Right-Back') {
        groups['Defender'].push(player);
      } else if (pos.includes('Midfielder')) {
        groups['Midfielder'].push(player);
      } else if (pos.includes('Forward') || pos.includes('Attacker')) {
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
