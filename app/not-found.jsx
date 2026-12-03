"use client";

import React from "react";

export default function NotFound() {
  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#FEF8EF", color: "#0f172a", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "24px", fontFamily: "sans-serif" }}>
      <h1 style={{ fontSize: "6rem", fontWeight: "bold", color: "#FF6B00", margin: "0 0 8px 0", lineHeight: 1 }}>404</h1>
      <h2 style={{ fontSize: "1.5rem", fontWeight: "600", color: "#0f172a", margin: "0 0 16px 0" }}>Page Not Found</h2>
      <p style={{ color: "#64748b", fontSize: "0.875rem", maxWidth: "384px", margin: "0 0 32px 0", lineHeight: "1.5" }}>
        The page you are looking for does not exist or has been moved.
      </p>
      <a href="/" style={{ padding: "12px 24px", background: "linear-gradient(to right, #ff6b00, #f59e0b)", color: "white", borderRadius: "12px", fontWeight: "bold", fontSize: "0.875rem", textDecoration: "none", boxShadow: "0 10px 15px -3px rgba(255, 107, 0, 0.3)" }}>
        Go Back Home
      </a>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 20px", justifyContent: "center", marginTop: "28px", fontSize: "0.875rem", fontWeight: "bold" }}>
        <a href="/chat" style={{ color: "#FF6B00", textDecoration: "none" }}>Chat with Gita →</a>
        <a href="/kundli" style={{ color: "#FF6B00", textDecoration: "none" }}>Free Kundli →</a>
        <a href="/help" style={{ color: "#FF6B00", textDecoration: "none" }}>Help →</a>
      </div>
    </div>
  );
}
