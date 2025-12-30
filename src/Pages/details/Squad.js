import "./Squad.css"
export default function Squad({ squad }) {
  return (
    <div className="squad">
      <h3 className="sectionTitle">Squad</h3>

      <div className="squadGrid">
        {squad.map((player) => (
          <div className="playerCard" key={player.id}>
            <p className="playerName">{player.name}</p>
            <p className="playerMeta">{player.position || "—"}</p>
            <p className="playerMeta">{player.nationality || ""}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
