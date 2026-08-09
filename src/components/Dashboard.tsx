"use client";

import { useState, useEffect, Fragment } from "react";
import { Wizard } from "./Wizard";
import { Catalog } from "./Catalog";
import { UploadedCatalogViewer } from "./UploadedCatalogViewer";
import { Usage } from "./Usage";
import { Prompts } from "./Prompts";
import { Alerts } from "./Alerts";
import { TutorialModal } from "./TutorialModal";
import { getApiBaseUrl } from "@/config/api";

interface DashboardProps {
  user?: any;
  onLogout?: () => void;
}

export function Dashboard({ user, onLogout }: DashboardProps) {
  const [tenants, setTenants] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showWizard, setShowWizard] = useState(false);
  const [showTutorial, setShowTutorial] = useState(false);
  const [activeTab, setActiveTab] = useState<
    "tenants" | "provisioning" | "catalog" | "uploaded_catalog" | "integrations" | "usage" | "quality" | "alerts" | "prompts" | "metering"
  >("tenants");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [isCatalogExpanded, setIsCatalogExpanded] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
    fetchTenants();

    // Read tab parameter from URL query string
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const tabParam = params.get("tab");
      if (tabParam && ["tenants", "provisioning", "catalog", "integrations", "usage", "quality", "alerts", "prompts", "metering"].includes(tabParam)) {
        setActiveTab(tabParam as any);
      }
    }

    // Check if 1st time login
    const hasSeen = localStorage.getItem("hasSeenTutorial");
    if (!hasSeen) {
      setShowTutorial(true);
      localStorage.setItem("hasSeenTutorial", "true");
    }
  }, []);

  async function fetchTenants() {
    try {
      const baseUrl = getApiBaseUrl();
      const res = await fetch(`${baseUrl}/api/v1/tenants`).catch(() => null);
      if (res && res.ok) {
        const data = await res.json().catch(() => null);
        if (data && data.success) {
          setTenants(data.tenants || []);
          return;
        }
      }
      // Fail-safe fallback state if backend API is initializing
      setTenants([
        { id: "tenant-001", name: "Apex Financial Solutions", type: "type_a", status: "active" },
        { id: "tenant-002", name: "Vanguard Global", type: "type_b", status: "active" }
      ]);
    } catch (err) {
      console.warn("Backend API offline, using fallback state:", err);
      setTenants([
        { id: "tenant-001", name: "Apex Financial Solutions", type: "type_a", status: "active" }
      ]);
    } finally {
      setLoading(false);
    }
  }

  // Pre-configured mock hierarchy data matching specification wireframe
  const sampleHierarchy = [
    {
      id: "org-1",
      name: "Org 1 ▸",
      type: "type_a",
      agents: "A1 · A2 · A3",
      units: 180,
      mtdUnits: "84,200",
      state: "active",
      stateClass: "pil-ok",
      children: [
        { id: "unit-1-1", name: "↳ Unit 1.1", type: "unit", agents: "A1 · A2", units: 70, mtdUnits: "32,700", state: "active", stateClass: "pil-ok" },
        { id: "unit-1-2", name: "↳ Unit 1.2", type: "unit", agents: "A1", units: 40, mtdUnits: "6,100", state: "shadow", stateClass: "pil-wn" }
      ]
    },
    {
      id: "org-2",
      name: "Org 2 ▸",
      type: "type_b",
      agents: "A5",
      units: 3,
      mtdUnits: "1,420",
      state: "active",
      stateClass: "pil-ok",
      children: []
    },
    {
      id: "org-3",
      name: "Org 3 ▸",
      type: "type_c",
      agents: "A4",
      units: 14,
      mtdUnits: "9,800",
      state: "limit alert",
      stateClass: "pil-er",
      children: []
    }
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
        <span>💡 <strong>Simple User Guide:</strong> Click any option in the left menu to view products, inspect calls, or manage automated messages easily.</span>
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
            admin / {activeTab}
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
            Signed in as: <strong style={{ color: "#0284C7" }}>{user?.name || "Manju"} ({user?.role || "Platform Admin"})</strong>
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

      {/* Main Grid: Sidebar + Content */}
      <div style={{ display: "grid", gridTemplateColumns: "240px 1fr", minHeight: "calc(100vh - 42px)" }}>
        {/* Left Sidebar matching exact specification categories */}
        <aside style={{
          background: theme === "light" ? "#FFFFFF" : "rgba(13, 16, 23, 0.95)",
          borderRight: "1px solid " + (theme === "light" ? "#E2E8F0" : "rgba(255, 255, 255, 0.08)"),
          padding: "20px 12px",
          display: "flex",
          flexDirection: "column",
          gap: "20px"
        }}>
          {/* Section 1: OPERATE */}
          <div>
            <p style={{ fontFamily: "monospace", fontSize: "10px", letterSpacing: "0.12em", color: theme === "light" ? "#475569" : "#64748B", textTransform: "uppercase", marginBottom: "8px", paddingLeft: "8px", fontWeight: 700 }}>
              OPERATE
            </p>
            <nav style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
              <a
                href="#"
                onClick={(e) => { e.preventDefault(); changeTab("tenants"); }}
                style={{
                  display: "block",
                  padding: "8px 12px",
                  borderRadius: "8px",
                  fontSize: "13.5px",
                  fontWeight: activeTab === "tenants" ? 700 : 600,
                  color: activeTab === "tenants" ? "#0284C7" : (theme === "light" ? "#334155" : "#94A3B8"),
                  background: activeTab === "tenants" ? (theme === "light" ? "#E0F2FE" : "rgba(56, 189, 248, 0.12)") : "transparent",
                  textDecoration: "none"
                }}
              >
                Tenants
              </a>
              <a
                href="#"
                onClick={(e) => { e.preventDefault(); setShowWizard(true); }}
                style={{
                  display: "block",
                  padding: "8px 12px",
                  borderRadius: "8px",
                  fontSize: "13.5px",
                  fontWeight: 600,
                  color: theme === "light" ? "#334155" : "#94A3B8",
                  textDecoration: "none"
                }}
              >
                Provisioning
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
                  <span>Catalog</span>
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
                onClick={(e) => { e.preventDefault(); changeTab("integrations"); }}
                style={{
                  display: "block",
                  padding: "8px 12px",
                  borderRadius: "8px",
                  fontSize: "13.5px",
                  fontWeight: activeTab === "integrations" ? 700 : 600,
                  color: activeTab === "integrations" ? "#0284C7" : (theme === "light" ? "#334155" : "#94A3B8"),
                  background: activeTab === "integrations" ? (theme === "light" ? "#E0F2FE" : "rgba(56, 189, 248, 0.12)") : "transparent",
                  textDecoration: "none"
                }}
              >
                Integrations
              </a>
            </nav>
          </div>

          {/* Section 2: MONITOR */}
          <div>
            <p style={{ fontFamily: "monospace", fontSize: "10px", letterSpacing: "0.12em", color: theme === "light" ? "#475569" : "#64748B", textTransform: "uppercase", marginBottom: "8px", paddingLeft: "8px", fontWeight: 700 }}>
              MONITOR
            </p>
            <nav style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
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
              <a
                href="#"
                onClick={(e) => { e.preventDefault(); changeTab("quality"); }}
                style={{
                  display: "block",
                  padding: "8px 12px",
                  borderRadius: "8px",
                  fontSize: "13.5px",
                  fontWeight: activeTab === "quality" ? 700 : 600,
                  color: activeTab === "quality" ? "#0284C7" : (theme === "light" ? "#334155" : "#94A3B8"),
                  background: activeTab === "quality" ? (theme === "light" ? "#E0F2FE" : "rgba(56, 189, 248, 0.12)") : "transparent",
                  textDecoration: "none"
                }}
              >
                Quality
              </a>
              <a
                href="#"
                onClick={(e) => { e.preventDefault(); changeTab("alerts"); }}
                style={{
                  display: "block",
                  padding: "8px 12px",
                  borderRadius: "8px",
                  fontSize: "13.5px",
                  fontWeight: activeTab === "alerts" ? 700 : 600,
                  color: activeTab === "alerts" ? "#0284C7" : (theme === "light" ? "#334155" : "#94A3B8"),
                  background: activeTab === "alerts" ? (theme === "light" ? "#E0F2FE" : "rgba(56, 189, 248, 0.12)") : "transparent",
                  textDecoration: "none"
                }}
              >
                Alerts
              </a>
            </nav>
          </div>

          {/* Section 3: CONFIGURE */}
          <div>
            <p style={{ fontFamily: "monospace", fontSize: "10px", letterSpacing: "0.12em", color: theme === "light" ? "#475569" : "#64748B", textTransform: "uppercase", marginBottom: "8px", paddingLeft: "8px", fontWeight: 700 }}>
              CONFIGURE
            </p>
            <nav style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
              <a
                href="#"
                onClick={(e) => { e.preventDefault(); changeTab("prompts"); }}
                style={{
                  display: "block",
                  padding: "8px 12px",
                  borderRadius: "8px",
                  fontSize: "13.5px",
                  fontWeight: activeTab === "prompts" ? 700 : 600,
                  color: activeTab === "prompts" ? "#0284C7" : (theme === "light" ? "#334155" : "#94A3B8"),
                  background: activeTab === "prompts" ? (theme === "light" ? "#E0F2FE" : "rgba(56, 189, 248, 0.12)") : "transparent",
                  textDecoration: "none"
                }}
              >
                Prompts
              </a>
              <a
                href="#"
                onClick={(e) => { e.preventDefault(); changeTab("metering"); }}
                style={{
                  display: "block",
                  padding: "8px 12px",
                  borderRadius: "8px",
                  fontSize: "13.5px",
                  fontWeight: activeTab === "metering" ? 700 : 600,
                  color: activeTab === "metering" ? "#0284C7" : (theme === "light" ? "#334155" : "#94A3B8"),
                  background: activeTab === "metering" ? (theme === "light" ? "#E0F2FE" : "rgba(56, 189, 248, 0.12)") : "transparent",
                  textDecoration: "none"
                }}
              >
                Metering export
              </a>
            </nav>
          </div>
        </aside>

        {/* Main Content Workspace */}
        <main style={{ padding: "24px", maxWidth: "1100px" }}>
          {showTutorial && <TutorialModal onClose={() => setShowTutorial(false)} />}

          {showWizard && (
            <Wizard
              onClose={() => setShowWizard(false)}
              onSuccess={() => {
                fetchTenants();
                setShowWizard(false);
              }}
            />
          )}

          {activeTab === "catalog" && <Catalog tenants={tenants} />}
          {activeTab === "uploaded_catalog" && <UploadedCatalogViewer />}
          {(activeTab === "usage" || activeTab === "integrations") && <Usage />}
          {activeTab === "prompts" && <Prompts />}
          {(activeTab === "alerts" || activeTab === "quality" || activeTab === "metering") && <Alerts />}

          {activeTab === "tenants" && (
            <div>
              {/* Header */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
                <div>
                  <h2 style={{ fontSize: "22px", fontWeight: 700, margin: 0, color: theme === "light" ? "#0F172A" : "#F8FAFC" }}>
                    All tenants <span style={{ fontSize: "14px", fontWeight: 400, color: theme === "light" ? "#64748B" : "#94A3B8" }}>· {tenants.length > 0 ? tenants.length : 12} active</span>
                  </h2>
                </div>
                <button
                  onClick={() => setShowWizard(true)}
                  style={{
                    background: "linear-gradient(135deg, #0EA5E9, #0284C7)",
                    color: "#fff",
                    border: "none",
                    padding: "10px 18px",
                    borderRadius: "8px",
                    fontSize: "13px",
                    fontWeight: 700,
                    cursor: "pointer"
                  }}
                >
                  + Launch 8-Step Provisioning Wizard
                </button>
              </div>

              {/* Specification Table Matching Wireframe */}
              <div style={{
                background: theme === "light" ? "#FFFFFF" : "rgba(18, 22, 32, 0.85)",
                border: "1px solid " + (theme === "light" ? "#E2E8F0" : "rgba(255, 255, 255, 0.08)"),
                borderRadius: "12px",
                overflow: "hidden",
                boxShadow: theme === "light" ? "0 4px 14px rgba(0,0,0,0.03)" : "0 20px 40px rgba(0,0,0,0.5)",
                marginBottom: "24px"
              }}>
                <table style={{ width: "100%", borderCollapse: "collapse", color: theme === "light" ? "#0F172A" : "#F8FAFC", fontSize: "13px" }}>
                  <thead>
                    <tr style={{ background: theme === "light" ? "#F8FAFC" : "rgba(0,0,0,0.4)", borderBottom: "1px solid " + (theme === "light" ? "#E2E8F0" : "rgba(255,255,255,0.08)"), textTransform: "uppercase", fontFamily: "monospace", fontSize: "11px", color: theme === "light" ? "#475569" : "#94A3B8", textAlign: "left" }}>
                      <th style={{ padding: "12px 16px" }}>TENANT</th>
                      <th style={{ padding: "12px 16px" }}>TYPE</th>
                      <th style={{ padding: "12px 16px" }}>AGENTS</th>
                      <th style={{ padding: "12px 16px" }}>UNITS</th>
                      <th style={{ padding: "12px 16px" }}>MTD UNITS</th>
                      <th style={{ padding: "12px 16px" }}>STATE</th>
                    </tr>
                  </thead>
                  <tbody>
                    {/* Render Specification Sample Hierarchy Rows */}
                    {sampleHierarchy.map((org) => (
                      <Fragment key={org.id}>
                        <tr style={{ borderBottom: "1px solid " + (theme === "light" ? "#E2E8F0" : "rgba(255,255,255,0.05)") }}>
                          <td style={{ padding: "12px 16px", fontWeight: 700, color: theme === "light" ? "#0F172A" : "#F8FAFC" }}>{org.name}</td>
                          <td style={{ padding: "12px 16px", fontFamily: "monospace", color: theme === "light" ? "#64748B" : "#94A3B8" }}>{org.type}</td>
                          <td style={{ padding: "12px 16px", fontFamily: "monospace", color: theme === "light" ? "#334155" : "#E2E8F0" }}>{org.agents}</td>
                          <td style={{ padding: "12px 16px", fontFamily: "monospace", color: theme === "light" ? "#0F172A" : "#F8FAFC" }}>{org.units}</td>
                          <td style={{ padding: "12px 16px", fontFamily: "monospace", color: theme === "light" ? "#0F172A" : "#F8FAFC" }}>{org.mtdUnits}</td>
                          <td style={{ padding: "12px 16px" }}>
                            <span style={{
                              display: "inline-block",
                              padding: "2px 10px",
                              borderRadius: "999px",
                              fontFamily: "monospace",
                              fontSize: "11px",
                              fontWeight: 700,
                              background: org.stateClass === "pil-ok" ? "#ECFDF5" : org.stateClass === "pil-wn" ? "#FEF3C7" : "#FFF1F2",
                              color: org.stateClass === "pil-ok" ? "#059669" : org.stateClass === "pil-wn" ? "#D97706" : "#E11D48",
                              border: `1px solid ${org.stateClass === "pil-ok" ? "#A7F3D0" : org.stateClass === "pil-wn" ? "#FDE68A" : "#FECDD3"}`
                            }}>
                              {org.state}
                            </span>
                          </td>
                        </tr>
                        {org.children.map((child) => (
                          <tr key={child.id} style={{ borderBottom: "1px solid " + (theme === "light" ? "#E2E8F0" : "rgba(255,255,255,0.05)"), background: theme === "light" ? "#F8FAFC" : "rgba(255,255,255,0.01)" }}>
                            <td style={{ padding: "10px 16px 10px 32px", color: theme === "light" ? "#475569" : "#94A3B8" }}>{child.name}</td>
                            <td style={{ padding: "10px 16px", fontFamily: "monospace", color: theme === "light" ? "#64748B" : "#64748B" }}>{child.type}</td>
                            <td style={{ padding: "10px 16px", fontFamily: "monospace", color: theme === "light" ? "#334155" : "#E2E8F0" }}>{child.agents}</td>
                            <td style={{ padding: "10px 16px", fontFamily: "monospace", color: theme === "light" ? "#0F172A" : "#F8FAFC" }}>{child.units}</td>
                            <td style={{ padding: "10px 16px", fontFamily: "monospace", color: theme === "light" ? "#0F172A" : "#F8FAFC" }}>{child.mtdUnits}</td>
                            <td style={{ padding: "10px 16px" }}>
                              <span style={{
                                display: "inline-block",
                                padding: "2px 10px",
                                borderRadius: "999px",
                                fontFamily: "monospace",
                                fontSize: "11px",
                                fontWeight: 700,
                                background: child.stateClass === "pil-ok" ? "#ECFDF5" : "#FEF3C7",
                                color: child.stateClass === "pil-ok" ? "#059669" : "#D97706",
                                border: `1px solid ${child.stateClass === "pil-ok" ? "#A7F3D0" : "#FDE68A"}`
                              }}>
                                {child.state}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </Fragment>
                    ))}

                    {/* Render Database Tenants Dynamically */}
                    {tenants.map((t) => (
                      <tr key={t.id} style={{ borderBottom: "1px solid " + (theme === "light" ? "#E2E8F0" : "rgba(255,255,255,0.05)") }}>
                        <td style={{ padding: "12px 16px", fontWeight: 700, color: theme === "light" ? "#0F172A" : "#F8FAFC" }}>{t.name}</td>
                        <td style={{ padding: "12px 16px", fontFamily: "monospace", color: theme === "light" ? "#64748B" : "#94A3B8" }}>{t.type || "type_a"}</td>
                        <td style={{ padding: "12px 16px", fontFamily: "monospace", color: theme === "light" ? "#334155" : "#E2E8F0" }}>A1 · A2 · A3 · A4 · A5</td>
                        <td style={{ padding: "12px 16px", fontFamily: "monospace", color: theme === "light" ? "#0F172A" : "#F8FAFC" }}>50</td>
                        <td style={{ padding: "12px 16px", fontFamily: "monospace", color: theme === "light" ? "#0F172A" : "#F8FAFC" }}>12,400</td>
                        <td style={{ padding: "12px 16px" }}>
                          <span style={{
                            display: "inline-block",
                            padding: "2px 10px",
                            borderRadius: "999px",
                            fontFamily: "monospace",
                            fontSize: "11px",
                            fontWeight: 700,
                            background: "#ECFDF5",
                            color: "#059669",
                            border: "1px solid #A7F3D0"
                          }}>
                            {t.status || "active"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Security & System Rules Box */}
              <div style={{
                background: theme === "light" ? "#FFFFFF" : "rgba(18, 22, 32, 0.85)",
                border: "1px solid " + (theme === "light" ? "#E2E8F0" : "rgba(255, 255, 255, 0.08)"),
                borderRadius: "12px",
                padding: "20px",
                boxShadow: theme === "light" ? "0 4px 14px rgba(0,0,0,0.03)" : "none"
              }}>
                <span style={{ fontFamily: "monospace", fontSize: "11px", color: "#0284C7", fontWeight: 700, letterSpacing: "0.08em" }}>
                  NON-NEGOTIABLE SECURITY & TENANT SCOPING RULES
                </span>
                <h3 style={{ fontSize: "16px", margin: "6px 0 12px 0", color: theme === "light" ? "#0F172A" : "#F8FAFC" }}>Every Request Enforces Row-Level Isolation (RLS)</h3>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: "10px" }}>
                  <div style={{ background: theme === "light" ? "#F8FAFC" : "rgba(0,0,0,0.3)", padding: "10px", borderRadius: "8px", fontSize: "12px", color: theme === "light" ? "#334155" : "#94A3B8", border: "1px solid " + (theme === "light" ? "#E2E8F0" : "rgba(255,255,255,0.05)") }}>
                    🔒 tenant_id filter on every DB query
                  </div>
                  <div style={{ background: theme === "light" ? "#F8FAFC" : "rgba(0,0,0,0.3)", padding: "10px", borderRadius: "8px", fontSize: "12px", color: theme === "light" ? "#334155" : "#94A3B8", border: "1px solid " + (theme === "light" ? "#E2E8F0" : "rgba(255,255,255,0.05)") }}>
                    ⚙️ Config-driven agent behavior
                  </div>
                  <div style={{ background: theme === "light" ? "#F8FAFC" : "rgba(0,0,0,0.3)", padding: "10px", borderRadius: "8px", fontSize: "12px", color: theme === "light" ? "#334155" : "#94A3B8", border: "1px solid " + (theme === "light" ? "#E2E8F0" : "rgba(255,255,255,0.05)") }}>
                    📊 One usage_events row per billable call
                  </div>
                  <div style={{ background: theme === "light" ? "#F8FAFC" : "rgba(0,0,0,0.3)", padding: "10px", borderRadius: "8px", fontSize: "12px", color: theme === "light" ? "#334155" : "#94A3B8", border: "1px solid " + (theme === "light" ? "#E2E8F0" : "rgba(255,255,255,0.05)") }}>
                    🛑 Central opt-out controls
                  </div>
                </div>
              </div>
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
                  body: JSON.stringify({ email: user?.email || "admin@platform.com", newPassword })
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
                  value={user?.email || "admin@platform.com"}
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
