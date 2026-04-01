"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { Upload, FileText, X, Loader2, RefreshCw, Copy, Check, Share2, Send } from "lucide-react";
import FlaxNav from "@/components/FlaxNav";
import FlaxFooter from "@/components/FlaxFooter";

type Stage = "upload" | "loading" | "result" | "error";

const EXAMPLE_NOTES = `Sprint Planning Meeting - March 28, 2026
Attendees: Sarah (PM), Alex (Lead Dev), Priya (Frontend), Marcus (Backend), Jess (Design)

Sprint Goal: Launch the new onboarding flow by April 10.

Tasks assigned:
- Alex: Refactor auth service, estimate 3 days. Blocked by security team approval.
- Priya: Build onboarding wizard UI, 4 days. Dependency on Jess's designs.
- Marcus: Create user profile API endpoints, 2 days. No blockers.
- Jess: Finalize onboarding screens in Figma, 1 day. Needs copy from Sarah.
- Sarah: Write onboarding copy and coordinate with legal, 2 days.

Blockers discussed:
- Security team review is delayed by 1 week — Alex flagged this as a critical risk.
- Legal needs to sign off on privacy language in onboarding copy.

Decisions:
- We will soft-launch to 10% of users first, then ramp up.
- Feature flags will be used to control rollout.
- Jess will do a design review with the team on April 2nd.

Action items:
- Sarah to ping legal today for onboarding copy approval.
- Alex to schedule security review for April 3.
- Marcus to share API docs in Notion by April 1.
- Full team sync on April 5 to check progress.`;

const LOADING_STEPS = [
  { ms: 0,    text: "Reading your notes...",                     detail: "scanning for attendees, topics, structure" },
  { ms: 1800, text: "Identifying meeting type...",               detail: "is this a standup? strategy call? brainstorm?" },
  { ms: 3800, text: "Extracting action items...",                detail: "finding who owns what and by when" },
  { ms: 5600, text: "Spotting key decisions...",                 detail: "logging what was actually resolved" },
  { ms: 7200, text: "Choosing the best visualization...",        detail: "picking the layout that tells this story" },
  { ms: 9000, text: "Designing your dashboard...",               detail: "grids, cards, colors — the whole thing" },
  { ms: 11500, text: "Writing the roast...",                     detail: "finding what's actually funny about this 🔥" },
  { ms: 13500, text: "Almost there...",                          detail: "final polish on the layout" },
];

function LoadingScreen() {
  const [currentStep, setCurrentStep] = useState(0);
  const [done, setDone] = useState<boolean[]>(new Array(LOADING_STEPS.length).fill(false));

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    LOADING_STEPS.forEach((step, i) => {
      timers.push(setTimeout(() => {
        setCurrentStep(i);
        setDone(prev => { const n = [...prev]; if (i > 0) n[i - 1] = true; return n; });
      }, step.ms));
    });
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <main className="dot-grid" style={{ position: "relative", overflow: "hidden", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "80vh", padding: 24 }}>
      <div className="glow-drift" style={{ position: "absolute", top: "10%", left: "50%", transform: "translateX(-50%)", width: 700, height: 700, borderRadius: "50%", background: "radial-gradient(circle, rgba(90,83,225,0.12) 0%, transparent 65%)", pointerEvents: "none" }} />
      <div style={{ position: "relative", zIndex: 1, width: "100%", maxWidth: 480 }}>

        {/* Title */}
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <div style={{ width: 48, height: 48, borderRadius: "50%", background: "rgba(90,83,225,0.15)", border: "1px solid rgba(90,83,225,0.35)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
            <Loader2 size={22} style={{ color: "#5A53E1", animation: "spin 1s linear infinite" }} />
          </div>
          <h2 style={{ fontFamily: "'Merriweather', serif", fontWeight: 900, fontSize: "clamp(1.6rem, 3.5vw, 2.2rem)", lineHeight: 1.1, color: "#fff", letterSpacing: "-0.02em" }}>
            Building your dashboard.
          </h2>
        </div>

        {/* Steps */}
        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {LOADING_STEPS.map((step, i) => {
            const isActive = i === currentStep;
            const isDoneItem = done[i];
            const isFuture = i > currentStep;
            return (
              <div
                key={step.text}
                style={{
                  display: "flex", alignItems: "flex-start", gap: 14, padding: "12px 16px",
                  borderRadius: 10, marginBottom: 2,
                  background: isActive ? "rgba(90,83,225,0.1)" : "transparent",
                  border: isActive ? "1px solid rgba(90,83,225,0.25)" : "1px solid transparent",
                  transition: "all 0.3s ease",
                  opacity: isFuture ? 0.25 : 1,
                }}
              >
                {/* Icon */}
                <div style={{ width: 20, height: 20, borderRadius: "50%", flexShrink: 0, marginTop: 1, display: "flex", alignItems: "center", justifyContent: "center",
                  background: isDoneItem ? "rgba(74,222,128,0.15)" : isActive ? "rgba(90,83,225,0.3)" : "rgba(255,255,255,0.05)",
                  border: `1px solid ${isDoneItem ? "rgba(74,222,128,0.4)" : isActive ? "rgba(90,83,225,0.6)" : "rgba(255,255,255,0.1)"}`,
                }}>
                  {isDoneItem ? (
                    <Check size={10} style={{ color: "#4ade80" }} />
                  ) : isActive ? (
                    <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#5A53E1", animation: "pulse 1s infinite" }} />
                  ) : (
                    <div style={{ width: 4, height: 4, borderRadius: "50%", background: "rgba(255,255,255,0.2)" }} />
                  )}
                </div>
                {/* Text */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", fontWeight: isActive ? 500 : 400,
                    color: isDoneItem ? "rgba(255,255,255,0.5)" : isActive ? "#fff" : "rgba(255,255,255,0.3)" }}>
                    {step.text}
                  </p>
                  {isActive && (
                    <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.68rem", color: "rgba(255,255,255,0.35)", marginTop: 2, letterSpacing: "0.02em" }}>
                      {step.detail}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}

export default function MeetingVizPage() {
  const [stage, setStage] = useState<Stage>("upload");
  const [notes, setNotes] = useState("");
  const [generatedHtml, setGeneratedHtml] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [shareId, setShareId] = useState<string | null>(null);
  const [showShareModal, setShowShareModal] = useState(false);
  const [shareEmail, setShareEmail] = useState(() => {
    if (typeof window !== "undefined") return localStorage.getItem("flax_share_email") || "";
    return "";
  });
  const [shareLoading, setShareLoading] = useState(false);
  const [shareError, setShareError] = useState("");
  const [shareUrl, setShareUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const handleFileRead = (file: File) => {
    if (!file.type.startsWith("text/") && !file.name.endsWith(".txt") && !file.name.endsWith(".md")) {
      setErrorMsg("Please upload a plain text or markdown file.");
      setStage("error");
      return;
    }
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (e) => setNotes(e.target?.result as string);
    reader.readAsText(file);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFileRead(file);
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFileRead(file);
  };

  const handleVisualize = async () => {
    if (!notes.trim()) return;
    setStage("loading");
    setErrorMsg("");
    setShareId(null);
    try {
      const res = await fetch("/api/visualize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notes }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to generate visualization");
      setGeneratedHtml(data.html);
      if (data.shareId) setShareId(data.shareId);
      setStage("result");
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong");
      setStage("error");
    }
  };

  const handleReset = () => {
    setStage("upload");
    setNotes("");
    setFileName(null);
    setGeneratedHtml("");
    setErrorMsg("");
    setShareId(null);
    setShowShareModal(false);
    setShareEmail("");
    setShareUrl(null);
    setShareError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleOpenShareModal = () => {
    setShareError("");
    setShareUrl(null);
    setShowShareModal(true);
  };

  const handleShareSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!shareId || !shareEmail.trim()) return;
    setShareLoading(true);
    setShareError("");
    try {
      const res = await fetch("/api/share", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ shareId, email: shareEmail.trim() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to generate share link");
      setShareUrl(data.shareUrl);
      // Persist email so they don't have to type it again
      localStorage.setItem("flax_share_email", shareEmail.trim());
    } catch (err: unknown) {
      setShareError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setShareLoading(false);
    }
  };

  const handleCopyShareLink = async () => {
    const url = shareUrl || (shareId ? `${window.location.origin}/viz/${shareId}` : null);
    if (!url) return;
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  useEffect(() => {
    if (stage === "result" && iframeRef.current && generatedHtml) {
      iframeRef.current.srcdoc = generatedHtml;
    }
  }, [stage, generatedHtml]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:ital,wght@0,400;0,500;0,600;1,400&family=Inter:wght@400;500;600&family=Merriweather:ital,wght@0,400;0,700;0,900;1,400;1,700&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: hsl(0,0%,10%); overflow-x: hidden; }

        .flax-label {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 0.65rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.35);
        }

        .flax-label-dark {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 0.65rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: hsl(0,0%,42%);
        }

        .btn-primary-flax {
          display: inline-flex; align-items: center; gap: 8px;
          background: #5A53E1;
          color: #fff;
          border: 1px solid #5A53E1;
          border-radius: 9999px;
          padding: 0.75rem 2rem;
          font-family: 'Inter', sans-serif;
          font-size: 0.9rem;
          font-weight: 500;
          cursor: pointer;
          text-decoration: none;
          transition: all 0.15s ease;
          box-shadow: 0 1px 4px rgba(90,83,225,0.25);
          white-space: nowrap;
        }
        .btn-primary-flax:hover {
          background: #4840c8;
          border-color: #4840c8;
          box-shadow: 0 3px 10px rgba(90,83,225,0.3);
          transform: translateY(-1px);
        }
        .btn-primary-flax:disabled { opacity: 0.35; cursor: not-allowed; transform: none; }

        .btn-ghost-flax {
          display: inline-flex; align-items: center; gap: 8px;
          background: transparent;
          color: rgba(255,255,255,0.5);
          border: 1px solid rgba(255,255,255,0.18);
          border-radius: 9999px;
          padding: 0.65rem 1.5rem;
          font-family: 'Inter', sans-serif;
          font-size: 0.875rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.15s ease;
        }
        .btn-ghost-flax:hover { border-color: rgba(255,255,255,0.4); color: rgba(255,255,255,0.85); }

        .btn-ghost-flax-sm {
          display: inline-flex; align-items: center; gap: 6px;
          background: transparent;
          color: rgba(255,255,255,0.4);
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 9999px;
          padding: 0.35rem 0.9rem;
          font-family: 'Inter', sans-serif;
          font-size: 0.75rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.15s ease;
        }
        .btn-ghost-flax-sm:hover { border-color: rgba(255,255,255,0.3); color: rgba(255,255,255,0.8); }

        .btn-primary-flax-sm {
          display: inline-flex; align-items: center; gap: 6px;
          background: #5A53E1;
          color: #fff;
          border: 1px solid #5A53E1;
          border-radius: 9999px;
          padding: 0.35rem 0.9rem;
          font-family: 'Inter', sans-serif;
          font-size: 0.75rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.15s ease;
        }
        .btn-primary-flax-sm:hover { background: #4840c8; border-color: #4840c8; }

        .dot-grid {
          background-image: radial-gradient(circle, rgba(255,255,255,0.055) 1px, transparent 1px);
          background-size: 28px 28px;
        }

        .drop-zone {
          border: 1.5px dashed rgba(255,255,255,0.1);
          border-radius: 12px;
          transition: all 0.2s;
          cursor: pointer;
        }
        .drop-zone:hover { border-color: rgba(90,83,225,0.5); background: rgba(90,83,225,0.04); }
        .drop-zone.dragging { border-color: #5A53E1; background: rgba(90,83,225,0.08); }
        .drop-zone.has-file { border-color: rgba(90,83,225,0.4); border-style: solid; background: rgba(90,83,225,0.05); cursor: default; }

        .flax-textarea {
          width: 100%;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 12px;
          padding: 18px 20px;
          color: rgba(255,255,255,0.7);
          font-family: 'IBM Plex Mono', monospace;
          font-size: 0.8rem;
          line-height: 1.75;
          resize: none;
          outline: none;
          transition: border-color 0.15s;
        }
        .flax-textarea:focus { border-color: rgba(90,83,225,0.4); }
        .flax-textarea::placeholder { color: rgba(255,255,255,0.15); }

        .nav-pill {
          background: rgba(255,255,255,0.04);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(255,255,255,0.14);
          border-radius: 9999px;
          height: 52px;
          display: flex;
          align-items: center;
          padding: 0 1.25rem;
          gap: 2rem;
          box-shadow: 0 0 0 1px rgba(255,255,255,0.06) inset;
          transition: background 0.3s ease, border-color 0.3s ease;
        }

        @keyframes glow-drift {
          0%,100% { opacity: 0.65; transform: scale(1) translate(0,0); }
          33%      { opacity: 0.85; transform: scale(1.06) translate(3%,-3%); }
          66%      { opacity: 0.72; transform: scale(0.97) translate(-2%,2%); }
        }
        .glow-drift { animation: glow-drift 12s ease-in-out infinite; }

        @keyframes ping { 75%,100% { transform: scale(1.8); opacity: 0; } }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.3; } }
        @keyframes fade-in-up {
          0%   { opacity: 0; transform: translateY(16px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .anim-fade-in-up { animation: fade-in-up 0.6s ease-out forwards; }
        .delay-1 { animation-delay: 80ms; }
        .delay-2 { animation-delay: 160ms; }
        .delay-3 { animation-delay: 240ms; }
        .delay-4 { animation-delay: 320ms; }

        .share-banner {
          background: rgba(90,83,225,0.08);
          border-bottom: 1px solid rgba(90,83,225,0.2);
          padding: 10px 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 0.72rem;
          letter-spacing: 0.02em;
        }

        .type-pill {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 0.65rem;
          letter-spacing: 0.06em;
          color: rgba(255,255,255,0.25);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 9999px;
          padding: 4px 12px;
          transition: all 0.15s;
        }
        .type-pill:hover { color: rgba(255,255,255,0.55); border-color: rgba(255,255,255,0.15); }
      `}</style>

      <div style={{ minHeight: "100vh", background: "hsl(0,0%,10%)", color: "#fff", fontFamily: "'Inter', system-ui, sans-serif" }}>

        {/* Floating navbar */}
        <div style={{ position: "sticky", top: 0, zIndex: 50, padding: "14px 20px", display: "flex", justifyContent: "center" }}>
          <nav className="nav-pill" style={{ maxWidth: 1060, width: "100%" }}>
            {/* Logo */}
            <a href="https://joinflax.com" target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none", flex: 1 }}>
              <img src="/logo.svg" alt="Flax" style={{ width: 26, height: 26, borderRadius: 7 }} />
              <span style={{ fontFamily: "'Merriweather', serif", fontWeight: 900, fontSize: "1.1rem", letterSpacing: "-0.02em", color: "#fff" }}>Flax</span>
            </a>

            {/* Center: tool name */}
            <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
              <span className="flax-label">Meeting Visualizer</span>
            </div>

            {/* Right: actions */}
            <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 8, justifyContent: "flex-end" }}>
              {stage === "result" ? (
                <>
                  <button className="btn-ghost-flax-sm" onClick={handleReset}>
                    <RefreshCw size={12} /> New
                  </button>
                  {shareId && (
                    <button className="btn-primary-flax-sm" onClick={handleOpenShareModal}>
                      <Share2 size={12} /> Share
                    </button>
                  )}
                </>
              ) : (
                <a href="https://joinflax.com" target="_blank" rel="noopener noreferrer" className="btn-ghost-flax-sm" style={{ textDecoration: "none" }}>
                  joinflax.com →
                </a>
              )}
            </div>
          </nav>
        </div>

        {/* Upload Stage */}
        {(stage === "upload" || stage === "error") && (
          <main className="dot-grid" style={{ position: "relative", overflow: "hidden" }}>
            {/* Glow orb */}
            <div className="glow-drift" style={{ position: "absolute", top: "-5%", left: "50%", transform: "translateX(-50%)", width: 900, height: 900, borderRadius: "50%", background: "radial-gradient(circle, rgba(90,83,225,0.18) 0%, rgba(90,83,225,0.05) 45%, transparent 68%)", pointerEvents: "none" }} />

            <div style={{ maxWidth: 640, margin: "0 auto", padding: "64px 24px 96px", position: "relative", zIndex: 1 }}>

              {/* Error banner */}
              {stage === "error" && (
                <div style={{ marginBottom: 32, display: "flex", alignItems: "center", gap: 12, background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.18)", color: "#fca5a5", padding: "12px 16px", borderRadius: 8, fontSize: 13, fontFamily: "'IBM Plex Mono', monospace" }}>
                  <X size={14} />
                  <span>{errorMsg}</span>
                  <button onClick={() => setStage("upload")} style={{ marginLeft: "auto", background: "none", border: "none", color: "#fca5a5", cursor: "pointer", fontSize: 11 }}>dismiss</button>
                </div>
              )}

              {/* Hero */}
              <div style={{ marginBottom: 56, textAlign: "center" }}>
                <div className="anim-fade-in-up" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 24 }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#5A53E1", animation: "pulse 2s infinite" }} />
                  <span className="flax-label">Meeting Visualizer</span>
                </div>

                <h1 className="anim-fade-in-up delay-1" style={{ fontFamily: "'Merriweather', serif", fontWeight: 900, fontSize: "clamp(2.4rem, 6vw, 4.2rem)", lineHeight: 1.08, letterSpacing: "-0.02em", color: "#fff", marginBottom: 24, whiteSpace: "nowrap" }}>
                  Notes go in.<br />
                  <span style={{ color: "#5A53E1" }}>Clarity comes out.</span>
                </h1>

                <p className="anim-fade-in-up delay-2" style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.78rem", color: "rgba(255,255,255,0.38)", letterSpacing: "0.02em", lineHeight: 2, maxWidth: 380, margin: "0 auto" }}>
                  Paste your notes. AI detects the meeting type<br />and builds a beautiful, shareable dashboard.
                </p>
              </div>

              {/* Drop zone */}
              <div
                className={`drop-zone anim-fade-in-up delay-2 ${isDragging ? "dragging" : ""} ${fileName ? "has-file" : ""}`}
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                onClick={() => !fileName && fileInputRef.current?.click()}
                style={{ padding: fileName ? "18px 20px" : "32px 24px", marginBottom: 12 }}
              >
                <input ref={fileInputRef} type="file" accept=".txt,.md,text/*" onChange={handleFileChange} style={{ display: "none" }} />
                {fileName ? (
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{ width: 36, height: 36, background: "rgba(90,83,225,0.15)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <FileText size={16} style={{ color: "#5A53E1" }} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontSize: 13, fontWeight: 500, color: "rgba(255,255,255,0.8)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontFamily: "'Inter', sans-serif" }}>{fileName}</p>
                      <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, color: "rgba(255,255,255,0.25)", marginTop: 2 }}>{notes.length.toLocaleString()} characters</p>
                    </div>
                    <button onClick={(e) => { e.stopPropagation(); setFileName(null); setNotes(""); if (fileInputRef.current) fileInputRef.current.value = ""; }} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.25)", cursor: "pointer", padding: 4 }}>
                      <X size={15} />
                    </button>
                  </div>
                ) : (
                  <div style={{ textAlign: "center" }}>
                    <Upload size={20} style={{ color: "rgba(255,255,255,0.2)", margin: "0 auto 10px" }} />
                    <p style={{ color: "rgba(255,255,255,0.55)", fontSize: 13, fontWeight: 500, marginBottom: 4 }}>Drop your meeting notes here</p>
                    <p style={{ fontFamily: "'IBM Plex Mono', monospace", color: "rgba(255,255,255,0.2)", fontSize: 11 }}>or click to upload .txt or .md</p>
                  </div>
                )}
              </div>

              {/* Divider */}
              <div className="anim-fade-in-up delay-3" style={{ display: "flex", alignItems: "center", gap: 16, margin: "14px 0" }}>
                <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.06)" }} />
                <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, letterSpacing: "0.1em", color: "rgba(255,255,255,0.18)", textTransform: "uppercase" }}>or paste below</span>
                <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.06)" }} />
              </div>

              {/* Textarea */}
              <div className="anim-fade-in-up delay-3" style={{ position: "relative" }}>
                <textarea
                  className="flax-textarea"
                  value={notes}
                  onChange={(e) => { setNotes(e.target.value); if (fileName) setFileName(null); }}
                  placeholder="Paste meeting notes, transcript, or minutes here..."
                  rows={11}
                />
                {notes.length === 0 && (
                  <button
                    onClick={() => setNotes(EXAMPLE_NOTES)}
                    style={{ position: "absolute", bottom: 14, right: 14, background: "transparent", border: "none", color: "rgba(255,255,255,0.18)", cursor: "pointer", fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, letterSpacing: "0.06em", padding: "3px 6px", borderRadius: 4 }}
                  >
                    use example →
                  </button>
                )}
              </div>

              {/* CTA */}
              <div className="anim-fade-in-up delay-4" style={{ marginTop: 20, display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
                <button className="btn-primary-flax" onClick={handleVisualize} disabled={!notes.trim()} style={{ fontSize: "0.95rem", padding: "0.8rem 2.5rem" }}>
                  Visualize Meeting
                </button>
              </div>

              {/* Meeting types */}
              <div className="anim-fade-in-up delay-4" style={{ marginTop: 48 }}>
                <p className="flax-label" style={{ textAlign: "center", marginBottom: 14, color: "rgba(255,255,255,0.18)" }}>Adapts to your meeting type</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center" }}>
                  {["Dev Standup", "Sprint Planning", "Sales Call", "Retrospective", "Incident Review", "1:1", "Design Review", "Brainstorm", "All-Hands"].map((t) => (
                    <span key={t} className="type-pill">{t}</span>
                  ))}
                </div>
              </div>

              {/* Footer note */}
              <p style={{ marginTop: 40, textAlign: "center", fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.65rem", letterSpacing: "0.08em", color: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
                <Copy size={9} />
                Every dashboard gets a shareable link · No login required
              </p>
            </div>
            <FlaxFooter />
          </main>
        )}

        {/* Loading Stage */}
        {stage === "loading" && <LoadingScreen />}

        {/* Result Stage */}
        {stage === "result" && (
          <main style={{ display: "flex", flexDirection: "column", height: "calc(100vh - 80px)" }}>
            {shareId && (
              <div className="share-banner">
                <span style={{ color: "rgba(255,255,255,0.35)" }}>dashboard ready —</span>
                <button onClick={handleOpenShareModal} style={{ background: "none", border: "none", color: "#5A53E1", cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.72rem", letterSpacing: "0.04em", fontWeight: 600 }}>
                  <Share2 size={12} /> share with your team
                </button>
              </div>
            )}
            <iframe
              ref={iframeRef}
              style={{ flex: 1, border: "none", width: "100%", minHeight: 0 }}
              sandbox="allow-scripts allow-same-origin"
              title="Meeting Visualization"
            />
          </main>
        )}

        {/* Share Modal */}
        {showShareModal && (
          <div
            onClick={(e) => { if (e.target === e.currentTarget) setShowShareModal(false); }}
            style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", backdropFilter: "blur(6px)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}
          >
            <div style={{ background: "#161616", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 18, padding: "32px", width: "100%", maxWidth: 440, position: "relative" }}>
              {/* Close */}
              <button onClick={() => setShowShareModal(false)} style={{ position: "absolute", top: 16, right: 16, background: "none", border: "none", color: "rgba(255,255,255,0.35)", cursor: "pointer", padding: 4 }}>
                <X size={16} />
              </button>

              {!shareUrl ? (
                <>
                  {/* Header */}
                  <div style={{ marginBottom: 24 }}>
                    <div style={{ width: 40, height: 40, background: "rgba(90,83,225,0.15)", border: "1px solid rgba(90,83,225,0.3)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
                      <Share2 size={18} style={{ color: "#5A53E1" }} />
                    </div>
                    <h3 style={{ fontFamily: "'Merriweather', serif", fontWeight: 900, fontSize: "1.3rem", color: "#fff", letterSpacing: "-0.02em", marginBottom: 8 }}>
                      Share with your team
                    </h3>
                    <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.72rem", color: "rgba(255,255,255,0.4)", lineHeight: 1.6 }}>
                      Enter your email to get a unique shareable link. Anyone with the link can view this dashboard.
                    </p>
                  </div>

                  {/* Form */}
                  <form onSubmit={handleShareSubmit}>
                    <div style={{ marginBottom: 12 }}>
                      <label style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.62rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,255,255,0.3)", display: "block", marginBottom: 8 }}>
                        Your email
                      </label>
                      <input
                        type="email"
                        value={shareEmail}
                        onChange={(e) => setShareEmail(e.target.value)}
                        placeholder="you@company.com"
                        required
                        autoFocus
                        style={{ width: "100%", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, padding: "12px 16px", color: "#fff", fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.85rem", outline: "none", transition: "border-color 0.15s" }}
                        onFocus={(e) => e.target.style.borderColor = "rgba(90,83,225,0.5)"}
                        onBlur={(e) => e.target.style.borderColor = "rgba(255,255,255,0.1)"}
                      />
                    </div>

                    {shareError && (
                      <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.7rem", color: "#f87171", marginBottom: 12 }}>{shareError}</p>
                    )}

                    <button
                      type="submit"
                      disabled={shareLoading || !shareEmail.trim()}
                      className="btn-primary-flax"
                      style={{ width: "100%", justifyContent: "center", marginTop: 4 }}
                    >
                      {shareLoading ? <Loader2 size={14} style={{ animation: "spin 1s linear infinite" }} /> : <Send size={14} />}
                      {shareLoading ? "Generating link..." : "Get shareable link"}
                    </button>
                  </form>
                </>
              ) : (
                <>
                  {/* Success state */}
                  <div style={{ textAlign: "center", marginBottom: 24 }}>
                    <div style={{ width: 40, height: 40, background: "rgba(74,222,128,0.12)", border: "1px solid rgba(74,222,128,0.3)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
                      <Check size={18} style={{ color: "#4ade80" }} />
                    </div>
                    <h3 style={{ fontFamily: "'Merriweather', serif", fontWeight: 900, fontSize: "1.3rem", color: "#fff", letterSpacing: "-0.02em", marginBottom: 8 }}>
                      Link ready
                    </h3>
                    <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.72rem", color: "rgba(255,255,255,0.4)" }}>
                      Share this link with your teammates.
                    </p>
                  </div>

                  {/* Link box */}
                  <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 10, padding: "12px 16px", marginBottom: 12, display: "flex", alignItems: "center", gap: 10 }}>
                    <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.72rem", color: "rgba(255,255,255,0.6)", flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {shareUrl}
                    </p>
                    <button
                      onClick={handleCopyShareLink}
                      style={{ background: "none", border: "none", color: copied ? "#4ade80" : "rgba(255,255,255,0.4)", cursor: "pointer", flexShrink: 0, display: "flex", alignItems: "center", gap: 4, fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.65rem", letterSpacing: "0.08em", textTransform: "uppercase" }}
                    >
                      {copied ? <Check size={13} /> : <Copy size={13} />}
                      {copied ? "Copied!" : "Copy"}
                    </button>
                  </div>

                  <button
                    onClick={handleCopyShareLink}
                    className="btn-primary-flax"
                    style={{ width: "100%", justifyContent: "center" }}
                  >
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    {copied ? "Link copied!" : "Copy link"}
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
