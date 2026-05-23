export default function Terminal() {
  return (
    <div className="glass term" style={{ minWidth: 0 }}>
      <div className="term-bar">
        <span className="dot" />
        <span className="dot" />
        <span className="dot live" />
        <span className="path">~/oussama — zsh</span>
      </div>

      <div className="term-line">
        <span className="p">$ whoami</span>
        <span className="v">oussama_bechichi</span>
      </div>

      <div className="term-line">
        <span className="p">$ cat ./now.txt</span>
        <span className="v">&gt; en recherche active (CDI / freelance)</span>
        <span className="v">&gt; Resaas — SaaS de réservation pour pros de la beauté</span>
        <span className="v">&gt; ce portfolio (oui, récursivement)</span>
      </div>

      <div className="term-line">
        <span className="p">$ location</span>
        <span className="v">🏙 Lyon, FR</span>
      </div>

      <div className="term-line">
        <span className="p">$ status</span>
        <span className="v">
          ready_to_ship
          <span className="term-cursor" />
        </span>
      </div>
    </div>
  );
}
