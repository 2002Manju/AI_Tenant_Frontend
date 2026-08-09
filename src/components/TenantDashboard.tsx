"use client";

import { useState } from "react";
import { AgentA1Assist } from "./AgentA1Assist";
import { AgentA2Intel } from "./AgentA2Intel";
import { AgentA3Reactivate } from "./AgentA3Reactivate";
import { AgentA4Sync } from "./AgentA4Sync";
import { AgentA5Network } from "./AgentA5Network";
import { Catalog } from "./Catalog";
import { UploadedCatalogViewer } from "./UploadedCatalogViewer";
import { TutorialModal } from "./TutorialModal";
import { useEffect } from "react";
import { getApiBaseUrl } from "@/config/api";

interface TenantDashboardProps {
  user: any;
  onLogout: () => void;
}

export function TenantDashboard({ user, onLogout }: TenantDashboardProps) {
  const role = user?.role || "operator";
  const roleName = role.replace("_", " ").toUpperCase();

  const [activeTab, setActiveTab] = useState<"overview" | "a1_assist" | "intel" | "flags" | "reactivate" | "audience_sync" | "network_view" | "catalog" | "uploaded_catalog" | "records" | "reports" | "users" | "usage">("overview");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [isCatalogExpanded, setIsCatalogExpanded] = useState(false);
  const [showTutorial, setShowTutorial] = useState(false);

  // In-App Password Change Modal State
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordMsg, setPasswordMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [passwordLoading, setPasswordLoading] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const changeTab = (tab: any) => {
    setActiveTab(tab);
    if (tab !== "catalog" && tab !== "uploaded_catalog") {
      setIsCatalogExpanded(false);
    }
    if (typeof window !== "undefined") {
      const newUrl = `${window.location.pathname}?tab=${tab}`;
      window.history.pushState({ tab }, "", newUrl);
    }
  };

  useEffect(() => {
    // Read tab parameter from URL query string
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const tabParam = params.get("tab");
      if (tabParam) {
        setActiveTab(tabParam as any);
      }
    }

    const hasSeen = localStorage.getItem("hasSeenTenantTutorial");
    if (!hasSeen) {
      setShowTutorial(true);
      localStorage.setItem("hasSeenTenantTutorial", "true");
    }
  }, []);

  // Reviewer Flag Resolution State
  const [flags, setFlags] = useState([
    { id: "flag-101", callId: "call-9921", reason: "Prohibited claim mention detected: '100% return'", score: 45, status: "pending", slaTimer: "14 mins remaining" },
    { id: "flag-102", callId: "call-9928", reason: "Missing catalog registration number assertion", score: 62, status: "pending", slaTimer: "42 mins remaining" },
  ]);

  function handleResolveFlag(flagId: string, action: string) {
    setFlags((prev) => prev.filter((f) => f.id !== flagId));
    alert(`Policy flag ${flagId} marked as ${action}!`);
  }

  // Specification Unit Data matching exact wireframe screenshot
  const unitRows = [
    { unit: "Unit 1.1", processed: "8,120", rate: "7.4%", objection: "Timeline", flags: "0", flagClass: "pil-ok" },
    { unit: "Unit 1.2", processed: "6,300", rate: "6.1%", objection: "Price", flags: "4", flagClass: "pil-wn" },
    { unit: "Unit 1.3", processed: "4,000", rate: "4.8%", objection: "Price", flags: "3 overdue", flagClass: "pil-er" },
  ];

  return (
    <div style={{ background: theme === "light" ? "#F8FAFC" : "#0A0C10", minHeight: "100vh", color: theme === "light" ? "#0F172A" : "#F8FAFC", fontFamily: "Inter, sans-serif" }}>
      {/* Top Onboarding Guidance Banner */}
      <div style={{
        background: theme === "light" ? "linear-gradient(90deg, #E0F2FE, #F0FDFA)" : "rgba(56, 189, 248, 0.1)",
        borderBottom: "1px solid " + (theme === "light" ? "#BAE6FD" : "rgba(56, 189, 248, 0.2)"),
        padding: "8px 20px",
        fontSize: "12.5px",
        color: theme === "light" ? "#0369A1" : "#38BDF8",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <span>💡 <strong>Simple User Guide:</strong> Use the left menu to view catalog products, listen to customer calls, or send automated messages easily.</span>
      </div>

      {/* Top Browser Container Window Bar */}
      <div style={{
        background: theme === "light" ? "#FFFFFF" : "rgba(18, 22, 32, 0.95)",
        borderBottom: "1px solid " + (theme === "light" ? "#E2E8F0" : "rgba(255, 255, 255, 0.08)"),
        padding: "10px 20px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#FF5F56", display: "inline-block" }}></span>
          <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#FFBD2E", display: "inline-block" }}></span>
          <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#27C93F", display: "inline-block" }}></span>
          <span style={{ fontFamily: "monospace", fontSize: "12px", color: theme === "light" ? "#64748B" : "#94A3B8", marginLeft: "12px", letterSpacing: "0.05em" }}>
            app / {activeTab}
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <button
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            style={{
              background: theme === "light" ? "#EFF6FF" : "rgba(56, 189, 248, 0.15)",
              border: "1px solid " + (theme === "light" ? "#BAE6FD" : "rgba(56, 189, 248, 0.4)"),
              color: theme === "light" ? "#0284C7" : "#38BDF8",
              borderRadius: "6px",
              padding: "4px 12px",
              fontSize: "12px",
              fontWeight: 700,
              cursor: "pointer"
            }}
          >
            {theme === "light" ? "☀️ Light Theme (Active)" : "🌙 Dark Theme"}
          </button>

          <button
            onClick={() => setShowTutorial(true)}
            style={{
              background: theme === "light" ? "#F1F5F9" : "rgba(56, 189, 248, 0.15)",
              border: "1px solid " + (theme === "light" ? "#CBD5E1" : "rgba(56, 189, 248, 0.4)"),
              color: theme === "light" ? "#0284C7" : "#38BDF8",
              borderRadius: "6px",
              padding: "4px 12px",
              fontSize: "12px",
              fontWeight: 700,
              cursor: "pointer"
            }}
          >
            🎓 Tutorial & Video Guide
          </button>
          <span style={{ fontSize: "12px", color: theme === "light" ? "#475569" : "#94A3B8" }}>
            {user?.tenantName || "Apex Financial Solutions"} · <strong style={{ color: "#0284C7" }}>{user?.name || "Tenant User"} ({roleName})</strong>
          </span>
          <button
            onClick={() => setShowPasswordModal(true)}
            style={{
              background: theme === "light" ? "#EFF6FF" : "rgba(2, 132, 199, 0.15)",
              border: "1px solid " + (theme === "light" ? "#BAE6FD" : "rgba(2, 132, 199, 0.4)"),
              color: theme === "light" ? "#0284C7" : "#38BDF8",
              borderRadius: "6px",
              padding: "4px 12px",
              fontSize: "12px",
              fontWeight: 700,
              cursor: "pointer"
            }}
          >
            🔑 Set/Change Password
          </button>
          <button
            onClick={onLogout}
            style={{
              background: "rgba(244, 63, 94, 0.1)",
              border: "1px solid rgba(244, 63, 94, 0.3)",
              color: "#E11D48",
              borderRadius: "6px",
              padding: "4px 12px",
              fontSize: "12px",
              fontWeight: 700,
              cursor: "pointer"
            }}
          >
            🚪 Logout
          </button>
        </div>
      </div>

      {/* Main Grid: Sidebar + Workspace */}
      <div style={{ display: "grid", gridTemplateColumns: "230px 1fr", minHeight: "calc(100vh - 42px)" }}>
        {/* Left Sidebar matching exact specification categories */}
        <aside style={{
          background: theme === "light" ? "#FFFFFF" : "rgba(13, 16, 23, 0.95)",
          borderRight: "1px solid " + (theme === "light" ? "#E2E8F0" : "rgba(255, 255, 255, 0.08)"),
          padding: "20px 12px",
          display: "flex",
          flexDirection: "column",
          gap: "20px"
        }}>
          {/* Main Tenant Navigation */}
          <div>
            <nav style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
              <a
                href="#"
                onClick={(e) => { e.preventDefault(); changeTab("overview"); }}
                style={{
                  display: "block",
                  padding: "8px 12px",
                  borderRadius: "8px",
                  fontSize: "13.5px",
                  fontWeight: activeTab === "overview" ? 700 : 600,
                  color: activeTab === "overview" ? "#0284C7" : (theme === "light" ? "#334155" : "#94A3B8"),
                  background: activeTab === "overview" ? (theme === "light" ? "#E0F2FE" : "rgba(56, 189, 248, 0.12)") : "transparent",
                  textDecoration: "none"
                }}
              >
                Overview
              </a>
              <a
                href="#"
                onClick={(e) => { e.preventDefault(); changeTab("a1_assist"); }}
                style={{
                  display: "block",
                  padding: "8px 12px",
                  borderRadius: "8px",
                  fontSize: "13.5px",
                  fontWeight: activeTab === "a1_assist" ? 700 : 600,
                  color: activeTab === "a1_assist" ? "#0284C7" : (theme === "light" ? "#334155" : "#94A3B8"),
                  background: activeTab === "a1_assist" ? (theme === "light" ? "#E0F2FE" : "rgba(56, 189, 248, 0.12)") : "transparent",
                  textDecoration: "none"
                }}
              >
                📞 Live Call Assist (A1)
              </a>
              <a
                href="#"
                onClick={(e) => { e.preventDefault(); changeTab("intel"); }}
                style={{
                  display: "block",
                  padding: "8px 12px",
                  borderRadius: "8px",
                  fontSize: "13.5px",
                  fontWeight: activeTab === "intel" ? 700 : 600,
                  color: activeTab === "intel" ? "#0284C7" : (theme === "light" ? "#334155" : "#94A3B8"),
                  background: activeTab === "intel" ? (theme === "light" ? "#E0F2FE" : "rgba(56, 189, 248, 0.12)") : "transparent",
                  textDecoration: "none"
                }}
              >
                Call intelligence (A2)
              </a>
              <a
                href="#"
                onClick={(e) => { e.preventDefault(); changeTab("flags"); }}
                style={{
                  display: "block",
                  padding: "8px 12px",
                  borderRadius: "8px",
                  fontSize: "13.5px",
                  fontWeight: activeTab === "flags" ? 700 : 600,
                  color: activeTab === "flags" ? "#0284C7" : (theme === "light" ? "#334155" : "#94A3B8"),
                  background: activeTab === "flags" ? (theme === "light" ? "#E0F2FE" : "rgba(56, 189, 248, 0.12)") : "transparent",
                  textDecoration: "none"
                }}
              >
                Policy review
              </a>
              <a
                href="#"
                onClick={(e) => { e.preventDefault(); changeTab("reactivate"); }}
                style={{
                  display: "block",
                  padding: "8px 12px",
                  borderRadius: "8px",
                  fontSize: "13.5px",
                  fontWeight: activeTab === "reactivate" ? 700 : 600,
                  color: activeTab === "reactivate" ? "#0284C7" : (theme === "light" ? "#334155" : "#94A3B8"),
                  background: activeTab === "reactivate" ? (theme === "light" ? "#E0F2FE" : "rgba(56, 189, 248, 0.12)") : "transparent",
                  textDecoration: "none"
                }}
              >
                Sequences (A3)
              </a>
              <a
                href="#"
                onClick={(e) => { e.preventDefault(); changeTab("audience_sync"); }}
                style={{
                  display: "block",
                  padding: "8px 12px",
                  borderRadius: "8px",
                  fontSize: "13.5px",
                  fontWeight: activeTab === "audience_sync" ? 700 : 600,
                  color: activeTab === "audience_sync" ? "#0284C7" : (theme === "light" ? "#334155" : "#94A3B8"),
                  background: activeTab === "audience_sync" ? (theme === "light" ? "#E0F2FE" : "rgba(56, 189, 248, 0.12)") : "transparent",
                  textDecoration: "none"
                }}
              >
                Audiences (A4)
              </a>
              <a
                href="#"
                onClick={(e) => { e.preventDefault(); changeTab("network_view"); }}
                style={{
                  display: "block",
                  padding: "8px 12px",
                  borderRadius: "8px",
                  fontSize: "13.5px",
                  fontWeight: activeTab === "network_view" ? 700 : 600,
                  color: activeTab === "network_view" ? "#0284C7" : (theme === "light" ? "#334155" : "#94A3B8"),
                  background: activeTab === "network_view" ? (theme === "light" ? "#E0F2FE" : "rgba(56, 189, 248, 0.12)") : "transparent",
                  textDecoration: "none"
                }}
              >
                Network (A5)
              </a>
              <div>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    if (activeTab === "catalog" || activeTab === "uploaded_catalog") {
                      setIsCatalogExpanded((prev) => !prev);
                    } else {
                      changeTab("catalog");
                      setIsCatalogExpanded(true);
                    }
                  }}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "8px 12px",
                    borderRadius: "8px",
                    fontSize: "13.5px",
                    fontWeight: (activeTab === "catalog" || activeTab === "uploaded_catalog") ? 700 : 600,
                    color: (activeTab === "catalog" || activeTab === "uploaded_catalog") ? "#0284C7" : (theme === "light" ? "#334155" : "#94A3B8"),
                    background: (activeTab === "catalog" || activeTab === "uploaded_catalog") ? (theme === "light" ? "#E0F2FE" : "rgba(56, 189, 248, 0.12)") : "transparent",
                    textDecoration: "none"
                  }}
                >
                  <span>Catalog Manager</span>
                  <span style={{ fontSize: "11px" }}>
                    {(isCatalogExpanded && (activeTab === "catalog" || activeTab === "uploaded_catalog")) ? "▼" : "▶"}
                  </span>
                </a>

                {/* Sub-menu: Uploaded Catalog (Only visible when Catalog is active AND expanded!) */}
                {(isCatalogExpanded && (activeTab === "catalog" || activeTab === "uploaded_catalog")) && (
                  <div style={{ paddingLeft: "12px", marginTop: "2px" }}>
                    <a
                      href="#"
                      onClick={(e) => { e.preventDefault(); changeTab("uploaded_catalog"); }}
                      style={{
                        display: "block",
                        padding: "6px 12px",
                        borderRadius: "6px",
                        fontSize: "12.5px",
                        fontWeight: activeTab === "uploaded_catalog" ? 700 : 500,
                        color: activeTab === "uploaded_catalog" ? "#0284C7" : (theme === "light" ? "#475569" : "#94A3B8"),
                        background: activeTab === "uploaded_catalog" ? (theme === "light" ? "#E0F2FE" : "rgba(56, 189, 248, 0.12)") : "transparent",
                        textDecoration: "none"
                      }}
                    >
                      📂 Uploaded Catalog
                    </a>
                  </div>
                )}
              </div>
              <a
                href="#"
                onClick={(e) => { e.preventDefault(); changeTab("records"); }}
                style={{
                  display: "block",
                  padding: "8px 12px",
                  borderRadius: "8px",
                  fontSize: "13.5px",
                  fontWeight: activeTab === "records" ? 700 : 600,
                  color: activeTab === "records" ? "#0284C7" : (theme === "light" ? "#334155" : "#94A3B8"),
                  background: activeTab === "records" ? (theme === "light" ? "#E0F2FE" : "rgba(56, 189, 248, 0.12)") : "transparent",
                  textDecoration: "none"
                }}
              >
                Records
              </a>
              <a
                href="#"
                onClick={(e) => { e.preventDefault(); changeTab("reports"); }}
                style={{
                  display: "block",
                  padding: "8px 12px",
                  borderRadius: "8px",
                  fontSize: "13.5px",
                  fontWeight: activeTab === "reports" ? 700 : 600,
                  color: activeTab === "reports" ? "#0284C7" : (theme === "light" ? "#334155" : "#94A3B8"),
                  background: activeTab === "reports" ? (theme === "light" ? "#E0F2FE" : "rgba(56, 189, 248, 0.12)") : "transparent",
                  textDecoration: "none"
                }}
              >
                Reports
              </a>
            </nav>
          </div>

          {/* Account Section */}
          <div>
            <p style={{ fontFamily: "monospace", fontSize: "10px", letterSpacing: "0.12em", color: theme === "light" ? "#475569" : "#64748B", textTransform: "uppercase", marginBottom: "8px", paddingLeft: "8px", fontWeight: 700 }}>
              ACCOUNT
            </p>
            <nav style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
              <a
                href="#"
                onClick={(e) => { e.preventDefault(); changeTab("users"); }}
                style={{
                  display: "block",
                  padding: "8px 12px",
                  borderRadius: "8px",
                  fontSize: "13.5px",
                  fontWeight: activeTab === "users" ? 700 : 600,
                  color: activeTab === "users" ? "#0284C7" : (theme === "light" ? "#334155" : "#94A3B8"),
                  background: activeTab === "users" ? (theme === "light" ? "#E0F2FE" : "rgba(56, 189, 248, 0.12)") : "transparent",
                  textDecoration: "none"
                }}
              >
                Users
              </a>
              <a
                href="#"
                onClick={(e) => { e.preventDefault(); changeTab("usage"); }}
                style={{
                  display: "block",
                  padding: "8px 12px",
                  borderRadius: "8px",
                  fontSize: "13.5px",
                  fontWeight: activeTab === "usage" ? 700 : 600,
                  color: activeTab === "usage" ? "#0284C7" : (theme === "light" ? "#334155" : "#94A3B8"),
                  background: activeTab === "usage" ? (theme === "light" ? "#E0F2FE" : "rgba(56, 189, 248, 0.12)") : "transparent",
                  textDecoration: "none"
                }}
              >
                Usage
              </a>
            </nav>
          </div>
        </aside>

        {/* Main Content Area */}
        <main style={{ padding: "24px", maxWidth: "1100px" }}>
          {showTutorial && <TutorialModal onClose={() => setShowTutorial(false)} />}

          {/* TAB 1: OVERVIEW matching exact wireframe */}
          {activeTab === "overview" && (
            <div>
              <h2 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "16px", color: theme === "light" ? "#0F172A" : "#F8FAFC" }}>
                This week <span style={{ fontWeight: 400, color: theme === "light" ? "#64748B" : "#94A3B8", fontSize: "14px" }}>· all units</span>
              </h2>

              {/* 4 Summary Metric Cards */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: "12px", marginBottom: "24px" }}>
                <div style={{ background: theme === "light" ? "#FFFFFF" : "rgba(18, 22, 32, 0.85)", border: "1px solid " + (theme === "light" ? "#E2E8F0" : "rgba(255,255,255,0.08)"), borderRadius: "10px", padding: "16px", boxShadow: theme === "light" ? "0 4px 14px rgba(0,0,0,0.03)" : "none" }}>
                  <div style={{ fontSize: "22px", fontWeight: 700, color: theme === "light" ? "#0F172A" : "#F8FAFC", fontFamily: "monospace" }}>18,420</div>
                  <div style={{ fontSize: "11px", color: theme === "light" ? "#64748B" : "#94A3B8", marginTop: "4px" }}>calls processed</div>
                </div>

                <div style={{ background: theme === "light" ? "#FFFFFF" : "rgba(18, 22, 32, 0.85)", border: "1px solid " + (theme === "light" ? "#E2E8F0" : "rgba(255,255,255,0.08)"), borderRadius: "10px", padding: "16px", boxShadow: theme === "light" ? "0 4px 14px rgba(0,0,0,0.03)" : "none" }}>
                  <div style={{ fontSize: "22px", fontWeight: 700, color: "#059669", fontFamily: "monospace" }}>1,206</div>
                  <div style={{ fontSize: "11px", color: theme === "light" ? "#64748B" : "#94A3B8", marginTop: "4px" }}>scored above threshold</div>
                </div>

                <div style={{ background: theme === "light" ? "#FFFFFF" : "rgba(18, 22, 32, 0.85)", border: "1px solid " + (theme === "light" ? "#E2E8F0" : "rgba(255,255,255,0.08)"), borderRadius: "10px", padding: "16px", boxShadow: theme === "light" ? "0 4px 14px rgba(0,0,0,0.03)" : "none" }}>
                  <div style={{ fontSize: "22px", fontWeight: 700, color: "#D97706", fontFamily: "monospace" }}>7</div>
                  <div style={{ fontSize: "11px", color: theme === "light" ? "#64748B" : "#94A3B8", marginTop: "4px" }}>policy flags open</div>
                </div>

                <div style={{ background: theme === "light" ? "#FFFFFF" : "rgba(18, 22, 32, 0.85)", border: "1px solid " + (theme === "light" ? "#E2E8F0" : "rgba(255,255,255,0.08)"), borderRadius: "10px", padding: "16px", boxShadow: theme === "light" ? "0 4px 14px rgba(0,0,0,0.03)" : "none" }}>
                  <div style={{ fontSize: "22px", fontWeight: 700, color: "#E11D48", fontFamily: "monospace" }}>2</div>
                  <div style={{ fontSize: "11px", color: theme === "light" ? "#64748B" : "#94A3B8", marginTop: "4px" }}>flags past SLA</div>
                </div>
              </div>

              {/* Unit Performance Breakdown Table */}
              <div style={{
                background: theme === "light" ? "#FFFFFF" : "rgba(18, 22, 32, 0.85)",
                border: "1px solid " + (theme === "light" ? "#E2E8F0" : "rgba(255, 255, 255, 0.08)"),
                borderRadius: "12px",
                overflow: "hidden",
                boxShadow: theme === "light" ? "0 4px 14px rgba(0,0,0,0.03)" : "0 20px 40px rgba(0,0,0,0.5)",
                marginBottom: "16px"
              }}>
                <table style={{ width: "100%", borderCollapse: "collapse", color: theme === "light" ? "#0F172A" : "#F8FAFC", fontSize: "13px" }}>
                  <thead>
                    <tr style={{ background: theme === "light" ? "#F8FAFC" : "rgba(0,0,0,0.4)", borderBottom: "1px solid " + (theme === "light" ? "#E2E8F0" : "rgba(255,255,255,0.08)"), textTransform: "uppercase", fontFamily: "monospace", fontSize: "11px", color: theme === "light" ? "#475569" : "#94A3B8", textAlign: "left" }}>
                      <th style={{ padding: "12px 16px" }}>UNIT</th>
                      <th style={{ padding: "12px 16px" }}>PROCESSED</th>
                      <th style={{ padding: "12px 16px" }}>QUALIFIED RATE</th>
                      <th style={{ padding: "12px 16px" }}>TOP OBJECTION</th>
                      <th style={{ padding: "12px 16px" }}>FLAGS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {unitRows.map((r, idx) => (
                      <tr key={idx} style={{ borderBottom: "1px solid " + (theme === "light" ? "#E2E8F0" : "rgba(255,255,255,0.05)") }}>
                        <td style={{ padding: "12px 16px", fontWeight: 700, color: theme === "light" ? "#0F172A" : "#F8FAFC" }}>{r.unit}</td>
                        <td style={{ padding: "12px 16px", fontFamily: "monospace", color: theme === "light" ? "#334155" : "#E2E8F0" }}>{r.processed}</td>
                        <td style={{ padding: "12px 16px", fontFamily: "monospace", color: theme === "light" ? "#334155" : "#E2E8F0" }}>{r.rate}</td>
                        <td style={{ padding: "12px 16px", color: theme === "light" ? "#334155" : "#E2E8F0" }}>{r.objection}</td>
                        <td style={{ padding: "12px 16px" }}>
                          <span style={{
                            display: "inline-block",
                            padding: "2px 10px",
                            borderRadius: "999px",
                            fontFamily: "monospace",
                            fontSize: "11px",
                            fontWeight: 700,
                            background: r.flagClass === "pil-ok" ? "#ECFDF5" : r.flagClass === "pil-wn" ? "#FEF3C7" : "#FFF1F2",
                            color: r.flagClass === "pil-ok" ? "#059669" : r.flagClass === "pil-wn" ? "#D97706" : "#E11D48",
                            border: `1px solid ${r.flagClass === "pil-ok" ? "#A7F3D0" : r.flagClass === "pil-wn" ? "#FDE68A" : "#FECDD3"}`
                          }}>
                            {r.flags}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p style={{ fontFamily: "monospace", fontSize: "11px", color: theme === "light" ? "#64748B" : "#64748B", textAlign: "center" }}>
                A child-unit user sees only their own row. A parent user sees all rows under that parent.
              </p>

              {/* Operator Live Q&A Section */}
              <div style={{ marginTop: "28px" }}>
                <h3 style={{ fontSize: "16px", marginBottom: "12px", color: "#0284C7", fontWeight: 700 }}>🎧 Live Operator Assist (Agent A1)</h3>
                <AgentA1Assist tenantId={user?.tenantId || "apex-financial"} />
              </div>
            </div>
          )}

          {/* TAB 1.5: AGENT A1 CALL ASSIST */}
          {activeTab === "a1_assist" && (
            <AgentA1Assist tenantId={user?.tenantId || "apex-financial"} tenantName={user?.tenantName || "Apex Financial Solutions"} />
          )}

          {/* TAB 2: AGENT A2 INTEL */}
          {activeTab === "intel" && (
            <AgentA2Intel tenantId={user?.tenantId || "apex-financial"} tenantName={user?.tenantName || "Apex Financial Solutions"} />
          )}

          {/* TAB 3: AGENT A3 REACTIVATE */}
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

          {/* TAB 6: CATALOG MANAGER */}
          {activeTab === "catalog" && (
            <Catalog tenants={[{ id: user?.tenantId || "apex-financial", name: user?.tenantName || "Apex Financial Solutions", slug: "apex-financial" }]} />
          )}

          {/* TAB 7: UPLOADED CATALOG VIEWER */}
          {activeTab === "uploaded_catalog" && (
            <UploadedCatalogViewer tenantId={user?.tenantId || "apex-financial"} tenantName={user?.tenantName || "Apex Financial Solutions"} />
          )}

          {/* TAB 6: POLICY REVIEW FLAGS */}
          {activeTab === "flags" && (
            <div style={{ background: theme === "light" ? "#FFFFFF" : "rgba(18, 22, 32, 0.85)", border: "1px solid " + (theme === "light" ? "#E2E8F0" : "rgba(255,255,255,0.08)"), borderRadius: "12px", padding: "20px", boxShadow: theme === "light" ? "0 4px 14px rgba(0,0,0,0.03)" : "none" }}>
              <h3 style={{ fontSize: "18px", marginBottom: "16px", color: theme === "light" ? "#0F172A" : "#F8FAFC" }}>Policy Review Flag Queue ({flags.length})</h3>
              {flags.length === 0 ? (
                <div style={{ padding: "32px", textAlign: "center", background: "#ECFDF5", border: "1px dashed #A7F3D0", borderRadius: "12px" }}>
                  <span style={{ fontSize: "28px", display: "block", marginBottom: "8px" }}>🎉</span>
                  <strong style={{ color: "#059669", fontSize: "16px", display: "block" }}>All Policy Flags Resolved!</strong>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                  {flags.map((f) => (
                    <div key={f.id} style={{ background: theme === "light" ? "#F8FAFC" : "rgba(0,0,0,0.3)", padding: "16px", borderRadius: "10px", border: "1px solid " + (theme === "light" ? "#E2E8F0" : "rgba(255,255,255,0.08)"), display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div>
                        <strong style={{ color: "#E11D48", fontSize: "14px" }}>{f.callId} (Score: {f.score}%)</strong>
                        <p style={{ fontSize: "13px", color: theme === "light" ? "#0F172A" : "#F8FAFC", margin: "4px 0" }}>{f.reason}</p>
                        <small style={{ color: "#D97706", fontWeight: 600 }}>⏰ SLA: {f.slaTimer}</small>
                      </div>
                      <div style={{ display: "flex", gap: "8px" }}>
                        <button onClick={() => handleResolveFlag(f.id, "Approved")} style={{ background: "#0284C7", color: "#fff", border: "none", padding: "6px 12px", borderRadius: "6px", fontSize: "12px", fontWeight: 700, cursor: "pointer" }}>
                          Approve
                        </button>
                        <button onClick={() => handleResolveFlag(f.id, "Escalated")} style={{ background: "#F1F5F9", color: "#334155", border: "1px solid #CBD5E1", padding: "6px 12px", borderRadius: "6px", fontSize: "12px", fontWeight: 700, cursor: "pointer" }}>
                          Escalate
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 7: RECORDS */}
          {activeTab === "records" && (
            <div style={{ background: theme === "light" ? "#FFFFFF" : "rgba(18, 22, 32, 0.85)", border: "1px solid " + (theme === "light" ? "#E2E8F0" : "rgba(255,255,255,0.08)"), borderRadius: "12px", padding: "20px", boxShadow: theme === "light" ? "0 4px 14px rgba(0,0,0,0.03)" : "none" }}>
              <h3 style={{ fontSize: "18px", color: theme === "light" ? "#0F172A" : "#F8FAFC", marginBottom: "8px" }}>Searchable Lead & Interaction Records</h3>
              <p style={{ color: theme === "light" ? "#475569" : "#94A3B8", fontSize: "13px" }}>Displaying historical record scorecards, extraction fields, and multi-channel audit logs.</p>
            </div>
          )}

          {/* TAB 8: REPORTS */}
          {activeTab === "reports" && (
            <div style={{ background: theme === "light" ? "#FFFFFF" : "rgba(18, 22, 32, 0.85)", border: "1px solid " + (theme === "light" ? "#E2E8F0" : "rgba(255,255,255,0.08)"), borderRadius: "12px", padding: "20px", boxShadow: theme === "light" ? "0 4px 14px rgba(0,0,0,0.03)" : "none" }}>
              <h3 style={{ fontSize: "18px", color: theme === "light" ? "#0F172A" : "#F8FAFC", marginBottom: "8px" }}>Scheduled Periodic Reports Archive</h3>
              <p style={{ color: theme === "light" ? "#475569" : "#94A3B8", fontSize: "13px" }}>Download historical PDF/CSV synthesis reports delivered to management recipients.</p>
            </div>
          )}

          {/* TAB 9: USERS */}
          {activeTab === "users" && (
            <div style={{ background: theme === "light" ? "#FFFFFF" : "rgba(18, 22, 32, 0.85)", border: "1px solid " + (theme === "light" ? "#E2E8F0" : "rgba(255,255,255,0.08)"), borderRadius: "12px", padding: "20px", boxShadow: theme === "light" ? "0 4px 14px rgba(0,0,0,0.03)" : "none" }}>
              <h3 style={{ fontSize: "18px", color: theme === "light" ? "#0F172A" : "#F8FAFC", marginBottom: "8px" }}>Tenant User & Role Scoping Management</h3>
              <p style={{ color: theme === "light" ? "#475569" : "#94A3B8", fontSize: "13px" }}>Invite team members, assign Org Admin, Unit Manager, Reviewer, or Operator roles.</p>
            </div>
          )}

          {/* TAB 10: USAGE */}
          {activeTab === "usage" && (
            <div style={{ background: theme === "light" ? "#FFFFFF" : "rgba(18, 22, 32, 0.85)", border: "1px solid " + (theme === "light" ? "#E2E8F0" : "rgba(255,255,255,0.08)"), borderRadius: "12px", padding: "20px", boxShadow: theme === "light" ? "0 4px 14px rgba(0,0,0,0.03)" : "none" }}>
              <h3 style={{ fontSize: "18px", color: theme === "light" ? "#0F172A" : "#F8FAFC", marginBottom: "8px" }}>Tenant Metering & Quota Consumption</h3>
              <p style={{ color: theme === "light" ? "#475569" : "#94A3B8", fontSize: "13px" }}>Read-only view of billable units consumed against soft and hard quota limits.</p>
            </div>
          )}
        </main>
      </div>

      {/* Change Password Modal */}
      {showPasswordModal && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "rgba(15, 23, 42, 0.5)",
          backdropFilter: "blur(4px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000,
          padding: "20px"
        }}>
          <div style={{
            background: "#FFFFFF",
            borderRadius: "16px",
            border: "1px solid #E2E8F0",
            padding: "32px",
            width: "100%",
            maxWidth: "420px",
            boxShadow: "0 20px 40px rgba(0,0,0,0.15)"
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#0F172A", margin: 0 }}>
                🔑 Set / Change Your Password
              </h2>
              <button
                onClick={() => { setShowPasswordModal(false); setPasswordMsg(null); }}
                style={{ background: "none", border: "none", fontSize: "18px", cursor: "pointer", color: "#64748B" }}
              >
                ✕
              </button>
            </div>

            {passwordMsg && (
              <div style={{
                background: passwordMsg.type === "success" ? "#ECFDF5" : "#FFF1F2",
                border: `1px solid ${passwordMsg.type === "success" ? "#A7F3D0" : "#FECDD3"}`,
                color: passwordMsg.type === "success" ? "#059669" : "#E11D48",
                padding: "10px 14px",
                borderRadius: "8px",
                fontSize: "13px",
                marginBottom: "16px",
                fontWeight: 600
              }}>
                {passwordMsg.type === "success" ? "✅ " : "⚠️ "}{passwordMsg.text}
              </div>
            )}

            <form onSubmit={async (e) => {
              e.preventDefault();
              if (newPassword !== confirmPassword) {
                setPasswordMsg({ type: "error", text: "New password and confirm password do not match." });
                return;
              }
              if (newPassword.length < 6) {
                setPasswordMsg({ type: "error", text: "Password must be at least 6 characters long." });
                return;
              }
              setPasswordLoading(true);
              setPasswordMsg(null);
              try {
                const baseUrl = getApiBaseUrl();
                const res = await fetch(`${baseUrl}/api/v1/auth/change-password`, {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ email: user?.email || "tenant@apex.com", newPassword })
                });
                const data = await res.json();
                if (data.success) {
                  setPasswordMsg({ type: "success", text: "Password updated successfully!" });
                  setNewPassword("");
                  setConfirmPassword("");
                  setTimeout(() => {
                    setShowPasswordModal(false);
                    setPasswordMsg(null);
                  }, 1800);
                } else {
                  setPasswordMsg({ type: "error", text: data.error || "Failed to update password." });
                }
              } catch (err) {
                setPasswordMsg({ type: "error", text: "Cannot reach authentication server." });
              } finally {
                setPasswordLoading(false);
              }
            }}>
              <div style={{ marginBottom: "16px" }}>
                <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#334155", marginBottom: "6px" }}>
                  Account Email
                </label>
                <input
                  type="email"
                  value={user?.email || "tenant@apex.com"}
                  disabled
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    background: "#F8FAFC",
                    border: "1px solid #E2E8F0",
                    borderRadius: "8px",
                    fontSize: "13.5px",
                    color: "#64748B"
                  }}
                />
              </div>

              <div style={{ marginBottom: "16px" }}>
                <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#334155", marginBottom: "6px" }}>
                  New Password
                </label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter new password (min 6 chars)"
                  required
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    background: "#FFFFFF",
                    border: "1px solid #CBD5E1",
                    borderRadius: "8px",
                    fontSize: "13.5px",
                    color: "#0F172A"
                  }}
                />
              </div>

              <div style={{ marginBottom: "20px" }}>
                <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#334155", marginBottom: "6px" }}>
                  Confirm New Password
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm new password"
                  required
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    background: "#FFFFFF",
                    border: "1px solid #CBD5E1",
                    borderRadius: "8px",
                    fontSize: "13.5px",
                    color: "#0F172A"
                  }}
                />
              </div>

              <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end" }}>
                <button
                  type="button"
                  onClick={() => { setShowPasswordModal(false); setPasswordMsg(null); }}
                  style={{
                    padding: "10px 16px",
                    background: "#F1F5F9",
                    border: "1px solid #CBD5E1",
                    borderRadius: "8px",
                    color: "#475569",
                    fontSize: "13px",
                    fontWeight: 600,
                    cursor: "pointer"
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={passwordLoading}
                  style={{
                    padding: "10px 20px",
                    background: "linear-gradient(135deg, #0284C7, #0369A1)",
                    border: "none",
                    borderRadius: "8px",
                    color: "#FFF",
                    fontSize: "13px",
                    fontWeight: 700,
                    cursor: passwordLoading ? "wait" : "pointer"
                  }}
                >
                  {passwordLoading ? "Saving..." : "🔐 Save New Password"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
