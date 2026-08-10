"use client";

import { useState } from "react";
import { getApiBaseUrl } from "@/config/api";

interface AgentA5NetworkProps {
  tenantId?: string;
  tenantName?: string;
}

export function AgentA5Network({ tenantId = "apex-financial", tenantName = "Apex Financial Solutions" }: AgentA5NetworkProps) {
  const [partnerId, setPartnerId] = useState("Partner_FinCorp");
  const [email, setEmail] = useState("lead.test@example.com");
  const [phone, setPhone] = useState("+919876543210");

  const [broadcastResult, setBroadcastResult] = useState<any>(null);
  const [dedupeResult, setDedupeResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  async function handleBroadcast() {
    setLoading(true);
    try {
      const baseUrl = getApiBaseUrl();
      const res = await fetch(`${baseUrl}/api/v1/agents/a5/broadcast`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tenantId,
          catalog: { version: "v2.4", registrationNumber: "REG-APEX-9981" }
        })
      });
      if (res.ok) {
        setBroadcastResult(await res.json());
      }
    } catch (err) {
      console.error("Error broadcasting catalog truth:", err);
    } finally {
      setLoading(false);
    }
  }

  async function handleCheckDedupe() {
    setLoading(true);
    try {
      const baseUrl = getApiBaseUrl();
      const res = await fetch(`${baseUrl}/api/v1/agents/a5/dedupe`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ partnerId, email, phone })
      });
      if (res.ok) {
        setDedupeResult(await res.json());
      }
    } catch (err) {
      console.error("Error checking dedupe:", err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ padding: "16px 0", maxWidth: "100%", margin: "0 auto", boxSizing: "border-box" }}>
      <div style={{
        background: "rgba(18, 22, 32, 0.85)",
        backdropFilter: "blur(20px)",
        border: "1px solid rgba(255, 255, 255, 0.1)",
        borderRadius: "16px",
        padding: "16px",
        boxShadow: "0 20px 40px rgba(0,0,0,0.5)",
        boxSizing: "border-box",
        width: "100%"
      }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "10px", marginBottom: "20px" }}>
          <div>
            <span style={{
              background: "rgba(14, 165, 233, 0.15)",
              color: "#38BDF8",
              padding: "4px 10px",
              borderRadius: "999px",
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "0.05em"
            }}>
              AGENT A5 — NETWORK-VIEW
            </span>
            <h2 style={{ color: "#F8FAFC", margin: "8px 0 0 0", fontSize: "18px", fontWeight: 700, lineHeight: 1.3 }}>
              Partner Distribution & Multi-Tenant Catalog Broadcast
            </h2>
          </div>
          <span style={{ color: "#94A3B8", fontSize: "12.5px" }}>Tenant: <strong style={{ color: "#38BDF8" }}>{tenantName}</strong></span>
        </div>

        {/* Action 1: Catalog Broadcast */}
        <div style={{ background: "rgba(0,0,0,0.3)", padding: "16px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.08)", marginBottom: "20px" }}>
          <h4 style={{ color: "#38BDF8", fontSize: "14px", margin: "0 0 8px 0" }}>📡 Catalog Truth Broadcast Pipeline</h4>
          <p style={{ color: "#94A3B8", fontSize: "12.5px", margin: "0 0 12px 0" }}>
            Broadcast verified catalog rules (Reg: REG-APEX-9981) to authorized partner networks:
          </p>
          <button
            onClick={handleBroadcast}
            disabled={loading}
            style={{
              background: "linear-gradient(135deg, #0EA5E9, #0284C7)",
              color: "#fff",
              border: "none",
              padding: "10px 16px",
              borderRadius: "8px",
              fontSize: "12.5px",
              fontWeight: 700,
              cursor: "pointer",
              maxWidth: "100%",
              whiteSpace: "normal",
              wordBreak: "break-word"
            }}
          >
            {loading ? "Broadcasting..." : "📡 Broadcast Catalog Truth to Partner Distribution Networks"}
          </button>

          {broadcastResult && (
            <div style={{ marginTop: "12px", background: "rgba(52, 211, 153, 0.1)", border: "1px solid #34D399", borderRadius: "8px", padding: "10px", color: "#34D399", fontSize: "12.5px" }}>
              ✅ {broadcastResult.message} (Version: {broadcastResult.broadcastRecord?.catalogVersion})
            </div>
          )}
        </div>

        {/* Action 2: Cross-Partner Dedupe */}
        <div style={{ background: "rgba(0,0,0,0.3)", padding: "16px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.08)" }}>
          <h4 style={{ color: "#38BDF8", fontSize: "14px", margin: "0 0 8px 0" }}>🔗 Cross-Partner Submission Deduplication Index</h4>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "10px", marginBottom: "12px" }}>
            <input
              type="text"
              value={partnerId}
              onChange={(e) => setPartnerId(e.target.value)}
              placeholder="Partner ID"
              style={{ width: "100%", boxSizing: "border-box", background: "rgba(0,0,0,0.4)", border: "1px solid rgba(255,255,255,0.15)", color: "#fff", padding: "8px", borderRadius: "6px", fontSize: "12px" }}
            />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Lead Email"
              style={{ width: "100%", boxSizing: "border-box", background: "rgba(0,0,0,0.4)", border: "1px solid rgba(255,255,255,0.15)", color: "#fff", padding: "8px", borderRadius: "6px", fontSize: "12px" }}
            />
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Lead Phone"
              style={{ width: "100%", boxSizing: "border-box", background: "rgba(0,0,0,0.4)", border: "1px solid rgba(255,255,255,0.15)", color: "#fff", padding: "8px", borderRadius: "6px", fontSize: "12px" }}
            />
          </div>
          <button
            onClick={handleCheckDedupe}
            disabled={loading}
            style={{
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.2)",
              color: "#fff",
              padding: "8px 16px",
              borderRadius: "6px",
              fontSize: "12.5px",
              fontWeight: 700,
              cursor: "pointer"
            }}
          >
            🔍 Test Submission Deduplication Filter
          </button>

          {dedupeResult && (
            <div style={{
              marginTop: "12px",
              background: dedupeResult.isDuplicate ? "rgba(244, 63, 94, 0.15)" : "rgba(52, 211, 153, 0.12)",
              border: `1px solid ${dedupeResult.isDuplicate ? "#F43F5E" : "#34D399"}`,
              borderRadius: "8px",
              padding: "10px",
              color: dedupeResult.isDuplicate ? "#F43F5E" : "#34D399",
              fontSize: "12.5px"
            }}>
              {dedupeResult.isDuplicate ? "🛑 " : "✅ "} {dedupeResult.reason}
              <div style={{ fontSize: "11px", color: "#94A3B8", marginTop: "4px", fontFamily: "monospace" }}>
                Signature Hash: {dedupeResult.signatureHash}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
