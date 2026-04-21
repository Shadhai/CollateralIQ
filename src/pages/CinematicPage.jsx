import React, { useEffect } from "react";
import CinematicSequence from "../components/CinematicSequence";

export default function CinematicPage({ navigate }) {
  // Escape key exits back to home
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") navigate("home");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [navigate]);

  return (
    <div style={{ width: "100vw", height: "100vh", background: "black", position: "relative" }}>
      {/* Close / Skip button */}
      <button
        onClick={() => navigate("home")}
        style={{
          position: "absolute",
          top: "24px",
          right: "28px",
          zIndex: 999,
          display: "flex",
          alignItems: "center",
          gap: "6px",
          background: "rgba(255,255,255,0.08)",
          border: "1px solid rgba(255,255,255,0.15)",
          borderRadius: "999px",
          color: "rgba(255,255,255,0.6)",
          fontSize: "11px",
          fontFamily: "Inter, sans-serif",
          fontWeight: 700,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          padding: "8px 16px",
          cursor: "pointer",
          backdropFilter: "blur(10px)",
          transition: "background 0.2s, color 0.2s",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "rgba(255,255,255,0.18)";
          e.currentTarget.style.color = "#fff";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "rgba(255,255,255,0.08)";
          e.currentTarget.style.color = "rgba(255,255,255,0.6)";
        }}
        aria-label="Skip cinematic"
      >
        <span className="material-symbols-outlined" style={{ fontSize: "15px" }}>close</span>
        Skip
      </button>

      {/* ESC hint */}
      <div style={{
        position: "absolute",
        bottom: "24px",
        left: "50%",
        transform: "translateX(-50%)",
        color: "rgba(255,255,255,0.2)",
        fontSize: "10px",
        fontFamily: "Inter, sans-serif",
        letterSpacing: "0.15em",
        textTransform: "uppercase",
        zIndex: 999,
      }}>
        Press ESC to exit
      </div>

      {/* The sequence — calls navigate('home') when done */}
      <CinematicSequence onComplete={() => navigate("home")} />
    </div>
  );
}