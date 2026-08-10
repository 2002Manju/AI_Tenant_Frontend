"use client";

import { useState } from "react";

export function Prompts() {
  const [activeVersion, setActiveVersion] = useState("v1.2.0");
  const [selectedAgent, setSelectedAgent] = useState("call_assist");
  const [promptText, setPromptText] = useState(
    `SYSTEM PROMPT — AGENT A1: CALL-ASSIST
Role: You are a grounded sales assistant answering operator queries during live customer calls.
Security Rules:
1. ONLY answer using facts present in the tenant's uploaded catalog_documents.
2. NEVER make prohibited claim promises (e.g. "100% return guaranteed", "zero risk").
3. Always include the catalog_registration_number in response metadata.`
  );

  const [versions, setVersions] = useState([
    { version: "v1.2.0", status: "Active", createdAt: "Today, 14:20", author: "Platform Admin", notes: "Added strict catalog registration number assertion" },
    { version: "v1.1.0", status: "Archived", createdAt: "Yesterday", author: "Platform Admin", notes: "Added prohibited claim suppression keywords" },
    { version: "v1.0.0", status: "Archived", createdAt: "3 days ago", author: "Platform Admin", notes: "Initial baseline A1 system prompt" },
  ]);

  function handleRollback(v: string) {
    setActiveVersion(v);
    alert(`Successfully rolled back Agent system prompt to version ${v}!`);
  }

  return (
    <div style={{ padding: "0 0 32px 0" }}>
      {/* Header */}
      <div style={{ marginBottom: "28px" }}>
        <span style={{ fontSize: "11px", fontWeight: "700", color: "#38BDF8", letterSpacing: "0.12em", textTransform: "uppercase" }}>
          SCREENS 6 & 7 · QUALITY REVIEW & PROMPT VERSIONING
        </span>
        <h1 style={{ fontSize: "26px", fontWeight: "800", marginTop: "2px" }}>
          Compliance Quality & System Prompt Rollback
        </h1>
      </div>

      {/* Top Metrics */}
      <div className="metric-grid">
        <article className="metric">
          <p>Compliance Quality Score</p>
          <strong style={{ color: "#10B981" }}>98.4%</strong>
          <span>Prohibited claim suppression active</span>
        </article>
        <article className="metric">
          <p>Active Prompt Version</p>
          <strong style={{ color: "#38BDF8" }}>{activeVersion}</strong>
          <span>Deployed across 5 Agents</span>
        </article>
        <article className="metric">
          <p>Claim Violations Intercepted</p>
          <strong style={{ color: "#F59E0B" }}>0</strong>
          <span>100% adherence rate</span>
        </article>
      </div>

      <div className="two-column">
        {/* Screen 6: Prompt Editor & Live System Prompt */}
        <section className="panel" style={{ width: "100%", boxSizing: "border-box" }}>
          <div className="panel-title" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-start", gap: "10px", marginBottom: "16px" }}>
            <div>
              <p className="eyebrow">SCREEN 6 · SYSTEM PROMPT TEMPLATE</p>
              <h2 style={{ fontSize: "16px", fontWeight: 700, margin: "4px 0 0 0" }}>Live Agent System Prompt ({activeVersion})</h2>
            </div>
            <select
              value={selectedAgent}
              onChange={(e) => setSelectedAgent(e.target.value)}
              style={{ padding: "8px 12px", background: "#0A0C10", border: "1px solid rgba(255,255,255,0.2)", borderRadius: "8px", color: "white", fontSize: "13px", fontWeight: 600, width: "100%", maxWidth: "240px", boxSizing: "border-box" }}
            >
              <option value="call_assist">A1: CALL-ASSIST</option>
              <option value="call_intel">A2: CALL-INTEL</option>
              <option value="reactivate">A3: REACTIVATE</option>
            </select>
          </div>

          <textarea
            rows={10}
            value={promptText}
            onChange={(e) => setPromptText(e.target.value)}
            style={{ width: "100%", boxSizing: "border-box", padding: "14px", background: "#0A0C10", border: "1px solid rgba(255,255,255,0.12)", borderRadius: "10px", color: "#38BDF8", fontFamily: "monospace", fontSize: "12.5px", marginBottom: "16px" }}
          />

          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <button className="primary-button" onClick={() => alert("Published new prompt version v1.3.0!")}>
              Publish & Deploy Version v1.3.0
            </button>
          </div>
        </section>

        {/* Screen 7: Prompt Version History & 1-Click Rollback */}
        <section className="panel">
          <div className="panel-title">
            <div>
              <p className="eyebrow">SCREEN 7 · VERSION HISTORY & ROLLBACK</p>
              <h2>Audit Log & 1-Click Rollback</h2>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {versions.map((v) => (
              <div key={v.version} style={{ background: "rgba(255,255,255,0.03)", padding: "14px", borderRadius: "10px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                    <strong style={{ fontSize: "14px", color: "#F8FAFC" }}>{v.version}</strong>
                    <span style={{ fontSize: "10px", background: v.version === activeVersion ? "rgba(16,185,129,0.15)" : "rgba(255,255,255,0.06)", color: v.version === activeVersion ? "#34D399" : "#94A3B8", padding: "2px 6px", borderRadius: "4px", fontWeight: "700" }}>
                      {v.version === activeVersion ? "ACTIVE" : "ARCHIVED"}
                    </span>
                  </div>
                  <span style={{ fontSize: "12px", color: "#94A3B8", marginTop: "2px", display: "block" }}>{v.notes}</span>
                  <small style={{ fontSize: "11px", color: "#64748B" }}>{v.author} · {v.createdAt}</small>
                </div>

                {v.version !== activeVersion && (
                  <button
                    onClick={() => handleRollback(v.version)}
                    className="secondary-button"
                    style={{ width: "auto", fontSize: "12px", padding: "6px 12px" }}
                  >
                    ↺ Rollback
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
