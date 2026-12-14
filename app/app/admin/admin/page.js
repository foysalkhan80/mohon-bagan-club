
"use client";

import { useState } from "react";
import { supabase } from "../../lib/supabase";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const { data, error: loginError } =
      await supabase.auth.signInWithPassword({
        email,
        password,
      });

    if (loginError) {
      setError(loginError.message);
      setLoading(false);
      return;
    }

    const { data: profile, error: profileError } =
      await supabase
        .from("profiles")
        .select("role")
        .eq("id", data.user.id)
        .single();

    if (profileError || profile?.role !== "admin") {
      await supabase.auth.signOut();
      setError("আপনার Admin অনুমতি নেই।");
      setLoading(false);
      return;
    }

    router.push("/admin/dashboard");
  }

  return (
    <main style={{
      minHeight: "100vh",
      background: "#090611",
      display: "grid",
      placeItems: "center",
      padding: 20,
      color: "white"
    }}>
      <form onSubmit={handleLogin} style={{
        width: "100%",
        maxWidth: 420,
        padding: 35,
        background: "#171025",
        border: "1px solid #49305f",
        borderRadius: 18
      }}>
        <h1 style={{color:"#e2c16d",textAlign:"center"}}>
          MOHON BAGAN CLUB
        </h1>
        <h2 style={{textAlign:"center"}}>Admin Login</h2>

        <label>Email Address</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={inputStyle}
        />

        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={inputStyle}
        />

        {error && (
          <p style={{color:"#ff7777"}}>{error}</p>
        )}

        <button disabled={loading} style={buttonStyle}>
          {loading ? "Please wait..." : "LOGIN"}
        </button>
      </form>
    </main>
  );
}

const inputStyle = {
  width: "100%",
  padding: 13,
  margin: "10px 0 20px",
  borderRadius: 8,
  border: "1px solid #49305f",
  background: "#090611",
  color: "white"
};

const buttonStyle = {
  width: "100%",
  padding: 14,
  background: "#d8b45a",
  color: "#090611",
  fontWeight: "bold",
  border: 0,
  borderRadius: 8,
  cursor: "pointer"
};
