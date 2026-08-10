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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // In-App Password Change Modal State
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordMsg, setPasswordMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [passwordLoading, setPasswordLoading] = useState(false);

  // Detect phone/system theme preference on initial load
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedTheme = localStorage.getItem("preferred_theme") as "light" | "dark" | null;
      if (savedTheme === "light" || savedTheme === "dark") {
        setTheme(savedTheme);
      } else {
        const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        setTheme(prefersDark ? "dark" : "light");
      }
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const changeTab = (tab: any) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    if (tab !== "catalog" && tab !== "uploaded_catalog") {
      setIsCatalogExpanded(false);
    }
    if (typeof window !== "undefined") {
      const newUrl = `${window.location.pathname}?tab=${tab}`;
      window.history.replaceState({ tab }, "", newUrl);
    }
  };

  useEffect(() => {
    // Read tab parameter from URL query string or set role default
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const tabParam = params.get("tab");
      if (tabParam) {
        setActiveTab(tabParam as any);
      } else if (role === "operator") {
        setActiveTab("a1_assist");
      }
    }

    const hasSeen = localStorage.getItem("hasSeenTenantTutorial");
    if (!hasSeen) {
      setShowTutorial(true);
      localStorage.setItem("hasSeenTenantTutorial", "true");
    }
  }, [role]);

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
  const allUnitRows = [
    { unit: "Unit 1.1", processed: "8,120", rate: "7.4%", objection: "Timeline", flags: "0", flagClass: "pil-ok" },
    { unit: "Unit 1.2", processed: "6,300", rate: "6.1%", objection: "Price", flags: "4", flagClass: "pil-wn" },
    { unit: "Unit 1.3", processed: "4,000", rate: "4.8%", objection: "Price", flags: "3 overdue", flagClass: "pil-er" },
  ];

  // Apply Row-Level Security (RLS): Unit Manager sees ONLY Unit 1.1 data!
  const unitRows = role === "unit_manager"
    ? allUnitRows.filter((r) => r.unit === "Unit 1.1")
    : allUnitRows;

  // Role-scoped summary metrics calculation
  const metrics = role === "unit_manager" ? {
    processed: "8,120",
    scored: "601",
    flags: "0",
    sla: "0"
  } : {
    processed: "18,420",
    scored: "1,206",
    flags: "7",
    sla: "2"
  };

  return (
    <div style={{ background: theme === "light" ? "#F8FAFC" : "#0A0C10", minHeight: "100vh", color: theme === "light" ? "#0F172A" : "#F8FAFC", fontFamily: "Inter, sans-serif" }}>
      {/* ── REDESIGNED UNIFIED ENTERPRISE HEADER BAR ── */}
      <header className="db-topbar" style={{
        background: theme === "light" ? "#FFFFFF" : "#121620",
        borderBottom: "1px solid " + (theme === "light" ? "#E2E8F0" : "rgba(255, 255, 255, 0.08)"),
        padding: "10px 20px",
        position: "sticky",
        top: 0,
        zIndex: 100,
        boxShadow: theme === "light" ? "0 1px 3px rgba(0,0,0,0.05)" : "0 1px 3px rgba(0,0,0,0.3)"
      }}>
        {/* Left Side: Mobile Menu Button + Brand Logo + Breadcrumb */}
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          {/* Mobile Drawer Hamburger Button */}
          <button
            className="db-mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation drawer"
          >
            <span>☰</span>
            <span>Menu</span>
          </button>

          {/* Logo & Platform Name */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{
              width: "32px",
              height: "32px",
              background: "linear-gradient(135deg, #0284C7 0%, #10B981 100%)",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "17px",
              boxShadow: "0 2px 8px rgba(2, 132, 199, 0.25)"
            }}>
              🏢
            </div>
            <span className="db-brand-text" style={{ fontSize: "16px", fontWeight: "800", letterSpacing: "-0.02em", color: theme === "light" ? "#0F172A" : "#FFFFFF" }}>
              {user?.tenantName || "Apex Financial"}<span style={{ color: "#0284C7" }}> AI</span>
            </span>
          </div>

          {/* Breadcrumb Pill */}
          <span className="db-breadcrumb" style={{
            fontSize: "11.5px",
            fontWeight: "700",
            fontFamily: "monospace",
            background: theme === "light" ? "#F1F5F9" : "rgba(255, 255, 255, 0.08)",
            color: theme === "light" ? "#0284C7" : "#38BDF8",
            padding: "3px 10px",
            borderRadius: "99px",
            border: "1px solid " + (theme === "light" ? "#CBD5E1" : "rgba(255, 255, 255, 0.12)")
          }}>
            app / {activeTab}
          </span>
        </div>

        {/* Right Side: Theme + Tutorial + User Profile Dropdown */}
        <div className="db-topbar-actions">
          {/* Theme Toggle Button */}
          <button
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            style={{
              background: theme === "light" ? "#F8FAFC" : "rgba(255, 255, 255, 0.06)",
              border: "1px solid " + (theme === "light" ? "#E2E8F0" : "rgba(255, 255, 255, 0.12)"),
              color: theme === "light" ? "#0F172A" : "#F8FAFC",
              borderRadius: "8px",
              padding: "6px 12px",
              fontSize: "12.5px",
              fontWeight: "600",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "6px"
            }}
          >
            {theme === "light" ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>

          {/* Tutorial Button */}
          <button
            onClick={() => setShowTutorial(true)}
            style={{
              background: "linear-gradient(135deg, #0EA5E9, #0284C7)",
              color: "#FFFFFF",
              border: "none",
              borderRadius: "8px",
              padding: "6px 14px",
              fontSize: "12.5px",
              fontWeight: "700",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "6px",
              boxShadow: "0 2px 8px rgba(2, 132, 199, 0.25)"
            }}
          >
            <span>🎓</span> <span className="db-brand-text">Tutorial Guide</span>
          </button>

          {/* User Profile Info Badge */}
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            background: theme === "light" ? "#F1F5F9" : "rgba(255, 255, 255, 0.05)",
            padding: "4px 10px 4px 6px",
            borderRadius: "99px",
            border: "1px solid " + (theme === "light" ? "#E2E8F0" : "rgba(255, 255, 255, 0.1)")
          }}>
            <div style={{
              width: "26px",
              height: "26px",
              borderRadius: "50%",
              background: "linear-gradient(135deg, #0284C7, #10B981)",
              color: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "10px",
              fontWeight: "800"
            }}>
              {(user?.name || "User").substring(0, 2).toUpperCase()}
            </div>
            <div className="db-user-text" style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "12px", fontWeight: "700", color: theme === "light" ? "#0F172A" : "#FFFFFF", lineHeight: 1.1 }}>
                {user?.name || "Tenant User"}
              </span>
              <span style={{ fontSize: "10px", color: theme === "light" ? "#64748B" : "#94A3B8" }}>
                {roleName}
              </span>
            </div>
          </div>

          {/* Password Action Button */}
          <button
            className="db-desktop-only"
            onClick={() => setShowPasswordModal(true)}
            style={{
              background: "transparent",
              border: "1px solid " + (theme === "light" ? "#CBD5E1" : "rgba(255, 255, 255, 0.15)"),
              color: theme === "light" ? "#475569" : "#CBD5E1",
              borderRadius: "8px",
              padding: "6px 10px",
              fontSize: "12px",
              fontWeight: "600",
              cursor: "pointer"
            }}
            title="Change Password"
          >
            🔑 Password
          </button>

          {/* Logout Button */}
          <button
            className="db-desktop-only"
            onClick={onLogout}
            style={{
              background: "rgba(244, 63, 94, 0.1)",
              border: "1px solid rgba(244, 63, 94, 0.25)",
              color: "#EF4444",
              borderRadius: "8px",
              padding: "6px 12px",
              fontSize: "12px",
              fontWeight: "700",
              cursor: "pointer"
            }}
          >
            🚪 Logout
          </button>
        </div>
      </header>

      {/* ── DEMO PROTOTYPE NOTICE BANNER (MARQUEE TICKER) ── */}
      <div style={{
        background: theme === "light" ? "#FEF3C7" : "rgba(217, 119, 6, 0.15)",
        borderBottom: "1px solid " + (theme === "light" ? "#FDE68A" : "rgba(245, 158, 11, 0.25)"),
        padding: "8px 16px",
        fontSize: "12px",
        color: theme === "light" ? "#92400E" : "#FDE68A",
        display: "flex",
        alignItems: "center",
        gap: "10px",
        fontWeight: 500,
        overflow: "hidden"
      }}>
        <span style={{ background: "#D97706", color: "#FFF", fontSize: "9px", fontWeight: 800, padding: "2px 6px", borderRadius: "4px", textTransform: "uppercase", flexShrink: 0, zIndex: 2 }}>
          DEMO PROTOTYPE
        </span>
        <div className="demo-ticker-container">
          <div className="demo-ticker-text">
            <strong>Tenant Dashboard ({roleName}):</strong> Interactive demonstration engineered according to the <i>Multi-Tenant Agent Platform Specification</i> (5 Agents A1-A5, RLS Scoping). Operating with sandbox data. &nbsp;&nbsp;&nbsp; 🔒 Row-Level Security Enforced &nbsp;&nbsp;&nbsp; 📞 Real-Time Call Assist Active &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <strong>Tenant Dashboard ({roleName}):</strong> Interactive demonstration engineered according to the <i>Multi-Tenant Agent Platform Specification</i> (5 Agents A1-A5, RLS Scoping). Operating with sandbox data. &nbsp;&nbsp;&nbsp; 🔒 Row-Level Security Enforced &nbsp;&nbsp;&nbsp; 📞 Real-Time Call Assist Active
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay Backdrop */}
      {mobileMenuOpen && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(15, 23, 42, 0.6)",
            backdropFilter: "blur(4px)",
            zIndex: 999
          }}
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Main Grid: Sidebar + Workspace */}
      <div className="db-layout">
        {/* Left Sidebar */}
        <aside className={`db-sidebar ${mobileMenuOpen ? "open" : ""}`} style={{
          background: theme === "light" ? "#FFFFFF" : "rgba(13, 16, 23, 0.95)",
          borderRight: "1px solid " + (theme === "light" ? "#E2E8F0" : "rgba(255, 255, 255, 0.08)"),
        }}>
          {/* Mobile Profile & Actions Card (Drawer Only) */}
          <div className="db-mobile-only" style={{
            padding: "14px",
            background: theme === "light" ? "#F8FAFC" : "rgba(255,255,255,0.04)",
            borderRadius: "12px",
            border: "1px solid " + (theme === "light" ? "#E2E8F0" : "rgba(255,255,255,0.08)"),
            display: "flex",
            flexDirection: "column",
            gap: "10px"
          }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <div style={{ width: "30px", height: "30px", borderRadius: "50%", background: "#0284C7", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: "800" }}>
                  {(user?.name || "User").substring(0, 2).toUpperCase()}
                </div>
                <div>
                  <div style={{ fontSize: "13px", fontWeight: "700" }}>{user?.name || "Tenant User"}</div>
                  <div style={{ fontSize: "10px", color: theme === "light" ? "#64748B" : "#94A3B8" }}>{roleName}</div>
                </div>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                style={{ background: "none", border: "none", color: "#64748B", fontSize: "18px", cursor: "pointer" }}
              >
                ✕
              </button>
            </div>
            <div style={{ display: "flex", gap: "8px", marginTop: "4px" }}>
              <button
                onClick={() => { setMobileMenuOpen(false); setShowPasswordModal(true); }}
                style={{ flex: 1, padding: "6px", borderRadius: "6px", border: "1px solid " + (theme === "light" ? "#CBD5E1" : "rgba(255,255,255,0.15)"), background: "transparent", color: theme === "light" ? "#334155" : "#E2E8F0", fontSize: "11px", fontWeight: 700 }}
              >
                🔑 Password
              </button>
              <button
                onClick={onLogout}
                style={{ flex: 1, padding: "6px", borderRadius: "6px", border: "1px solid rgba(244,63,94,0.3)", background: "rgba(244,63,94,0.1)", color: "#EF4444", fontSize: "11px", fontWeight: 700 }}
              >
                🚪 Logout
              </button>
            </div>
          </div>
          {/* Main Tenant Navigation */}
          <div>
            <nav style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
              {/* Overview Tab: Visible for tenant_admin and unit_manager */}
              {role !== "operator" && (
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
                  {role === "unit_manager" ? "Overview (Unit 1.1)" : "Overview"}
                </a>
              )}

              {/* Live Call Assist (A1): Visible to all roles */}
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

              {/* Call Intelligence (A2): Visible to all roles */}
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

              {/* Policy review: Visible to tenant_admin and unit_manager */}
              {role !== "operator" && (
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
              )}

              {/* Advanced Agents A3, A4, A5: Visible for tenant_admin */}
              {role === "tenant_admin" && (
                <>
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
                </>
              )}

              {/* Catalog Manager: Visible for tenant_admin and unit_manager */}
              {role !== "operator" && (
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
              )}

              {/* Records & Reports */}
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
                {role === "operator" ? "My Records" : "Records"}
              </a>

              {role !== "operator" && (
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
              )}
            </nav>
          </div>

          {/* Account Section */}
          <div>
            <p style={{ fontFamily: "monospace", fontSize: "10px", letterSpacing: "0.12em", color: theme === "light" ? "#475569" : "#64748B", textTransform: "uppercase", marginBottom: "8px", paddingLeft: "8px", fontWeight: 700 }}>
              ACCOUNT
            </p>
            <nav style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
              {/* Users management tab ONLY visible for tenant_admin */}
              {role === "tenant_admin" && (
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
              )}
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
        <main className="db-main-content" style={{ maxWidth: "1100px" }}>
          {showTutorial && <TutorialModal onClose={() => setShowTutorial(false)} />}

          {/* TAB 1: OVERVIEW matching exact wireframe */}
          {activeTab === "overview" && (
            <div>
              <h2 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "16px", color: theme === "light" ? "#0F172A" : "#F8FAFC" }}>
                This week <span style={{ fontWeight: 400, color: theme === "light" ? "#64748B" : "#94A3B8", fontSize: "14px" }}>· {role === "unit_manager" ? "Unit 1.1 (Branch 1 Scope)" : "all units"}</span>
              </h2>

              {/* 4 Summary Metric Cards */}
              <div className="db-metrics-grid">
                <div style={{ background: theme === "light" ? "#FFFFFF" : "rgba(18, 22, 32, 0.85)", border: "1px solid " + (theme === "light" ? "#E2E8F0" : "rgba(255,255,255,0.08)"), borderRadius: "10px", padding: "16px", boxShadow: theme === "light" ? "0 4px 14px rgba(0,0,0,0.03)" : "none" }}>
                  <div style={{ fontSize: "22px", fontWeight: 700, color: theme === "light" ? "#0F172A" : "#F8FAFC", fontFamily: "monospace" }}>{metrics.processed}</div>
                  <div style={{ fontSize: "11px", color: theme === "light" ? "#64748B" : "#94A3B8", marginTop: "4px" }}>calls processed</div>
                </div>

                <div style={{ background: theme === "light" ? "#FFFFFF" : "rgba(18, 22, 32, 0.85)", border: "1px solid " + (theme === "light" ? "#E2E8F0" : "rgba(255,255,255,0.08)"), borderRadius: "10px", padding: "16px", boxShadow: theme === "light" ? "0 4px 14px rgba(0,0,0,0.03)" : "none" }}>
                  <div style={{ fontSize: "22px", fontWeight: 700, color: "#059669", fontFamily: "monospace" }}>{metrics.scored}</div>
                  <div style={{ fontSize: "11px", color: theme === "light" ? "#64748B" : "#94A3B8", marginTop: "4px" }}>scored above threshold</div>
                </div>

                <div style={{ background: theme === "light" ? "#FFFFFF" : "rgba(18, 22, 32, 0.85)", border: "1px solid " + (theme === "light" ? "#E2E8F0" : "rgba(255,255,255,0.08)"), borderRadius: "10px", padding: "16px", boxShadow: theme === "light" ? "0 4px 14px rgba(0,0,0,0.03)" : "none" }}>
                  <div style={{ fontSize: "22px", fontWeight: 700, color: "#D97706", fontFamily: "monospace" }}>{metrics.flags}</div>
                  <div style={{ fontSize: "11px", color: theme === "light" ? "#64748B" : "#94A3B8", marginTop: "4px" }}>policy flags open</div>
                </div>

                <div style={{ background: theme === "light" ? "#FFFFFF" : "rgba(18, 22, 32, 0.85)", border: "1px solid " + (theme === "light" ? "#E2E8F0" : "rgba(255,255,255,0.08)"), borderRadius: "10px", padding: "16px", boxShadow: theme === "light" ? "0 4px 14px rgba(0,0,0,0.03)" : "none" }}>
                  <div style={{ fontSize: "22px", fontWeight: 700, color: "#E11D48", fontFamily: "monospace" }}>{metrics.sla}</div>
                  <div style={{ fontSize: "11px", color: theme === "light" ? "#64748B" : "#94A3B8", marginTop: "4px" }}>flags past SLA</div>
                </div>
              </div>

              {/* Unit Performance Breakdown Table */}
              <div style={{
                background: theme === "light" ? "#FFFFFF" : "rgba(18, 22, 32, 0.85)",
                border: "1px solid " + (theme === "light" ? "#E2E8F0" : "rgba(255, 255, 255, 0.08)"),
                borderRadius: "12px",
                overflowX: "auto",
                WebkitOverflowScrolling: "touch",
                boxShadow: theme === "light" ? "0 4px 14px rgba(0,0,0,0.03)" : "0 20px 40px rgba(0,0,0,0.5)",
                marginBottom: "16px"
              }}>
                <table style={{ width: "100%", minWidth: "550px", borderCollapse: "collapse", color: theme === "light" ? "#0F172A" : "#F8FAFC", fontSize: "13px" }}>
                  <thead>
                    <tr style={{ background: theme === "light" ? "#F8FAFC" : "rgba(0,0,0,0.4)", borderBottom: "1px solid " + (theme === "light" ? "#E2E8F0" : "rgba(255,255,255,0.08)"), textTransform: "uppercase", fontFamily: "monospace", fontSize: "11px", color: theme === "light" ? "#475569" : "#94A3B8", textAlign: "left" }}>
                      <th style={{ padding: "12px 16px", whiteSpace: "nowrap" }}>UNIT</th>
                      <th style={{ padding: "12px 16px", whiteSpace: "nowrap" }}>PROCESSED</th>
                      <th style={{ padding: "12px 16px", whiteSpace: "nowrap" }}>QUALIFIED RATE</th>
                      <th style={{ padding: "12px 16px", whiteSpace: "nowrap" }}>TOP OBJECTION</th>
                      <th style={{ padding: "12px 16px", whiteSpace: "nowrap" }}>FLAGS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {unitRows.map((r, idx) => (
                      <tr key={idx} style={{ borderBottom: "1px solid " + (theme === "light" ? "#E2E8F0" : "rgba(255,255,255,0.05)") }}>
                        <td style={{ padding: "12px 16px", fontWeight: 700, color: theme === "light" ? "#0F172A" : "#F8FAFC", whiteSpace: "nowrap", verticalAlign: "middle" }}>{r.unit}</td>
                        <td style={{ padding: "12px 16px", fontFamily: "monospace", color: theme === "light" ? "#334155" : "#E2E8F0", whiteSpace: "nowrap", verticalAlign: "middle" }}>{r.processed}</td>
                        <td style={{ padding: "12px 16px", fontFamily: "monospace", color: theme === "light" ? "#334155" : "#E2E8F0", whiteSpace: "nowrap", verticalAlign: "middle" }}>{r.rate}</td>
                        <td style={{ padding: "12px 16px", color: theme === "light" ? "#334155" : "#E2E8F0", whiteSpace: "nowrap", verticalAlign: "middle" }}>{r.objection}</td>
                        <td style={{ padding: "12px 16px", whiteSpace: "nowrap", verticalAlign: "middle" }}>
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
