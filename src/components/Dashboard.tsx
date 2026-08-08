"use client";

import { useState, useEffect } from "react";
import { agents } from "../shared/platform";
import { Wizard } from "./Wizard";

interface DashboardProps {
  user: any;
  onLogout: () => void;
}

export function Dashboard({ user, onLogout }: DashboardProps) {
  const [tenants, setTenants] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showWizard, setShowWizard] = useState(false);

  useEffect(() => {
    fetchTenants();
  }, []);

  async function fetchTenants() {
    try {
      const res = await fetch("http://localhost:4000/api/v1/tenants");
      const data = await res.json();
      if (data.success) {
        setTenants(data.tenants || []);
      }
    } catch (err) {
      console.error("Error connecting to backend API:", err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark">A</span>
          <span>
            agent<span className="brand-light">platform</span>
          </span>
        </div>

        <p className="workspace-label">WORKSPACE</p>
        <nav>
          <a className="nav-item active" href="#overview">
            <span>OV</span>Overview
          </a>
          <a className="nav-item" href="#tenants">
            <span>TN</span>Tenants
          </a>
          <a className="nav-item" href="#agents">
            <span>AG</span>Agents
          </a>
          <a className="nav-item" href="#catalog">
            <span>CA</span>Catalog
          </a>
          <a className="nav-item" href="#usage">
            <span>US</span>Usage
          </a>
        </nav>

        <p className="workspace-label lower-label">OPERATIONS</p>
        <nav>
          <a className="nav-item" href="#alerts">
            <span>AL</span>Alerts <b>0</b>
          </a>
          <a className="nav-item" href="#settings">
            <span>SE</span>Settings
          </a>
        </nav>

        <div className="sidebar-footer">
          <span className="avatar">{user?.name ? user.name.charAt(0) : "M"}</span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <strong style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", display: "block" }}>{user?.name || "Manju"}</strong>
            <small style={{ textTransform: "capitalize" }}>{user?.role ? user.role.replace("_", " ") : "Platform Admin"}</small>
          </div>
          <button
            onClick={onLogout}
            title="Sign Out"
            style={{
              background: "rgba(244, 63, 94, 0.15)",
              border: "1px solid rgba(244, 63, 94, 0.3)",
              color: "#F43F5E",
              borderRadius: "6px",
              padding: "4px 8px",
              fontSize: "11px",
              cursor: "pointer"
            }}
          >
            Exit
          </button>
        </div>
      </aside>

      <section className="content" id="overview">
        <header className="topbar">
          <div>
            <p className="eyebrow">PLATFORM ADMINISTRATION</p>
            <h1>Welcome back, {user?.name || "Manju"}.</h1>
          </div>
          <button className="primary-button" onClick={() => setShowWizard(true)}>
            + Launch 8-Step Provisioning Wizard
          </button>
        </header>

        <section className="welcome-card">
          <div>
            <span className="phase-pill">MVP — FOUNDATION & WIZARD LIVE</span>
            <h2>Connected to PostgreSQL Supabase Database.</h2>
            <p>
              Signed in as <strong style={{ color: "#38BDF8" }}>{user?.role || "platform_admin"}</strong>. Step 7 Benchmark Sign-Off Gate active.
            </p>
          </div>
          <div className="progress-block">
            <div className="progress-heading">
              <span>Foundation & Wizard Progress</span>
              <strong>28%</strong>
            </div>
            <div className="progress-track">
              <span style={{ width: "28%" }} />
            </div>
            <small>Database schema, API & 8-step wizard active</small>
          </div>
        </section>

        <section className="metric-grid" aria-label="Platform metrics">
          <article className="metric">
            <p>Active Tenants</p>
            <strong>{loading ? "..." : tenants.length}</strong>
            <span>Live in Supabase DB</span>
          </article>
          <article className="metric">
            <p>Agents Configured</p>
            <strong>
              0 <em>/ 5</em>
            </strong>
            <span>Start with A1 and A2</span>
          </article>
          <article className="metric">
            <p>Backend Status</p>
            <strong className="healthy">Port 4000</strong>
            <span className="healthy">PostgreSQL Connected</span>
          </article>
          <article className="metric">
            <p>Open Alerts</p>
            <strong className="healthy">0</strong>
            <span className="healthy">All Systems Clear</span>
          </article>
        </section>

        {/* Launch Guided Provisioning Wizard */}
        {showWizard && (
          <Wizard
            onClose={() => setShowWizard(false)}
            onSuccess={() => {
              fetchTenants();
              setShowWizard(false);
            }}
          />
        )}

        <div className="two-column">
          <section className="panel" id="tenants">
            <div className="panel-title">
              <div>
                <p className="eyebrow">LIVE TENANTS IN DATABASE</p>
                <h2>Provisioned Tenant Directory</h2>
              </div>
            </div>
            {tenants.length === 0 ? (
              <p style={{ fontSize: "13px", color: "#94A3B8" }}>No tenants provisioned yet. Click "+ Launch 8-Step Provisioning Wizard" to deploy your first tenant!</p>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {tenants.map((t) => (
                  <div key={t.id} style={{ background: "rgba(255,255,255,0.03)", padding: "12px 16px", borderRadius: "8px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <strong style={{ fontSize: "14px", display: "block" }}>{t.name}</strong>
                      <span style={{ fontSize: "12px", color: "#38BDF8" }}>slug: {t.slug}</span>
                    </div>
                    <span style={{ fontSize: "11px", background: "rgba(16,185,129,0.15)", color: "#34D399", padding: "4px 8px", borderRadius: "99px" }}>
                      {t.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="panel" id="agents">
            <div className="panel-title">
              <div>
                <p className="eyebrow">AGENT ROADMAP</p>
                <h2>Five Independent Agents</h2>
              </div>
            </div>
            <div className="agent-list">
              {agents.map((agent) => (
                <article className="agent-row" key={agent.id}>
                  <span className="agent-id">{agent.id}</span>
                  <div>
                    <strong>{agent.name}</strong>
                    <p>{agent.description}</p>
                  </div>
                  <span className="planned">{agent.status}</span>
                </article>
              ))}
            </div>
          </section>
        </div>

        <section className="panel security-panel" id="alerts">
          <div>
            <p className="eyebrow">NON-NEGOTIABLE SECURITY RULES</p>
            <h2>Every Request is Tenant-Scoped</h2>
            <p>
              Permissions are enforced by PostgreSQL Row Level Security (RLS) on the backend.
            </p>
          </div>
          <div className="rules">
            <span>tenant_id on every data query</span>
            <span>Config-driven agent behavior</span>
            <span>One usage event per billable action</span>
            <span>Central opt-out controls</span>
          </div>
        </section>
      </section>
    </main>
  );
}
