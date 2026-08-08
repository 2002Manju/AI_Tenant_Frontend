"use client";

import { useState, useEffect } from "react";
import { getApiBaseUrl } from "@/config/api";

interface AgentA2IntelProps {
  tenantId?: string;
  tenantName?: string;
}

export function AgentA2Intel({ tenantId = "apex-financial", tenantName = "Apex Financial Solutions" }: AgentA2IntelProps) {
  const [callDuration, setCallDuration] = useState<number>(42);
  const [customText, setCustomText] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    handleProcessCall();
  }, []);

  async function handleProcessCall() {
    setLoading(true);
    setResult(null);

    try {
      const baseUrl = getApiBaseUrl();
      const res = await fetch(`${baseUrl}/api/v1/agents/a2/process`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tenantId,
          callId: `call_${Date.now().toString().slice(-4)}`,
          operatorId: "Rohan Sharma",
          callDurationSeconds: callDuration,
          rawTranscript: customText || undefined
        }),
      });

      if (!res.ok) {
        setResult({
          success: false,
          error: `Backend API returned HTTP status ${res.status}`
        });
        return;
      }
      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error("Error processing Agent A2 Call Intel:", err);
      setResult({
        success: false,
        error: `Cannot reach Backend API Server on ${getApiBaseUrl()}`
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ padding: "24px", maxWidth: "900px", margin: "0 auto" }}>
      <div style={{
        background: "rgba(18, 22, 32, 0.85)",
        backdropFilter: "blur(20px)",
        border: "1px solid rgba(255, 255, 255, 0.1)",
        borderRadius: "16px",
        padding: "24px",
        boxShadow: "0 20px 40px rgba(0,0,0,0.5)"
      }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
          <div>
            <span style={{
              background: "rgba(52, 211, 153, 0.15)",
              color: "#34D399",
              padding: "4px 10px",
              borderRadius: "999px",
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "0.05em"
            }}>
              AGENT A2 — CALL-INTEL
            </span>
            <h2 style={{ color: "#F8FAFC", margin: "8px 0 0 0", fontSize: "20px", fontWeight: 700 }}>
              Telephony Recording Processing & Compliance Scorecard
            </h2>
          </div>
          <span style={{ color: "#94A3B8", fontSize: "13px" }}>Tenant: <strong style={{ color: "#38BDF8" }}>{tenantName}</strong></span>
        </div>

        {/* Input Controls */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "20px" }}>
          <div>
            <label style={{ display: "block", color: "#94A3B8", fontSize: "13px", marginBottom: "6px" }}>
              Call Duration (Seconds)
            </label>
            <div style={{ display: "flex", gap: "8px" }}>
              <input
                type="number"
                value={callDuration}
                onChange={(e) => setCallDuration(Number(e.target.value))}
                style={{
                  flex: 1,
                  background: "rgba(0,0,0,0.3)",
                  border: "1px solid rgba(255,255,255,0.15)",
                  color: "#fff",
                  padding: "10px 14px",
                  borderRadius: "8px",
                  fontSize: "14px"
                }}
              />
              <button
                onClick={() => setCallDuration(10)}
                style={{
                  background: callDuration === 10 ? "#F43F5E" : "rgba(255,255,255,0.05)",
                  color: "#fff",
                  border: "1px solid rgba(255,255,255,0.1)",
                  padding: "8px 12px",
                  borderRadius: "8px",
                  fontSize: "12px",
                  cursor: "pointer"
                }}
              >
                10s (Short Call)
              </button>
              <button
                onClick={() => setCallDuration(42)}
                style={{
                  background: callDuration === 42 ? "#34D399" : "rgba(255,255,255,0.05)",
                  color: "#fff",
                  border: "1px solid rgba(255,255,255,0.1)",
                  padding: "8px 12px",
                  borderRadius: "8px",
                  fontSize: "12px",
                  cursor: "pointer"
                }}
              >
                42s (Normal Sales Call)
              </button>
            </div>
          </div>

          <div>
            <label style={{ display: "block", color: "#94A3B8", fontSize: "13px", marginBottom: "6px" }}>
              Simulated Speech Transcript (Optional)
            </label>
            <input
              type="text"
              placeholder="e.g. Operator promised 100% guaranteed return..."
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              style={{
                width: "100%",
                background: "rgba(0,0,0,0.3)",
                border: "1px solid rgba(255,255,255,0.15)",
                color: "#fff",
                padding: "10px 14px",
                borderRadius: "8px",
                fontSize: "14px"
              }}
            />
          </div>
        </div>

        <button
          onClick={handleProcessCall}
          disabled={loading}
          style={{
            width: "100%",
            background: "linear-gradient(135deg, #10B981, #059669)",
            color: "#fff",
            border: "none",
            padding: "12px",
            borderRadius: "10px",
            fontSize: "15px",
            fontWeight: 700,
            cursor: loading ? "wait" : "pointer"
          }}
        >
          {loading ? "⚡ Processing Telephony Audio & Scoring..." : "🎙️ Process Call Recording & Run Compliance Check"}
        </button>

        {/* Output Results */}
        {result && (
          <div style={{ marginTop: "24px", paddingTop: "20px", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
            {/* Duration Gate Badge */}
            {result.status === "skipped" ? (
              <div style={{
                background: "rgba(244, 63, 94, 0.1)",
                border: "1px solid #F43F5E",
                borderRadius: "10px",
                padding: "16px",
                color: "#F43F5E",
                fontSize: "14px"
              }}>
                <strong>🛑 DURATION GATE SKIPPED:</strong> {result.message}
                <div style={{ fontSize: "12px", marginTop: "4px", color: "#94A3B8" }}>
                  Cost Efficiency Savings: <strong>$0.05 saved</strong> on unnecessary STT API calls.
                </div>
              </div>
            ) : (
              <div>
                {/* Score Summary Banner */}
                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  background: result.complianceScoreCard?.status === "flagged" ? "rgba(244, 63, 94, 0.12)" : "rgba(52, 211, 153, 0.12)",
                  border: `1px solid ${result.complianceScoreCard?.status === "flagged" ? "#F43F5E" : "#34D399"}`,
                  borderRadius: "12px",
                  padding: "16px 20px",
                  marginBottom: "20px"
                }}>
                  <div>
                    <span style={{ fontSize: "12px", color: "#94A3B8", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                      COMPLIANCE SCORECARD
                    </span>
                    <h3 style={{ color: "#fff", margin: "4px 0 0 0", fontSize: "24px" }}>
                      Score: <strong style={{ color: result.complianceScoreCard?.complianceScore < 70 ? "#F43F5E" : "#34D399" }}>
                        {result.complianceScoreCard?.complianceScore} / 100
                      </strong>
                    </h3>
                  </div>

                  <span style={{
                    background: result.complianceScoreCard?.status === "flagged" ? "#F43F5E" : "#34D399",
                    color: "#0A0C10",
                    padding: "6px 16px",
                    borderRadius: "999px",
                    fontWeight: 800,
                    fontSize: "13px"
                  }}>
                    {result.complianceScoreCard?.status === "flagged" ? "⚠️ FLAGGED FOR REVIEW" : "✅ COMPLIANT PASS"}
                  </span>
                </div>

                {/* Score Breakdown Rules */}
                <div style={{ marginBottom: "20px" }}>
                  <h4 style={{ color: "#38BDF8", fontSize: "14px", margin: "0 0 10px 0" }}>Rule Component Breakdown:</h4>
                  {result.complianceScoreCard?.scoreReason?.map((r: any, idx: number) => (
                    <div key={idx} style={{
                      display: "flex",
                      justifyContent: "space-between",
                      background: "rgba(0,0,0,0.2)",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      marginBottom: "6px",
                      fontSize: "13px"
                    }}>
                      <span style={{ color: "#F8FAFC" }}>{r.rule}: {r.details}</span>
                      <span style={{ color: r.status === "FAILED" ? "#F43F5E" : "#34D399", fontWeight: 700 }}>
                        {r.status === "FAILED" ? `-${r.pointsDeducted} pts` : "0 pts penalty"}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Diarized Transcript with Speaker-Aware Contextual Highlighting */}
                <div>
                  <h4 style={{ color: "#38BDF8", fontSize: "14px", margin: "0 0 10px 0" }}>
                    Speech-to-Text Diarization Transcript (Speaker-Aware Context Analysis):
                  </h4>
                  <div style={{ background: "#06080C", borderRadius: "10px", padding: "14px", maxHeight: "300px", overflowY: "auto" }}>
                    {result.transcription?.utterances?.map((u: any, idx: number) => {
                      const isOperator = u.role === "operator" || u.speaker?.includes("Speaker 0");
                      const violations = result.complianceScoreCard?.detectedViolations || [];
                      const customerInquiries = result.complianceScoreCard?.customerInquiries || [];

                      const matchedViolation = isOperator ? violations.find((v: any) =>
                        u.text.toLowerCase().includes((v.matchedText || v.claim || "").toLowerCase())
                      ) : null;

                      const matchedInquiry = !isOperator ? customerInquiries.find((v: any) =>
                        u.text.toLowerCase().includes((v.claim || "").toLowerCase())
                      ) : null;

                      return (
                        <div
                          key={idx}
                          style={{
                            marginBottom: "10px",
                            padding: (matchedViolation || matchedInquiry) ? "10px 12px" : "4px 0",
                            background: matchedViolation
                              ? "rgba(244, 63, 94, 0.15)"
                              : matchedInquiry
                              ? "rgba(56, 189, 248, 0.08)"
                              : "transparent",
                            border: matchedViolation
                              ? "1px solid #F43F5E"
                              : matchedInquiry
                              ? "1px solid rgba(56, 189, 248, 0.3)"
                              : "none",
                            borderRadius: (matchedViolation || matchedInquiry) ? "8px" : "0",
                            fontSize: "13.5px"
                          }}
                        >
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <strong style={{ color: isOperator ? "#38BDF8" : "#FBBF24" }}>
                              {u.speaker} [{u.timestamp}]:
                            </strong>
                            {matchedViolation && (
                              <span style={{
                                background: "#F43F5E",
                                color: "#0A0C10",
                                padding: "2px 8px",
                                borderRadius: "4px",
                                fontSize: "11px",
                                fontWeight: 800
                              }}>
                                🚨 OPERATOR VIOLATION (-40 PTS)
                              </span>
                            )}
                            {matchedInquiry && (
                              <span style={{
                                background: "rgba(56, 189, 248, 0.2)",
                                color: "#38BDF8",
                                border: "1px solid #38BDF8",
                                padding: "2px 8px",
                                borderRadius: "4px",
                                fontSize: "11px",
                                fontWeight: 700
                              }}>
                                💬 CUSTOMER INQUIRY (0 PTS PENALTY)
                              </span>
                            )}
                          </div>
                          <div style={{ color: matchedViolation ? "#FFF" : "#E2E8F0", marginTop: "4px", fontWeight: matchedViolation ? 600 : 400 }}>
                            {u.text}
                          </div>
                          {matchedViolation && (
                            <div style={{ color: "#F43F5E", fontSize: "11.5px", marginTop: "4px", fontStyle: "italic" }}>
                              ↳ Reason: Operator committed violation by stating prohibited claim "{matchedViolation.claim}".
                            </div>
                          )}
                          {matchedInquiry && (
                            <div style={{ color: "#34D399", fontSize: "11.5px", marginTop: "4px", fontStyle: "italic" }}>
                              ↳ Context Analysis: Customer asked about "{matchedInquiry.claim}". Operator responded below with legal compliance guidelines.
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
