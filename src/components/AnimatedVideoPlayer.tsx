"use client";

import { useState, useEffect } from "react";

interface AnimatedVideoPlayerProps {
  stepId: string;
  stepTitle: string;
}

export function AnimatedVideoPlayer({ stepId, stepTitle }: AnimatedVideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [activeFrame, setActiveFrame] = useState(0);

  // Playback loop timer
  useEffect(() => {
    setProgress(0);
    setActiveFrame(0);
    setIsPlaying(true);
  }, [stepId]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            setActiveFrame((f) => (f + 1) % 4);
            return 0;
          }
          return prev + 2;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div style={{
      background: "#06080C",
      border: "1px solid rgba(56, 189, 248, 0.3)",
      borderRadius: "14px",
      overflow: "hidden",
      boxShadow: "0 12px 30px rgba(0,0,0,0.6)",
      display: "flex",
      flexDirection: "column",
      height: "280px",
      position: "relative"
    }}>
      {/* Video Screen Top Bar */}
      <div style={{
        background: "rgba(13, 16, 23, 0.95)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
        padding: "8px 14px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#FF5F56", display: "inline-block" }}></span>
          <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#FFBD2E", display: "inline-block" }}></span>
          <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#27C93F", display: "inline-block" }}></span>
          <span style={{ fontSize: "11px", color: "#94A3B8", marginLeft: "8px", fontFamily: "monospace" }}>
            DEMO VIDEO · {stepTitle.toUpperCase()}
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ fontSize: "10px", background: "rgba(239, 68, 68, 0.2)", color: "#EF4444", padding: "2px 6px", borderRadius: "4px", fontWeight: 700 }}>
            ● REC 1080p
          </span>
        </div>
      </div>

      {/* Live Animated Canvas Video Content Screen */}
      <div style={{
        flex: 1,
        padding: "16px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: "radial-gradient(circle at center, rgba(14, 165, 233, 0.08) 0%, rgba(6, 8, 12, 0.95) 100%)",
        position: "relative"
      }}>

        {/* STEP 1: OVERVIEW ANIMATED DEMO */}
        {stepId === "intro" && (
          <div style={{ width: "100%", maxWidth: "380px" }}>
            <div style={{ fontSize: "11px", color: "#38BDF8", fontFamily: "monospace", marginBottom: "8px", textAlign: "center" }}>
              [ANIMATED DEMO] MULTI-TENANT ARCHITECTURE TREE
            </div>
            <div style={{ background: "rgba(18, 22, 32, 0.9)", padding: "12px", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.1)", fontSize: "12px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", color: "#34D399", fontWeight: 700, marginBottom: "6px" }}>
                <span>🏢 Org 1 (Parent Tenant)</span>
                <span style={{ fontSize: "10px", background: "rgba(52, 211, 153, 0.2)", padding: "2px 6px", borderRadius: "4px" }}>ACTIVE</span>
              </div>
              <div style={{ paddingLeft: "16px", borderLeft: "2px solid rgba(56, 189, 248, 0.4)", display: "flex", flexDirection: "column", gap: "6px" }}>
                <div style={{ color: progress > 25 ? "#38BDF8" : "#64748B", transition: "all 0.5s ease" }}>
                  ↳ Unit 1.1 (Branch Office A) — <span style={{ fontFamily: "monospace" }}>18,420 calls</span>
                </div>
                <div style={{ color: progress > 60 ? "#FBBF24" : "#64748B", transition: "all 0.5s ease" }}>
                  ↳ Unit 1.2 (Branch Office B) — <span style={{ fontFamily: "monospace" }}>6,300 calls</span>
                </div>
              </div>
              <div style={{ marginTop: "10px", padding: "6px", background: "rgba(56, 189, 248, 0.1)", borderRadius: "6px", color: "#38BDF8", fontSize: "10.5px", fontFamily: "monospace", textAlign: "center" }}>
                🛡️ RLS Isolation Verified: Unit 1.1 cannot access Unit 1.2 records
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: AGENT A1 ANIMATED DEMO */}
        {stepId === "a1" && (
          <div style={{ width: "100%", maxWidth: "380px" }}>
            <div style={{ fontSize: "11px", color: "#38BDF8", fontFamily: "monospace", marginBottom: "8px", textAlign: "center" }}>
              [ANIMATED DEMO] LIVE CALL ASSIST Q&A (&lt;1.3s RESPONSE)
            </div>
            <div style={{ background: "rgba(18, 22, 32, 0.9)", padding: "12px", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.1)", fontSize: "12px" }}>
              <div style={{ color: "#94A3B8", fontSize: "11px", marginBottom: "4px" }}>Operator Input:</div>
              <div style={{ background: "rgba(0,0,0,0.4)", padding: "6px 10px", borderRadius: "6px", color: "#F8FAFC", fontFamily: "monospace", fontSize: "11px", marginBottom: "10px" }}>
                {progress < 40 ? "Typing: What is warranty period..." : "What is the warranty period for Model X?"}
              </div>
              {progress >= 40 && (
                <div style={{ background: "rgba(16, 185, 129, 0.15)", border: "1px solid rgba(16, 185, 129, 0.3)", padding: "8px", borderRadius: "6px", color: "#34D399", fontSize: "11px" }}>
                  <strong>Agent A1 (1.2s Grounded Answer):</strong>
                  <div style={{ marginTop: "4px", color: "#E2E8F0" }}>• Standard warranty: 24 Months Full Coverage</div>
                  <div style={{ color: "#EF4444", fontSize: "10px", marginTop: "4px" }}>🚫 Prohibited Return Claim Blocked Post-Generation</div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* STEP 3: AGENT A2 ANIMATED DEMO */}
        {stepId === "a2" && (
          <div style={{ width: "100%", maxWidth: "380px" }}>
            <div style={{ fontSize: "11px", color: "#38BDF8", fontFamily: "monospace", marginBottom: "8px", textAlign: "center" }}>
              [ANIMATED DEMO] SPEAKER DIARIZATION & COMPLIANCE SCORE
            </div>
            <div style={{ background: "rgba(18, 22, 32, 0.9)", padding: "12px", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.1)", fontSize: "11.5px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px", alignItems: "center" }}>
                <span style={{ color: "#94A3B8" }}>Audio Duration: 02:45s</span>
                <span style={{ background: "#10B981", color: "#fff", padding: "2px 8px", borderRadius: "4px", fontWeight: 700, fontFamily: "monospace" }}>
                  SCORE: {progress > 50 ? "88/100" : "Calculating..."}
                </span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <div style={{ color: "#38BDF8" }}><strong>[0:04] Operator:</strong> Thank you for calling Apex Financial.</div>
                <div style={{ color: "#FBBF24" }}><strong>[0:09] Customer:</strong> What returns do you guarantee?</div>
                <div style={{ color: progress > 50 ? "#EF4444" : "#38BDF8" }}>
                  <strong>[0:14] Operator:</strong> {progress > 50 ? "⚠️ Claim Flag: Mentioned 100% return (-40 pts)" : "We offer standard catalog rates."}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: AGENT A3 ANIMATED DEMO */}
        {stepId === "a3" && (
          <div style={{ width: "100%", maxWidth: "380px" }}>
            <div style={{ fontSize: "11px", color: "#38BDF8", fontFamily: "monospace", marginBottom: "8px", textAlign: "center" }}>
              [ANIMATED DEMO] PARALLEL REPLY INTERRUPT (&lt;450ms HALT)
            </div>
            <div style={{ background: "rgba(18, 22, 32, 0.9)", padding: "12px", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.1)", fontSize: "11.5px" }}>
              <div style={{ background: "rgba(56,189,248,0.1)", padding: "6px 10px", borderRadius: "6px", color: "#38BDF8", marginBottom: "6px" }}>
                📤 Day 1 Outbound: Hello John, checking on your catalog request.
              </div>
              {progress > 40 && (
                <div style={{ background: "rgba(251,191,36,0.15)", padding: "6px 10px", borderRadius: "6px", color: "#FBBF24", marginBottom: "6px" }}>
                  📥 Customer Reply: "Yes, I am interested! Call me."
                </div>
              )}
              {progress > 70 && (
                <div style={{ background: "rgba(239,68,68,0.2)", border: "1px solid #EF4444", padding: "6px 10px", borderRadius: "6px", color: "#EF4444", fontWeight: 700, textAlign: "center" }}>
                  🛑 PARALLEL INTERRUPT TRIGGERED (&lt;450ms) — Sequence Halted!
                </div>
              )}
            </div>
          </div>
        )}

        {/* STEP 5: AGENT A4 ANIMATED DEMO */}
        {stepId === "a4" && (
          <div style={{ width: "100%", maxWidth: "380px" }}>
            <div style={{ fontSize: "11px", color: "#38BDF8", fontFamily: "monospace", marginBottom: "8px", textAlign: "center" }}>
              [ANIMATED DEMO] SHA-256 PII PRIVACY HASHING ENGINE
            </div>
            <div style={{ background: "rgba(18, 22, 32, 0.9)", padding: "12px", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.1)", fontSize: "11px", fontFamily: "monospace" }}>
              <div style={{ color: "#94A3B8", marginBottom: "4px" }}>Plaintext PII Lead Input:</div>
              <div style={{ color: "#F8FAFC", background: "rgba(0,0,0,0.4)", padding: "4px 8px", borderRadius: "4px", marginBottom: "8px" }}>
                john.doe@example.com | +19175550198
              </div>
              <div style={{ color: "#34D399", marginBottom: "4px" }}>SHA-256 Anonymized Egress Payload:</div>
              <div style={{ color: "#38BDF8", background: "rgba(56,189,248,0.1)", padding: "6px", borderRadius: "4px", wordBreak: "break-all", fontSize: "10px" }}>
                {progress > 40 ? "24c9e15e52afc47c225b757e7bee1f9d..." : "Encrypting PII into 64-char Hash..."}
              </div>
            </div>
          </div>
        )}

        {/* STEP 6: AGENT A5 ANIMATED DEMO */}
        {stepId === "a5" && (
          <div style={{ width: "100%", maxWidth: "380px" }}>
            <div style={{ fontSize: "11px", color: "#38BDF8", fontFamily: "monospace", marginBottom: "8px", textAlign: "center" }}>
              [ANIMATED DEMO] CATALOG TRUTH & DEDUPLICATION HASH
            </div>
            <div style={{ background: "rgba(18, 22, 32, 0.9)", padding: "12px", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.1)", fontSize: "11.5px" }}>
              <div style={{ color: "#34D399", marginBottom: "6px", fontWeight: 700 }}>
                📡 Broadcasting Catalog Price Change ($499 → $449)...
              </div>
              <div style={{ background: "rgba(0,0,0,0.4)", padding: "6px", borderRadius: "6px", color: "#94A3B8", fontSize: "10.5px" }}>
                <div>• Partner A: Received & Updated</div>
                <div>• Partner B: Received & Updated</div>
                <div style={{ color: "#FBBF24" }}>• Cross-Partner Duplicate Submission Blocked!</div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 7: ADMIN WIZARD ANIMATED DEMO */}
        {stepId === "wizard" && (
          <div style={{ width: "100%", maxWidth: "380px" }}>
            <div style={{ fontSize: "11px", color: "#38BDF8", fontFamily: "monospace", marginBottom: "8px", textAlign: "center" }}>
              [ANIMATED DEMO] 8-STEP PROVISIONING WIZARD
            </div>
            <div style={{ background: "rgba(18, 22, 32, 0.9)", padding: "12px", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.1)", fontSize: "11.5px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", color: "#F8FAFC", marginBottom: "6px", fontWeight: 700 }}>
                <span>Step {Math.min(8, Math.floor(progress / 12) + 1)} of 8</span>
                <span style={{ color: "#34D399" }}>{progress}% Complete</span>
              </div>
              <div style={{ width: "100%", height: "6px", background: "rgba(255,255,255,0.1)", borderRadius: "999px", overflow: "hidden", marginBottom: "8px" }}>
                <div style={{ width: `${progress}%`, height: "100%", background: "linear-gradient(90deg, #0EA5E9, #10B981)", transition: "width 0.2s linear" }} />
              </div>
              <div style={{ color: "#38BDF8", fontSize: "10.5px", fontFamily: "monospace", textAlign: "center" }}>
                {progress > 85 ? "✅ Step 7 Benchmark Sign-off Recorded → Active!" : "Processing Configuration Rows..."}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Video Controls Footer Bar */}
      <div style={{
        background: "rgba(13, 16, 23, 0.95)",
        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
        padding: "10px 16px",
        display: "flex",
        alignItems: "center",
        gap: "14px"
      }}>
        {/* Play/Pause Button */}
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          style={{
            background: "linear-gradient(135deg, #0EA5E9, #0284C7)",
            color: "#FFF",
            border: "none",
            borderRadius: "50%",
            width: "32px",
            height: "32px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            fontWeight: 800,
            fontSize: "14px"
          }}
        >
          {isPlaying ? "❚❚" : "▶"}
        </button>

        {/* Video Scrubber Timeline Progress Bar */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "4px" }}>
          <div style={{
            width: "100%",
            height: "6px",
            background: "rgba(255, 255, 255, 0.15)",
            borderRadius: "999px",
            overflow: "hidden",
            cursor: "pointer",
            position: "relative"
          }} onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            const newProgress = Math.round((clickX / rect.width) * 100);
            setProgress(newProgress);
          }}>
            <div style={{
              width: `${progress}%`,
              height: "100%",
              background: "linear-gradient(90deg, #38BDF8, #34D399)",
              borderRadius: "999px"
            }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "10px", color: "#94A3B8", fontFamily: "monospace" }}>
            <span>00:{Math.floor((progress / 100) * 15).toString().padStart(2, '0')}s</span>
            <span>00:15s</span>
          </div>
        </div>

        {/* Loop Replay Button */}
        <button
          onClick={() => { setProgress(0); setIsPlaying(true); }}
          style={{
            background: "rgba(255, 255, 255, 0.08)",
            border: "1px solid rgba(255, 255, 255, 0.15)",
            color: "#94A3B8",
            padding: "4px 10px",
            borderRadius: "6px",
            fontSize: "11px",
            fontWeight: 700,
            cursor: "pointer"
          }}
        >
          🔄 Replay Video
        </button>
      </div>
    </div>
  );
}
