
const sports = [
  {
    icon: "🏸",
    name: "BADMINTON",
    description: "Singles, Doubles, Players & Rankings",
    link: "#badminton"
  },
  {
    icon: "⚽",
    name: "FOOTBALL",
    description: "Teams, Fixtures, Scores & Results",
    link: "#football"
  },
  {
    icon: "🏏",
    name: "CRICKET",
    description: "Teams, Matches, Scores & Statistics",
    link: "#cricket"
  }
];

export default function Home() {
  return (
    <main>
      <header className="navbar">
        <div className="logo">🏆 MOHON BAGAN</div>

        <nav className="nav-links">
          <a href="#">Home</a>
          <a href="#sports">Sports</a>
          <a href="#about">About</a>
          <a href="#notice">Notice</a>
          <a href="/admin">Admin</a>
        </nav>
      </header>

      <section className="hero">
        <p>WELCOME TO OUR OFFICIAL CLUB WEBSITE</p>

        <h1>MOHON BAGAN CLUB</h1>

        <p>
          UNITED BY SPORTS
          <br />
          POWERED BY TEAMWORK
        </p>

        <a href="#sports">
          <button style={{
            background: "#d8b45a",
            color: "#090611",
            padding: "14px 30px",
            border: "none",
            borderRadius: "8px",
            fontWeight: "bold",
            marginTop: "20px"
          }}>
            EXPLORE OUR CLUB
          </button>
        </a>
      </section>

      <section className="section" id="sports">
        <h2>OUR SPORTS</h2>
        <p>Choose Your Favourite Game</p>

        <div className="sports-grid">
          {sports.map((sport) => (
            <a href={sport.link} key={sport.name}>
              <div className="sport-card">
                <div style={{ fontSize: "55px" }}>
                  {sport.icon}
                </div>
                <h3>{sport.name}</h3>
                <p>{sport.description}</p>
                <p style={{ color: "#d8b45a" }}>
                  EXPLORE →
                </p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="section" id="about">
        <h2>ABOUT OUR CLUB</h2>
        <p>
          MOHON BAGAN CLUB is a sports community
          built on unity, friendship and teamwork.
          We bring players together through
          Badminton, Football and Cricket.
        </p>
      </section>

      <section className="section" id="notice">
        <h2>NOTICE BOARD</h2>
        <p>Club announcements and match updates will appear here.</p>
      </section>

      <footer className="footer">
        <h3 style={{ color: "#d8b45a" }}>
          MOHON BAGAN CLUB
        </h3>
        <p>UNITED BY SPORTS • POWERED BY TEAMWORK</p>
        <p>© 2026 MOHON BAGAN CLUB. All Rights Reserved.</p>
      </footer>
    </main>
  );
}
