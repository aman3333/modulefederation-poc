import React from "react";

export function InfoCard({ title, children }) {
  return (
    <section
      style={{
        border: "1px solid #cbd5e1",
        borderRadius: "12px",
        padding: "16px",
        background: "#ffffff"
      }}
    >
      <h3 style={{ marginTop: 0, color: "#0f172a" }}>{title}</h3>
      <div style={{ color: "#334155" }}>{children}</div>
    </section>
  );
}
