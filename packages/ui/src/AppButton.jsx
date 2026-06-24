import React from "react";

export function AppButton({ children, onClick, variant = "primary", type = "button" }) {
  const palette = {
    primary: { background: "#0f766e", color: "#ffffff" },
    secondary: { background: "#334155", color: "#ffffff" }
  };

  return (
    <button
      type={type}
      onClick={onClick}
      style={{
        ...palette[variant],
        border: "none",
        borderRadius: "8px",
        padding: "10px 16px",
        cursor: "pointer",
        fontWeight: 600
      }}
    >
      {children}
    </button>
  );
}
