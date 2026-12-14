
export default function Home() {
  return (
    <main style={{
      minHeight: "100vh",
      background: "#090611",
      color: "white",
      textAlign: "center",
      padding: "60px 20px",
      fontFamily: "Arial"
    }}>
      <h1 style={{
        color: "#D8B45A",
        fontSize: "38px"
      }}>
        MOHON BAGAN CLUB
      </h1>

      <p style={{ color: "#C4A5FF" }}>
        Welcome to Our Sports Club
      </p>

      <h2>Our Sports</h2>

      <p>🏸 Badminton</p>
      <p>⚽ Football</p>
      <p>🏏 Cricket</p>

      <p style={{ marginTop: "50px", color: "#aaa" }}>
        Together We Play, Together We Win
      </p>
    </main>
  );
}
