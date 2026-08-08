"use client";

import { useState } from "react";

export function Alerts() {
  const [alerts] = useState([
    { id: "alt-1", severity: "healthy", title: "All System Systems Operational", desc: "No zero-activity alerts detected in the last 24 hours.", timestamp: "10 mins ago" },
    { id: "alt-2", severity: "info", title: "Supabase Database Connection Healthy", desc: "11 RLS tables connected on regional pooler aws-0-ap-northeast-2.", timestamp: "1 hour ago" },
    { id: "alt-3", severity: "info", title: "API Gateway Operational on Port 4000", desc: "Health check endpoint returning 200 OK.", timestamp: "2 hours ago" },
  ]);

  function handleExportCSV() {
    const csvContent = "data:text/csv;charset=utf-8,Tenant ID,Agent,Event Type,Cost USD,Timestamp\n"
      + "test-sales-org,A1: CALL-ASSIST,rag_retrieval,0.002,2026-08-08\n"
      + "test-sales-org,A2: CALL-INTEL,stt_diarization,0.015,2026-08-08\n";
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "platform_metering_export.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  function handleExportJSON() {
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(alerts, null, 2)
    )}`;
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", jsonString);
    downloadAnchor.setAttribute("download", "platform_audit_logs.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  }

  return (
    <div style={{ padding: "0 0 32px 0" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "28px" }}>
        <div>
          <span style={{ fontSize: "11px", fontWeight: "700", color: "#38BDF8", letterSpacing: "0.12em", textTransform: "uppercase" }}>
            SCREENS 8 & 9 · OPERATIONAL ALERTS & EXPORT
          </span>
          <h1 style={{ fontSize: "26px", fontWeight: "800", marginTop: "2px" }}>
            System Alerts & Data Export
          </h1>
        </div>

        <div style={{ display: "flex", gap: "12px" }}>
          <button onClick={handleExportCSV} className="secondary-button" style={{ width: "auto" }}>
            📥 Export Metering CSV
          </button>
          <button onClick={handleExportJSON} className="primary-button">
            📥 Export Audit Log JSON
          </button>
        </div>
      </div>

      <div className="two-column">
        {/* Screen 8: Operational Alerts */}
        <section className="panel">
          <div className="panel-title">
            <div>
              <p className="eyebrow">SCREEN 8 · OPERATIONAL ALERTS</p>
              <h2>Active System Monitoring</h2>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {alerts.map((alt) => (
              <div key={alt.id} style={{ background: "rgba(255,255,255,0.03)", padding: "16px", borderRadius: "10px", borderLeft: "4px solid #34D399" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <strong style={{ fontSize: "14.5px", color: "#F8FAFC" }}>{alt.title}</strong>
                  <span style={{ fontSize: "11px", color: "#64748B" }}>{alt.timestamp}</span>
                </div>
                <p style={{ fontSize: "12.5px", color: "#94A3B8", marginTop: "4px" }}>{alt.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Screen 9: Data Metering Export Details */}
        <section className="panel">
          <div className="panel-title">
            <div>
              <p className="eyebrow">SCREEN 9 · DATA METERING EXPORT</p>
              <h2>Compliance & Audit Downloads</h2>
            </div>
          </div>

          <p style={{ fontSize: "13px", color: "#94A3B8", marginBottom: "20px" }}>
            Download complete billable event logs, cost allocations per tenant, and security audit trails in standard CSV and JSON formats.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ background: "rgba(255,255,255,0.03)", padding: "16px", borderRadius: "10px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <strong style={{ fontSize: "14px", display: "block" }}>Monthly Usage & Metering CSV</strong>
                <span style={{ fontSize: "12px", color: "#94A3B8" }}>Includes event_type, billable_units, estimated_cost_usd</span>
              </div>
              <button onClick={handleExportCSV} className="primary-button" style={{ fontSize: "12px", padding: "6px 12px" }}>
                Download CSV
              </button>
            </div>

            <div style={{ background: "rgba(255,255,255,0.03)", padding: "16px", borderRadius: "10px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <strong style={{ fontSize: "14px", display: "block" }}>Security & RLS Audit Trail JSON</strong>
                <span style={{ fontSize: "12px", color: "#94A3B8" }}>Includes tenant_id scoping logs, login sessions, role checks</span>
              </div>
              <button onClick={handleExportJSON} className="secondary-button" style={{ width: "auto", fontSize: "12px", padding: "6px 12px" }}>
                Download JSON
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
