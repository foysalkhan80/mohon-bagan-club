
"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../../lib/supabase";
import { useRouter } from "next/navigation";

export default function AdminDashboard() {
  const router = useRouter();
  const [sports, setSports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    checkAdmin();
  }, []);

  async function checkAdmin() {
    const { data } = await supabase.auth.getSession();

    if (!data.session) {
      router.replace("/admin");
      return;
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", data.session.user.id)
      .single();

    if (profile?.role !== "admin") {
      await supabase.auth.signOut();
      router.replace("/admin");
      return;
    }

    await loadSports();
  }

  async function loadSports() {
    const { data, error } = await supabase
      .from("sport_modules")
      .select("*")
      .order("id");

    if (error) {
      setMessage(error.message);
    } else {
      setSports(data || []);
    }

    setLoading(false);
  }

  async function toggleSport(sport) {
    setMessage("");

    const { error } = await supabase
      .from("sport_modules")
      .update({ is_enabled: !sport.is_enabled })
      .eq("id", sport.id);

    if (error) {
      setMessage(error.message);
      return;
    }

    setMessage(sport.sport_name + " updated successfully");
    await loadSports();
  }

  async function logout() {
    await supabase.auth.signOut();
    router.replace("/admin");
  }

  if (loading) {
    return (
      <main style={pageStyle}>
        <h2>Loading Admin Dashboard...</h2>
      </main>
    );
  }

  return (
    <main style={pageStyle}>
      <header style={headerStyle}>
        <div>
          <h1 style={{ color: "#e2c16d", margin: 0 }}>
            MOHON BAGAN CLUB
          </h1>
          <p>Admin Control Panel</p>
        </div>

        <button onClick={logout} style={logoutStyle}>
          Logout
        </button>
      </header>

      <section style={sectionStyle}>
        <h2 style={{ color: "#e2c16d" }}>
          Sports Management
        </h2>

        <p>খেলার বিভাগ চালু অথবা বন্ধ করুন।</p>

        {sports.map((sport) => (
          <div key={sport.id} style={cardStyle}>
            <div>
              <h3>{sport.sport_name}</h3>
              <span style={{
                color: sport.is_enabled ? "#55df91" : "#ff7777"
              }}>
                {sport.is_enabled ? "ACTIVE" : "OFF"}
              </span>
            </div>

            <button
              onClick={() => toggleSport(sport)}
              style={{
                ...toggleStyle,
                background: sport.is_enabled ? "#b83c50" : "#26945c"
              }}
            >
              {sport.is_enabled ? "TURN OFF" : "TURN ON"}
            </button>
          </div>
        ))}

        {message && (
          <p style={{ color: "#e2c16d" }}>{message}</p>
        )}
      </section>

      <footer style={{ color: "#999", textAlign: "center" }}>
        MOHON BAGAN CLUB © 2026
      </footer>
    </main>
  );
}

const pageStyle = {
  minHeight: "100vh",
  background: "#090611",
  color: "white",
  padding: "25px",
  fontFamily: "Arial, sans-serif"
};

const headerStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  flexWrap: "wrap",
  gap: 15,
  borderBottom: "1px solid #49305f",
  paddingBottom: 20
};

const sectionStyle = {
  maxWidth: 850,
  margin: "40px auto"
};

const cardStyle = {
  background: "#171025",
  border: "1px solid #49305f",
  borderRadius: 12,
  padding: 20,
  margin: "15px 0",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: 15,
  flexWrap: "wrap"
};

const toggleStyle = {
  color: "white",
  border: 0,
  borderRadius: 8,
  padding: "12px 18px",
  cursor: "pointer",
  fontWeight: "bold"
};

const logoutStyle = {
  background: "#49305f",
  color: "white",
  border: 0,
  padding: "12px 20px",
  borderRadius: 8,
  cursor: "pointer"
};

