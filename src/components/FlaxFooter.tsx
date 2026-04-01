export default function FlaxFooter() {
  return (
    <footer style={{
      background: "rgba(0,0,0,0.4)",
      borderTop: "1px solid rgba(255,255,255,0.08)",
      padding: "48px 24px",
      fontFamily: "'Inter', sans-serif",
    }}>
      <div style={{ maxWidth: 560, margin: "0 auto", textAlign: "center" }}>

        {/* Eyebrow */}
        <p style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 10,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: "rgba(255,255,255,0.45)",
          marginBottom: 16,
        }}>
          Powered by
        </p>

        {/* Logo */}
        <a
          href="https://joinflax.com"
          target="_blank"
          rel="noopener noreferrer"
          style={{ display: "inline-block", marginBottom: 20 }}
        >
          <img src="/logo.svg" alt="Flax" style={{ height: 28, width: "auto" }} />
        </a>

        {/* Pitch */}
        <p style={{
          fontSize: 14,
          color: "rgba(255,255,255,0.6)",
          lineHeight: 1.9,
          maxWidth: 400,
          margin: "0 auto 24px",
        }}>
          Your meeting ends.{" "}
          <span style={{ color: "#fff", fontWeight: 500 }}>Flaxie takes over.</span>
          <br />
          Flaxie is your AI personal assistant that reads your meeting notes and
          handles the follow-up: emails sent, tasks created, decisions logged.
          You did not have to ask.
        </p>

        {/* Works with */}
        <p style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 10,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: "rgba(255,255,255,0.35)",
          marginBottom: 24,
        }}>
          Works with Gmail · Slack · Notion · Jira · HubSpot · Google Calendar
        </p>

        {/* CTAs */}
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", marginBottom: 32 }}>
          <a
            href="https://app.joinflax.com/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-block",
              padding: "10px 22px",
              background: "#5A53E1",
              color: "#fff",
              fontSize: 13,
              fontWeight: 600,
              borderRadius: 10,
              textDecoration: "none",
              letterSpacing: "-0.01em",
            }}
          >
            Get Early Access, it&apos;s free
          </a>
          <a
            href="https://joinflax.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-block",
              padding: "10px 22px",
              background: "transparent",
              color: "rgba(255,255,255,0.65)",
              fontSize: 13,
              border: "1px solid rgba(255,255,255,0.2)",
              borderRadius: 10,
              textDecoration: "none",
            }}
          >
            Learn more
          </a>
        </div>

        {/* Fine print */}
        <p style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 10,
          color: "rgba(255,255,255,0.35)",
          letterSpacing: "0.06em",
        }}>
          Free plan available · No credit card needed · Supported by Antler
        </p>

      </div>
    </footer>
  );
}
