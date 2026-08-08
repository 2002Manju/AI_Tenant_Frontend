"use client";

import { useState, useEffect } from "react";
import { getApiBaseUrl } from "@/config/api";

interface AgentA3ReactivateProps {
  tenantId?: string;
  tenantName?: string;
}

export function AgentA3Reactivate({ tenantId = "apex-financial", tenantName = "Apex Financial Solutions" }: AgentA3ReactivateProps) {
  const [leads, setLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [importText, setImportText] = useState<string>("");
  const [replyText, setReplyText] = useState<string>("I want to talk to an advisor tomorrow");
  const [selectedLeadId, setSelectedLeadId] = useState<string>("");
  const [importFeedback, setImportFeedback] = useState<any>(null);
  const [alertBanner, setAlertBanner] = useState<any>(null);

  useEffect(() => {
    fetchLeads();
  }, []);

  async function fetchLeads() {
    try {
      const baseUrl = getApiBaseUrl();
      const res = await fetch(`${baseUrl}/api/v1/agents/a3/leads`);
      if (res.ok) {
        const data = await res.json();
        setLeads(data.leads || []);
        if (data.leads?.length > 0 && !selectedLeadId) {
          setSelectedLeadId(data.leads[0].leadId);
        }
      }
    } catch (err) {
      console.error("Error fetching Agent A3 leads:", err);
    }
  }

  async function handleImportLeads() {
    if (!importText.trim()) return;
    setLoading(true);
    setImportFeedback(null);
    try {
      const lines = importText.split("\n").filter(l => l.trim().length > 0);
      const leadList = lines.map((l, idx) => {
        const parts = l.split(",");
        return {
          name: parts[0]?.trim() || `Lead ${idx + 1}`,
          email: parts[1]?.trim() || `lead_${idx}@example.com`,
          phone: parts[2]?.trim() || `+91980000000${idx}`
        };
      });

      const baseUrl = getApiBaseUrl();
      const res = await fetch(`${baseUrl}/api/v1/agents/a3/import`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tenantId, leadList })
      });

      if (res.ok) {
        const data = await res.json();
        setImportFeedback(data.importSummary);
        setImportText("");
        await fetchLeads();
      }
    } catch (err) {
      console.error("Error importing leads:", err);
    } finally {
      setLoading(false);
    }
  }

  async function handleSimulateReply(leadId: string) {
    setLoading(true);
    setAlertBanner(null);

    try {
      const baseUrl = getApiBaseUrl();
      const res = await fetch(`${baseUrl}/api/v1/agents/a3/reply`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          leadId,
          replyText
        })
      });

      if (res.ok) {
        const data = await res.json();
        setAlertBanner(data);
        await fetchLeads();
      }
    } catch (err) {
      console.error("Error triggering reply interrupt:", err);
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
              background: "rgba(251, 191, 36, 0.15)",
              color: "#FBBF24",
              padding: "4px 10px",
              borderRadius: "999px",
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "0.05em"
            }}>
              AGENT A3 — REACTIVATE
            </span>
            <h2 style={{ color: "#F8FAFC", margin: "8px 0 0 0", fontSize: "20px", fontWeight: 700 }}>
              Outbound Lead Sequences & Parallel Reply Interrupt Console
            </h2>
          </div>
          <span style={{ color: "#94A3B8", fontSize: "13px" }}>Tenant: <strong style={{ color: "#38BDF8" }}>{tenantName}</strong></span>
        </div>

        {/* Lead Import Section */}
        <div style={{ marginBottom: "24px", background: "rgba(0,0,0,0.3)", padding: "16px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.08)" }}>
          <h4 style={{ color: "#38BDF8", fontSize: "14px", margin: "0 0 8px 0" }}>📥 Batch Lead Importer & Pre-Send Suppression</h4>
          <p style={{ color: "#94A3B8", fontSize: "12.5px", margin: "0 0 10px 0" }}>
            Paste lead contacts below (Format: <code>Name, Email, Phone</code> per line):
          </p>
          <textarea
            rows={2}
            placeholder="Suresh Kumar, suresh@example.com, +919988112233"
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            style={{
              width: "100%",
              background: "rgba(0,0,0,0.4)",
              border: "1px solid rgba(255,255,255,0.15)",
              color: "#fff",
              padding: "10px",
              borderRadius: "8px",
              fontSize: "13px",
              marginBottom: "10px"
            }}
          />
          <button
            onClick={handleImportLeads}
            disabled={loading}
            style={{
              background: "linear-gradient(135deg, #3B82F6, #2563EB)",
              color: "#fff",
              border: "none",
              padding: "8px 16px",
              borderRadius: "8px",
              fontSize: "13px",
              fontWeight: 700,
              cursor: "pointer"
            }}
          >
            {loading ? "Processing Import..." : "📥 Import Leads & Run Pre-Send Suppression Check"}
          </button>

          {importFeedback && (
            <div style={{
              marginTop: "12px",
              background: importFeedback.imported > 0 ? "rgba(52, 211, 153, 0.12)" : "rgba(244, 63, 94, 0.12)",
              border: `1px solid ${importFeedback.imported > 0 ? "#34D399" : "#F43F5E"}`,
              borderRadius: "8px",
              padding: "10px",
              color: importFeedback.imported > 0 ? "#34D399" : "#F43F5E",
              fontSize: "12.5px"
            }}>
              {importFeedback.imported > 0 ? "✅ " : "⚠️ "}
              Imported {importFeedback.imported} new lead(s). (Duplicates Suppressed: {importFeedback.duplicates}, Invalid: {importFeedback.invalid})
            </div>
          )}
        </div>

        {/* Live Parallel Interrupt Alert Banner */}
        {alertBanner && (
          <div style={{
            background: "rgba(244, 63, 94, 0.15)",
            border: "1px solid #F43F5E",
            borderRadius: "12px",
            padding: "16px",
            marginBottom: "24px"
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ color: "#F43F5E", fontWeight: 800, fontSize: "14px" }}>
                ⚡ PARALLEL REPLY INTERRUPT SUCCESS (Latency: {alertBanner.latencyMs}ms &lt; 60s)
              </span>
              <span style={{ background: "#F43F5E", color: "#0A0C10", padding: "2px 10px", borderRadius: "999px", fontWeight: 800, fontSize: "11px" }}>
                SEQUENCE PAUSED
              </span>
            </div>
            <p style={{ color: "#FFF", fontSize: "13.5px", margin: "8px 0 4px 0", fontWeight: 600 }}>
              Lead <strong>{alertBanner.leadName}</strong> replied: "{alertBanner.replyText}"
            </p>
            <p style={{ color: "#94A3B8", fontSize: "12px", margin: 0 }}>
              Automated campaign sequence instantly HALTED. Urgent task assigned to Sales Operator for immediate call takeover!
            </p>
          </div>
        )}

        {/* Custom Lead Reply Simulation Box */}
        <div style={{ marginBottom: "20px", background: "rgba(244, 63, 94, 0.08)", border: "1px solid rgba(244, 63, 94, 0.2)", borderRadius: "12px", padding: "14px" }}>
          <h4 style={{ color: "#F43F5E", fontSize: "13.5px", margin: "0 0 6px 0" }}>⚡ Custom Lead Reply Simulator (Test &lt;60s Parallel Interrupt)</h4>
          <p style={{ color: "#94A3B8", fontSize: "12px", margin: "0 0 10px 0" }}>
            Type any custom response text below to test how the AI instantly detects the reply and pauses the campaign:
          </p>
          <div style={{ display: "flex", gap: "8px" }}>
            <input
              type="text"
              placeholder="e.g. Please call me now on +919876543210, I want to sign up today!"
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              style={{
                flex: 1,
                background: "rgba(0,0,0,0.4)",
                border: "1px solid rgba(255,255,255,0.15)",
                color: "#fff",
                padding: "8px 12px",
                borderRadius: "8px",
                fontSize: "13px"
              }}
            />
          </div>
        </div>

        {/* Campaign Leads Table */}
        <div>
          <h4 style={{ color: "#38BDF8", fontSize: "14px", margin: "0 0 10px 0" }}>📋 Active Campaign Lead Sequences:</h4>
          <div style={{ background: "#06080C", borderRadius: "10px", padding: "12px", overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", color: "#E2E8F0", fontSize: "13px" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.1)", textAlign: "left", color: "#94A3B8" }}>
                  <th style={{ padding: "8px" }}>Lead Name</th>
                  <th style={{ padding: "8px" }}>Phone / Email</th>
                  <th style={{ padding: "8px" }}>Sequence Step</th>
                  <th style={{ padding: "8px" }}>Status</th>
                  <th style={{ padding: "8px" }}>Action (Simulate Reply)</th>
                </tr>
              </thead>
              <tbody>
                {leads.map((l) => (
                  <tr key={l.leadId} style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                    <td style={{ padding: "10px 8px", fontWeight: 600, color: "#FFF" }}>{l.name}</td>
                    <td style={{ padding: "10px 8px", color: "#94A3B8" }}>{l.phone || l.email}</td>
                    <td style={{ padding: "10px 8px" }}>
                      <span style={{ background: "rgba(56, 189, 248, 0.15)", color: "#38BDF8", padding: "2px 8px", borderRadius: "4px", fontSize: "11px" }}>
                        Day {l.sequenceDay} Follow-up
                      </span>
                    </td>
                    <td style={{ padding: "10px 8px" }}>
                      {l.status === "HOT_REPLY_INTERRUPTED" ? (
                        <span style={{ color: "#F43F5E", fontWeight: 700 }}>🛑 PAUSED (Hot Reply)</span>
                      ) : (
                        <span style={{ color: "#34D399", fontWeight: 700 }}>▶️ ACTIVE RUNNING</span>
                      )}
                    </td>
                    <td style={{ padding: "10px 8px" }}>
                      {l.status !== "HOT_REPLY_INTERRUPTED" && (
                        <button
                          onClick={() => handleSimulateReply(l.leadId)}
                          style={{
                            background: "rgba(244, 63, 94, 0.2)",
                            border: "1px solid #F43F5E",
                            color: "#F43F5E",
                            padding: "4px 10px",
                            borderRadius: "6px",
                            fontSize: "11px",
                            fontWeight: 700,
                            cursor: "pointer"
                          }}
                        >
                          💬 Simulate Lead Reply
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
