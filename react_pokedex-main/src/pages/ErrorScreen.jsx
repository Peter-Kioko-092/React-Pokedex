import React from "react";
import { Link } from "react-router-dom";

const ErrorScreen = () => (
  <div style={{
    height: "100vh", display: "flex", flexDirection: "column",
    alignItems: "center", justifyContent: "center", gap: "1.5rem",
    fontFamily: "'Rajdhani', sans-serif", color: "var(--text-secondary)",
    letterSpacing: "0.1em", textTransform: "uppercase"
  }}>
    <span style={{ fontSize: "3rem" }}>⚠</span>
    <p style={{ fontSize: "1.1rem" }}>Pokémon not found</p>
    <Link to="/" className="btn">← Back to Pokédex</Link>
  </div>
);

export default ErrorScreen;