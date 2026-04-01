import Link from "next/link";
import FlaxNav from "@/components/FlaxNav";
import FlaxFooter from "@/components/FlaxFooter";

export default function Home() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Merriweather:wght@900&family=Inter:wght@400;500&family=IBM+Plex+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #0a0a0f; }
        .dot-grid {
          background-image: radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px);
          background-size: 28px 28px;
        }
        .tool-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 16px;
          padding: 28px 32px;
          text-decoration: none;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          transition: border-color 0.2s, background 0.2s;
        }
        .tool-card:hover {
          background: rgba(90,83,225,0.07);
          border-color: rgba(90,83,225,0.4);
        }
        .tool-card:hover .arrow { color: #5A53E1; }
      `}</style>

      <FlaxNav />

      <main
        className="dot-grid"
        style={{
          minHeight: "calc(100vh - 56px)",
          marginTop: 56,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "48px 24px",
          position: "relative",
          fontFamily: "'Inter', sans-serif",
        }}
      >
        {/* Glow */}
        <div style={{
          position: "absolute",
          top: "30%",
          left: "50%",
          transform: "translateX(-50%)",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(90,83,225,0.1) 0%, transparent 65%)",
          pointerEvents: "none",
        }} />

        <div style={{ position: "relative", zIndex: 1, width: "100%", maxWidth: 520 }}>

          {/* Header */}
          <div style={{ marginBottom: 48 }}>
            <p style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: 11,
              fontWeight: 500,
              color: "#7B75F0",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              marginBottom: 16,
            }}>
              Flax Tools
            </p>
            <h1 style={{
              fontFamily: "'Merriweather', serif",
              fontWeight: 900,
              fontSize: "clamp(2rem, 5vw, 3rem)",
              lineHeight: 1.1,
              color: "#ffffff",
              letterSpacing: "-0.02em",
              marginBottom: 14,
            }}>
              Small tools.<br />Big clarity.
            </h1>
            <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 15, lineHeight: 1.7 }}>
              Free tools built for the way Flax teams actually work.
            </p>
          </div>

          {/* Tools list */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <Link href="/meeting-viz" className="tool-card">
              <div>
                <div style={{ fontSize: 15, fontWeight: 500, color: "#fff", marginBottom: 4 }}>
                  Meeting Visualizer
                </div>
                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.55)" }}>
                  Paste your notes, get a visual dashboard
                </div>
              </div>
              <span className="arrow" style={{ color: "rgba(255,255,255,0.2)", fontSize: 20, transition: "color 0.2s", flexShrink: 0 }}>→</span>
            </Link>
          </div>

        </div>
      </main>

      <FlaxFooter />
    </>
  );
}
