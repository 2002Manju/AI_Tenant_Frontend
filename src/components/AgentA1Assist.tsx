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
    <div style={{ background: "var(--bg-card)", border: "1px solid var(--bg-card-border)", borderRadius: "16px", padding: "24px", marginBottom: "28px", boxShadow: "0 4px 14px rgba(0,0,0,0.03)" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
        <div>
          <span style={{ fontSize: "10px", fontWeight: "700", color: "#0284C7", letterSpacing: "0.12em", textTransform: "uppercase" }}>
            AGENT A1 · LIVE GROUNDED CALL ASSIST
          </span>
          <h2 style={{ fontSize: "20px", fontWeight: "800", marginTop: "2px", color: "var(--text-main)" }}>
            Real-Time Operator Q&amp;A Search
          </h2>
        </div>
        <span style={{ fontSize: "11px", background: "#ECFDF5", color: "#059669", border: "1px solid #A7F3D0", padding: "4px 10px", borderRadius: "99px", fontWeight: "700" }}>
          Target Latency &lt;1.3s
        </span>
      </div>

      {/* Quick Prompt Chips */}
      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "16px" }}>
        <span style={{ fontSize: "12px", color: "var(--text-muted)", alignSelf: "center", fontWeight: 600 }}>Sample Queries:</span>
        {sampleQueries.map((sq, i) => (
          <button
            key={i}
            onClick={() => { setQueryText(sq); handleSearch(sq); }}
            style={{ background: "var(--bg-dark)", border: "1px solid var(--bg-card-border)", color: "var(--text-main)", padding: "4px 12px", borderRadius: "99px", fontSize: "12px", cursor: "pointer", fontWeight: 500 }}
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
          style={{ flex: 1, padding: "12px 16px", background: "var(--bg-card)", border: "1px solid var(--bg-card-border)", borderRadius: "10px", color: "var(--text-main)", fontSize: "14px" }}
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
        <div style={{ background: result.blocked ? "#FFF1F2" : "#EFF6FF", border: result.blocked ? "1px solid #FECDD3" : "1px solid #BAE6FD", borderRadius: "12px", padding: "20px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
            <strong style={{ fontSize: "13px", color: result.blocked ? "#E11D48" : "#0284C7" }}>
              {result.blocked ? "🚫 PROHIBITED CLAIM INTERCEPTED" : "✅ VERIFIED FACTUAL ANSWER"}
            </strong>
            <div style={{ display: "flex", gap: "10px" }}>
              {result.latencyMs && (
                <span style={{ fontSize: "11px", color: "#059669", background: "#ECFDF5", padding: "2px 8px", borderRadius: "4px", fontWeight: 700 }}>
                  ⚡ {result.latencyMs} ms
                </span>
              )}
              {result.confidence && (
                <span style={{ fontSize: "11px", color: "#D97706", background: "#FEF3C7", padding: "2px 8px", borderRadius: "4px", fontWeight: 700 }}>
                  Confidence: {result.confidence}
                </span>
              )}
            </div>
          </div>

          <p style={{ fontSize: "14.5px", color: "var(--text-main)", lineHeight: "1.6", marginBottom: "14px", fontWeight: 500 }}>
            {result.answer || result.error}
          </p>

          {result.sources && result.sources.length > 0 && (
            <div style={{ fontSize: "12px", color: "var(--text-muted)", borderTop: "1px solid var(--bg-card-border)", paddingTop: "10px" }}>
              <strong>Verified Sources:</strong> {result.sources.join(" · ")}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
