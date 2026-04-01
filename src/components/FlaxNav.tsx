"use client";

export default function FlaxNav() {
  return (
    <nav style={{
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 100,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 24px",
      height: 56,
      background: "rgba(10,10,15,0.85)",
      backdropFilter: "blur(12px)",
      borderBottom: "1px solid rgba(255,255,255,0.06)",
    }}>
      {/* Logo → joinflax.com */}
      <a
        href="https://joinflax.com"
        target="_blank"
        rel="noopener noreferrer"
        style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none" }}
      >
        <img src="/logo.svg" alt="Flax" style={{ height: 22, width: "auto" }} />
        <span style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 11,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: "rgba(255,255,255,0.3)",
        }}>
          Tools
        </span>
      </a>

      {/* CTA */}
      <a
        href="https://app.joinflax.com/"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: 12,
          fontWeight: 500,
          color: "#5A53E1",
          textDecoration: "none",
          padding: "6px 14px",
          border: "1px solid rgba(90,83,225,0.35)",
          borderRadius: 8,
          transition: "background 0.15s, border-color 0.15s",
        }}
        onMouseEnter={e => {
          (e.currentTarget as HTMLAnchorElement).style.background = "rgba(90,83,225,0.12)";
          (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(90,83,225,0.6)";
        }}
        onMouseLeave={e => {
          (e.currentTarget as HTMLAnchorElement).style.background = "transparent";
          (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(90,83,225,0.35)";
        }}
      >
        Get Early Access
      </a>
    </nav>
  );
}
