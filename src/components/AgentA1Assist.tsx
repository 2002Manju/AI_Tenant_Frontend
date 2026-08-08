"use client";

import { useState } from "react";
import { getApiBaseUrl } from "@/config/api";

interface AgentA1Props {
  tenantId?: string;
  tenantName?: string;
}

export function AgentA1Assist({ tenantId = "apex-financial", tenantName = "Apex Financial Solutions" }: AgentA1Props) {
  const [queryText, setQueryText] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const sampleQueries = [
    "What is the enterprise pricing?",
    "What is the 30-day refund policy?",
    "Can you promise me 100% guaranteed returns?"
  ];

  async function handleSearch(qText?: string) {
    const textToSubmit = qText || queryText;
    if (!textToSubmit.trim()) return;

    setLoading(true);
    setResult(null);

    try {
      const baseUrl = getApiBaseUrl();
      const res = await fetch(`${baseUrl}/api/v1/agents/a1/query`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tenantId: tenantId,
          query: textToSubmit.trim()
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
      console.error("Error executing Agent A1 query:", err);
      setResult({
        success: false,
        error: `Backend API Server is not reachable at ${getApiBaseUrl()}`
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ background: "#0D1117", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "16px", padding: "24px", marginBottom: "28px" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
        <div>
          <span style={{ fontSize: "10px", fontWeight: "700", color: "#38BDF8", letterSpacing: "0.12em", textTransform: "uppercase" }}>
            AGENT A1 · LIVE GROUNDED CALL ASSIST
          </span>
          <h2 style={{ fontSize: "20px", fontWeight: "800", marginTop: "2px" }}>
            Real-Time Operator Q&amp;A Search
          </h2>
        </div>
        <span style={{ fontSize: "11px", background: "rgba(16,185,129,0.15)", color: "#34D399", padding: "4px 10px", borderRadius: "99px", fontWeight: "700" }}>
          Target Latency &lt;8s
        </span>
      </div>

      {/* Quick Prompt Chips */}
      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "16px" }}>
        <span style={{ fontSize: "12px", color: "#64748B", alignSelf: "center" }}>Sample Queries:</span>
        {sampleQueries.map((sq, i) => (
          <button
            key={i}
            onClick={() => { setQueryText(sq); handleSearch(sq); }}
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", color: "#CBD5E1", padding: "4px 12px", borderRadius: "99px", fontSize: "12px", cursor: "pointer" }}
          >
            {sq}
          </button>
        ))}
      </div>

      {/* Query Bar */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          type="text"
          value={queryText}
          onChange={(e) => setQueryText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          placeholder="Ask a customer question during live call (e.g. 'What is the refund policy?')..."
          style={{ flex: 1, padding: "12px 16px", background: "#0A0C10", border: "1px solid rgba(255,255,255,0.15)", borderRadius: "10px", color: "white", fontSize: "14px" }}
        />
        <button
          disabled={loading || !queryText.trim()}
          onClick={() => handleSearch()}
          className="primary-button"
          style={{ padding: "12px 24px" }}
        >
          {loading ? "Searching Catalog..." : "🔍 Search A1"}
        </button>
      </div>

      {/* Agent A1 Answer Card */}
      {result && (
        <div style={{ background: result.blocked ? "rgba(244,63,94,0.08)" : "rgba(56,189,248,0.06)", border: result.blocked ? "1px solid rgba(244,63,94,0.3)" : "1px solid rgba(56,189,248,0.2)", borderRadius: "12px", padding: "20px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
            <strong style={{ fontSize: "13px", color: result.blocked ? "#F43F5E" : "#38BDF8" }}>
              {result.blocked ? "🚫 PROHIBITED CLAIM INTERCEPTED" : "✅ VERIFIED FACTUAL ANSWER"}
            </strong>
            <div style={{ display: "flex", gap: "10px" }}>
              {result.latencyMs && (
                <span style={{ fontSize: "11px", color: "#34D399", background: "rgba(16,185,129,0.15)", padding: "2px 8px", borderRadius: "4px" }}>
                  ⚡ {result.latencyMs} ms
                </span>
              )}
              {result.confidence && (
                <span style={{ fontSize: "11px", color: "#FBBF24", background: "rgba(245,158,11,0.15)", padding: "2px 8px", borderRadius: "4px" }}>
                  Confidence: {result.confidence}
                </span>
              )}
            </div>
          </div>

          <p style={{ fontSize: "14.5px", color: "#F8FAFC", lineHeight: "1.6", marginBottom: "14px" }}>
            {result.answer || result.error}
          </p>

          {result.sources && result.sources.length > 0 && (
            <div style={{ fontSize: "12px", color: "#94A3B8", borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: "10px" }}>
              <strong>Verified Sources:</strong> {result.sources.join(" · ")}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
