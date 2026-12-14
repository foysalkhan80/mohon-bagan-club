
"use client";

import { useState } from "react";

export default function AdminPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  return (
    <main style={{
      minHeight: "100vh",
      background: "#090611",
      color: "white",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: 20
    }}>
      <div style={{
        background: "#171025",
        border: "1px solid #49305f",
        borderRadius: 18,
        padding: 35,
        width: "100%",
        maxWidth: 400
      }}>
        <h1 style={{ color: "#d8b45a", textAlign: "center" }}>
          🏆 MOHON BAGAN CLUB
        </h1>

        <h2 style={{ textAlign: "center" }}>
          Admin Login
        </h2>

        <form onSubmit={(e) => {
          e.preventDefault();
          alert("Login system is not connected yet.");
        }}>
          <label>Username</label>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter username"
            required
            style={inputStyle}
          />

          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            required
            style={inputStyle}
          />

          <button style={buttonStyle}>
            LOGIN
          </button>
        </form>

        <p style={{ textAlign: "center", color: "#aaa" }}>
          MOHON BAGAN CLUB
        </p>
      </div>
    </main>
  );
}

const inputStyle = {
  display: "block",
  width: "100%",
  padding: 13,
  margin: "10px 0 20px",
  background: "#090611",
  color: "white",
  border: "1px solid #49305f",
  borderRadius: 8
};

const buttonStyle = {
  width: "100%",
  padding: 14,
  background: "#d8b45a",
  color: "#090611",
  border: 0,
  borderRadius: 8,
  fontWeight: "bold",
  cursor: "pointer"
};
