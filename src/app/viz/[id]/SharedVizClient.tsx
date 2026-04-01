"use client";

import { useRef, useEffect, useState } from "react";
import { Copy, Check, ChevronLeft } from "lucide-react";

interface Props {
  html: string;
  createdAt: string;
  shareId: string;
}

export default function SharedVizClient({ html, createdAt }: Props) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (iframeRef.current) {
      iframeRef.current.srcdoc = html;
    }
  }, [html]);

  const handleCopyLink = async () => {
    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const date = createdAt
    ? new Date(createdAt).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : null;

  return (
    <div style={{ minHeight: "100vh", background: "hsl(0,0%,10%)", color: "#fff", display: "flex", flexDirection: "column", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@400;500;600&family=Merriweather:wght@900&display=swap');`}</style>
      <header style={{ borderBottom: "1px solid rgba(255,255,255,0.06)", padding: "14px 24px", flexShrink: 0 }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <a href="/meeting-viz" style={{ color: "rgba(255,255,255,0.3)", display: "flex", alignItems: "center", textDecoration: "none" }}>
              <ChevronLeft size={18} />
            </a>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <img src="/logo.svg" alt="Flax" style={{ width: 26, height: 26, borderRadius: 7 }} />
              <span style={{ fontFamily: "'Merriweather', serif", fontWeight: 900, fontSize: "1.05rem" }}>Flax</span>
            </div>
            {date && (
              <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.62rem", letterSpacing: "0.08em", color: "rgba(255,255,255,0.2)", textTransform: "uppercase" }}>
                {date}
              </span>
            )}
          </div>
          <button
            onClick={handleCopyLink}
            style={{ display: "flex", alignItems: "center", gap: 6, background: copied ? "rgba(74,222,128,0.1)" : "rgba(255,255,255,0.05)", border: `1px solid ${copied ? "rgba(74,222,128,0.3)" : "rgba(255,255,255,0.1)"}`, color: copied ? "#4ade80" : "rgba(255,255,255,0.55)", borderRadius: 9999, padding: "6px 14px", fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.68rem", letterSpacing: "0.08em", textTransform: "uppercase", cursor: "pointer", transition: "all 0.15s" }}
          >
            {copied ? <Check size={12} /> : <Copy size={12} />}
            {copied ? "Copied!" : "Copy link"}
          </button>
        </div>
      </header>
      <main style={{ flex: 1 }}>
        <iframe
          ref={iframeRef}
          style={{ width: "100%", border: "none", minHeight: "calc(100vh - 57px)", display: "block" }}
          sandbox="allow-scripts allow-same-origin"
          title="Shared Meeting Visualization"
        />
      </main>
    </div>
  );
}
