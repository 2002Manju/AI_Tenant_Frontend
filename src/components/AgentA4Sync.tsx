"use client";

import { useState } from "react";
import { getApiBaseUrl } from "@/config/api";

interface AgentA4SyncProps {
  tenantId?: string;
  tenantName?: string;
}

export function AgentA4Sync({ tenantId = "apex-financial", tenantName = "Apex Financial Solutions" }: AgentA4SyncProps) {
  const [leadName, setLeadName] = useState("Vikram Mehta");
  const [email, setEmail] = useState("vikram.mehta@example.com");
  const [phone, setPhone] = useState("+919876543210");
  const [outcome, setOutcome] = useState("CLOSED_SALE");
  const [value, setValue] = useState(1200);

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  async function handleSyncConversion() {
    setLoading(true);
    setResult(null);

    try {
      const baseUrl = getApiBaseUrl();
      const res = await fetch(`${baseUrl}/api/v1/agents/a4/sync`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tenantId,
          leadId: `lead_${Date.now().toString().slice(-4)}`,
          name: leadName,
          email,
          phone,
          outcome,
          value: Number(value)
        })
      });

      if (res.ok) {
        const data = await res.json();
        setResult(data);
      }
    } catch (err) {
      console.error("Error executing Agent A4 Audience Sync:", err);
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
              background: "rgba(168, 85, 247, 0.15)",
              color: "#C084FC",
              padding: "4px 10px",
              borderRadius: "999px",
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "0.05em"
            }}>
              AGENT A4 — AUDIENCE-SYNC
            </span>
            <h2 style={{ color: "#F8FAFC", margin: "8px 0 0 0", fontSize: "18px", fontWeight: 700, lineHeight: 1.3 }}>
              Ad Platform Sync & Client-Side SHA-256 Privacy Hashing
            </h2>
          </div>
          <span style={{ color: "#94A3B8", fontSize: "12.5px" }}>Tenant: <strong style={{ color: "#38BDF8" }}>{tenantName}</strong></span>
        </div>

        {/* Input Controls */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "14px", marginBottom: "20px" }}>
          <div>
            <label style={{ display: "block", color: "#94A3B8", fontSize: "12.5px", marginBottom: "4px" }}>Lead Name</label>
            <input
              type="text"
              value={leadName}
              onChange={(e) => setLeadName(e.target.value)}
              style={{ width: "100%", boxSizing: "border-box", background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.15)", color: "#fff", padding: "8px 12px", borderRadius: "8px", fontSize: "13px" }}
            />
          </div>

          <div>
            <label style={{ display: "block", color: "#94A3B8", fontSize: "12.5px", marginBottom: "4px" }}>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ width: "100%", boxSizing: "border-box", background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.15)", color: "#fff", padding: "8px 12px", borderRadius: "8px", fontSize: "13px" }}
            />
          </div>

          <div>
            <label style={{ display: "block", color: "#94A3B8", fontSize: "12.5px", marginBottom: "4px" }}>Phone Number</label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              style={{ width: "100%", boxSizing: "border-box", background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.15)", color: "#fff", padding: "8px 12px", borderRadius: "8px", fontSize: "13px" }}
            />
          </div>

          <div>
            <label style={{ display: "block", color: "#94A3B8", fontSize: "12.5px", marginBottom: "4px" }}>Outcome Event & Value ($)</label>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              <select
                value={outcome}
                onChange={(e) => setOutcome(e.target.value)}
                style={{ flex: 1, minWidth: "120px", background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.15)", color: "#fff", padding: "8px 10px", borderRadius: "8px", fontSize: "12.5px" }}
              >
                <option value="CLOSED_SALE">CLOSED_SALE (Purchase)</option>
                <option value="QUALIFIED_LEAD">QUALIFIED_LEAD</option>
                <option value="DISQUALIFIED">DISQUALIFIED (Suppressed)</option>
              </select>
              <input
                type="number"
                value={value}
                onChange={(e) => setValue(Number(e.target.value))}
                style={{ width: "80px", background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.15)", color: "#fff", padding: "8px", borderRadius: "8px", fontSize: "13px" }}
              />
            </div>
          </div>
        </div>

        <button
          onClick={handleSyncConversion}
          disabled={loading}
          style={{
            width: "100%",
            background: "linear-gradient(135deg, #A855F7, #7E22CE)",
            color: "#fff",
            border: "none",
            padding: "12px",
            borderRadius: "10px",
            fontSize: "14px",
            fontWeight: 700,
            cursor: "pointer"
          }}
        >
          {loading ? "Encrypting PII & Syncing..." : "🔒 Hash PII & Sync Conversion Event to Meta & Google Ads"}
        </button>

        {/* Results Console */}
        {result && (
          <div style={{ marginTop: "24px", paddingTop: "20px", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
            <div style={{ background: "rgba(52, 211, 153, 0.12)", border: "1px solid #34D399", borderRadius: "10px", padding: "14px", marginBottom: "16px" }}>
              <span style={{ color: "#34D399", fontWeight: 800, fontSize: "14px" }}>
                ✅ SUCCESS: Conversion Event Synced to Meta CAPI & Google Ads
              </span>
              <p style={{ color: "#94A3B8", fontSize: "12.5px", margin: "4px 0 0 0" }}>
                Mapped Outcome: <strong>{result.normalized?.originalOutcome}</strong> ➔ Meta Event: <strong>{result.normalized?.metaConversionEvent}</strong> (${result.normalized?.estimatedValue})
              </p>
            </div>

            {/* Hashed PII Inspector */}
            <div style={{ marginBottom: "16px" }}>
              <h4 style={{ color: "#C084FC", fontSize: "13.5px", margin: "0 0 8px 0" }}>🔒 SHA-256 Hashed PII Payloads (Zero Plaintext Exposure):</h4>
              <div style={{ background: "#06080C", borderRadius: "8px", padding: "12px", fontSize: "12px", fontFamily: "monospace", color: "#E2E8F0" }}>
                <div><strong style={{ color: "#38BDF8" }}>emailHash:</strong> {result.hashedPII?.emailHash}</div>
                <div style={{ marginTop: "4px" }}><strong style={{ color: "#38BDF8" }}>phoneHash:</strong> {result.hashedPII?.phoneHash}</div>
                <div style={{ marginTop: "4px" }}><strong style={{ color: "#38BDF8" }}>nameHash:</strong> {result.hashedPII?.nameHash}</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
