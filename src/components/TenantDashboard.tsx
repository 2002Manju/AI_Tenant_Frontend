"use client";

import { useState } from "react";
import { AgentA1Assist } from "./AgentA1Assist";
import { AgentA2Intel } from "./AgentA2Intel";
import { AgentA3Reactivate } from "./AgentA3Reactivate";
import { AgentA4Sync } from "./AgentA4Sync";
import { AgentA5Network } from "./AgentA5Network";

interface TenantDashboardProps {
  user: any;
  onLogout: () => void;
}

export function TenantDashboard({ user, onLogout }: TenantDashboardProps) {
  const role = user?.role || "operator";
  const roleName = role.replace("_", " ").toUpperCase();

  const [activeTab, setActiveTab] = useState<"dashboard" | "intel" | "reactivate" | "audience_sync" | "network_view" | "flags" | "team">("dashboard");

  // Reviewer Flag Resolution State
  const [flags, setFlags] = useState([
    { id: "flag-101", callId: "call-9921", reason: "Prohibited claim mention detected: '100% return'", score: 45, status: "pending", slaTimer: "14 mins remaining" },
    { id: "flag-102", callId: "call-9928", reason: "Missing catalog registration number assertion", score: 62, status: "pending", slaTimer: "42 mins remaining" },
  ]);

  function handleResolveFlag(flagId: string, action: string) {
    setFlags((prev) => prev.filter((f) => f.id !== flagId));
    alert(`Policy flag ${flagId} marked as ${action}!`);
  }

  return (
    <div className="shell">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark">A</span>
          <span>
            agent<span className="brand-light">tenant</span>
          </span>
        </div>

        <p className="workspace-label">{user?.tenantName || "Acme Sales Org"}</p>
        <nav>
          <a
            className={`nav-item ${activeTab === "dashboard" ? "active" : ""}`}
            href="#"
            onClick={(e) => { e.preventDefault(); setActiveTab("dashboard"); }}
          >
            <span>DB</span>Dashboard
          </a>
          <a
            className={`nav-item ${activeTab === "intel" ? "active" : ""}`}
            href="#"
            onClick={(e) => { e.preventDefault(); setActiveTab("intel"); }}
          >
            <span>🎙️</span>Call Intel (Agent A2)
          </a>
          <a
            className={`nav-item ${activeTab === "reactivate" ? "active" : ""}`}
            href="#"
            onClick={(e) => { e.preventDefault(); setActiveTab("reactivate"); }}
          >
            <span>📣</span>Outbound Sequences (Agent A3)
          </a>
          <a
            className={`nav-item ${activeTab === "audience_sync" ? "active" : ""}`}
            href="#"
            onClick={(e) => { e.preventDefault(); setActiveTab("audience_sync"); }}
          >
            <span>🎯</span>Audience Sync (Agent A4)
          </a>
          <a
            className={`nav-item ${activeTab === "network_view" ? "active" : ""}`}
            href="#"
            onClick={(e) => { e.preventDefault(); setActiveTab("network_view"); }}
          >
            <span>🌐</span>Network View (Agent A5)
          </a>
          {role === "reviewer" && (
            <a
              className={`nav-item ${activeTab === "flags" ? "active" : ""}`}
              href="#"
              onClick={(e) => { e.preventDefault(); setActiveTab("flags"); }}
            >
              <span>FG</span>Policy Flags <b>{flags.length}</b>
            </a>
          )}
          {(role === "tenant_admin" || role === "unit_manager") && (
            <a
              className={`nav-item ${activeTab === "team" ? "active" : ""}`}
              href="#"
              onClick={(e) => { e.preventDefault(); setActiveTab("team"); }}
            >
              <span>TM</span>Team Scope
            </a>
          )}
        </nav>

        <div className="sidebar-footer">
          <span className="avatar">{user?.name ? user.name.charAt(0) : "U"}</span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <strong style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", display: "block" }}>{user?.name || "Tenant User"}</strong>
            <small style={{ color: "#38BDF8" }}>{roleName}</small>
          </div>
          <button onClick={onLogout} style={{ background: "rgba(244,63,94,0.15)", border: "1px solid rgba(244,63,94,0.3)", color: "#F43F5E", borderRadius: "6px", padding: "4px 8px", fontSize: "11px", cursor: "pointer" }}>
            Exit
          </button>
        </div>
      </aside>

      {/* Main Role-Scoped Workspace View */}
      <section className="content">
        <header className="topbar">
          <div>
            <p className="eyebrow">{user?.tenantName || "Acme Sales Org"} · SCOPED ROLE WORKSPACE</p>
            <h1>{roleName} CONSOLE {activeTab !== "dashboard" && `· ${activeTab.toUpperCase()}`}</h1>
          </div>
          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <span style={{ fontSize: "12px", background: "rgba(56,189,248,0.15)", color: "#38BDF8", padding: "6px 12px", borderRadius: "99px", fontWeight: "700" }}>
              Role: {roleName}
            </span>
            <button
              onClick={onLogout}
              style={{
                background: "rgba(244,63,94,0.15)",
                border: "1px solid rgba(244,63,94,0.4)",
                color: "#F43F5E",
                borderRadius: "8px",
                padding: "8px 14px",
                fontSize: "12.5px",
                fontWeight: "700",
                cursor: "pointer"
              }}
            >
              🚪 Logout
            </button>
          </div>
        </header>

        {/* TAB 1: MAIN DASHBOARD */}
        {activeTab === "dashboard" && (
          <>
            {/* ROLE 1: TENANT ADMIN */}
            {role === "tenant_admin" && (
              <div>
                <section className="welcome-card">
                  <div>
                    <span className="phase-pill">TENANT ORGANIZATION CONSOLE</span>
                    <h2>Manage your organization & staff.</h2>
                    <p>Configured for {user?.tenantName || "Acme Sales Org"}. Scoped read/write access to child units & team accounts.</p>
                  </div>
                </section>

                <div className="metric-grid">
                  <article className="metric"><p>Child Units</p><strong>3</strong><span>Active branches</span></article>
                  <article className="metric"><p>Staff Accounts</p><strong>12</strong><span>Operators & Managers</span></article>
                  <article className="metric"><p>Monthly AI Calls</p><strong>1,420</strong><span>Metered events</span></article>
                </div>
              </div>
            )}

            {/* ROLE 2: UNIT MANAGER */}
            {role === "manager" && (
              <div>
                <section className="welcome-card">
                  <div>
                    <span className="phase-pill">UNIT SCOPE CONSOLE</span>
                    <h2>Branch Performance & Operator Analytics</h2>
                    <p>Showing metrics ONLY for your assigned office unit scope. Cross-unit data is restricted.</p>
                  </div>
                </section>

                <div className="metric-grid">
                  <article className="metric"><p>Unit Calls Today</p><strong>84</strong><span>Branch calls</span></article>
                  <article className="metric"><p>Avg Call Score</p><strong style={{ color: "#34D399" }}>88%</strong><span>Target &gt;80%</span></article>
                  <article className="metric"><p>Operators On Shift</p><strong>6</strong><span>Active live assist</span></article>
                </div>
              </div>
            )}

            {/* ROLE 3: COMPLIANCE REVIEWER MAIN DASHBOARD */}
            {role === "reviewer" && (
              <div>
                <section className="welcome-card">
                  <div>
                    <span className="phase-pill">COMPLIANCE REVIEWER CONSOLE</span>
                    <h2>Quality Assurance & Policy Oversight</h2>
                    <p>Review calls flagged for prohibited claims. Resolve flags within SLA window.</p>
                  </div>
                </section>

                <div className="metric-grid">
                  <article className="metric"><p>Pending Flags</p><strong style={{ color: "#F43F5E" }}>{flags.length}</strong><span>SLA Review Required</span></article>
                  <article className="metric"><p>Reviewed Today</p><strong style={{ color: "#34D399" }}>18</strong><span>Completed audits</span></article>
                  <article className="metric"><p>Compliance Adherence</p><strong style={{ color: "#38BDF8" }}>98.4%</strong><span>Org-wide score</span></article>
                </div>
              </div>
            )}

            {/* ROLE 4: SALES OPERATOR */}
            {role === "operator" && (
              <div>
                <section className="welcome-card">
                  <div>
                    <span className="phase-pill">OPERATOR ASSIST CONSOLE</span>
                    <h2>Live Call Q&A & Performance Scorecard</h2>
                    <p>Agent A1 live grounded assistance active. Ask catalog questions during customer calls.</p>
                  </div>
                </section>

                <div className="metric-grid" style={{ marginBottom: "24px" }}>
                  <article className="metric"><p>Calls Completed</p><strong>24</strong><span>Today</span></article>
                  <article className="metric"><p>My Adherence Score</p><strong style={{ color: "#34D399" }}>96%</strong><span>Top Tier</span></article>
                  <article className="metric"><p>Agent A1 Assists</p><strong>18</strong><span>Q&A Lookups</span></article>
                </div>

                {/* Agent A1 Live Operator Q&A Console */}
                <AgentA1Assist tenantId={user?.tenantId || "test-sales-org"} />

                {/* Agent A2 Call Intel & Compliance Scoring Console */}
                <div style={{ marginTop: "32px" }}>
                  <AgentA2Intel tenantId={user?.tenantId || "apex-financial"} tenantName={user?.tenantName || "Apex Financial Solutions"} />
                </div>
              </div>
            )}
          </>
        )}

        {/* TAB 2: AGENT A2 CALL INTEL */}
        {activeTab === "intel" && (
          <AgentA2Intel tenantId={user?.tenantId || "apex-financial"} tenantName={user?.tenantName || "Apex Financial Solutions"} />
        )}

        {/* TAB 3: AGENT A3 OUTBOUND REACTIVATE */}
        {activeTab === "reactivate" && (
          <AgentA3Reactivate tenantId={user?.tenantId || "apex-financial"} tenantName={user?.tenantName || "Apex Financial Solutions"} />
        )}

        {/* TAB 4: AGENT A4 AUDIENCE SYNC */}
        {activeTab === "audience_sync" && (
          <AgentA4Sync tenantId={user?.tenantId || "apex-financial"} tenantName={user?.tenantName || "Apex Financial Solutions"} />
        )}

        {/* TAB 5: AGENT A5 NETWORK VIEW */}
        {activeTab === "network_view" && (
          <AgentA5Network tenantId={user?.tenantId || "apex-financial"} tenantName={user?.tenantName || "Apex Financial Solutions"} />
        )}

        {/* TAB 2: POLICY FLAGS QUEUE (FOR REVIEWER) */}
        {activeTab === "flags" && (
          <div className="panel">
            <h3 style={{ fontSize: "18px", marginBottom: "16px" }}>Pending Flag Review Queue ({flags.length})</h3>
            {flags.length === 0 ? (
              <div style={{ padding: "32px", textAlign: "center", background: "rgba(16,185,129,0.05)", border: "1px dashed rgba(16,185,129,0.2)", borderRadius: "12px" }}>
                <span style={{ fontSize: "28px", display: "block", marginBottom: "8px" }}>🎉</span>
                <strong style={{ color: "#34D399", fontSize: "16px", display: "block" }}>All Policy Flags Resolved!</strong>
                <p style={{ fontSize: "13px", color: "#94A3B8", marginTop: "4px" }}>There are no pending review items in your SLA queue.</p>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                {flags.map((f) => (
                  <div key={f.id} style={{ background: "rgba(255,255,255,0.03)", padding: "18px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.08)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <div style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "6px" }}>
                        <strong style={{ fontSize: "15px", color: "#F43F5E" }}>{f.callId}</strong>
                        <span style={{ fontSize: "11px", background: "rgba(244,63,94,0.15)", color: "#F43F5E", padding: "2px 8px", borderRadius: "4px", fontWeight: "700" }}>
                          Score: {f.score}%
                        </span>
                      </div>
                      <p style={{ fontSize: "13.5px", color: "#F8FAFC", marginBottom: "4px" }}>{f.reason}</p>
                      <small style={{ color: "#FBBF24", fontSize: "11.5px", fontWeight: "600" }}>⏰ SLA: {f.slaTimer}</small>
                    </div>
                    <div style={{ display: "flex", gap: "10px" }}>
                      <button onClick={() => handleResolveFlag(f.id, "Approved / Resolved")} className="primary-button" style={{ fontSize: "12.5px", padding: "8px 16px" }}>
                        Approve
                      </button>
                      <button onClick={() => handleResolveFlag(f.id, "Escalated")} className="secondary-button" style={{ width: "auto", fontSize: "12.5px", padding: "8px 16px" }}>
                        Escalate
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: TEAM SCOPE */}
        {activeTab === "team" && (
          <div className="panel">
            <h3 style={{ fontSize: "18px", marginBottom: "16px" }}>Assigned Team Scope & Staff Accounts</h3>
            <p style={{ fontSize: "13px", color: "#94A3B8" }}>
              Displaying all operators and managers under your assigned tenant organizational unit.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
