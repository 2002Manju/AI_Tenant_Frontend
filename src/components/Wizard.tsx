"use client";

import { useState } from "react";
import { getApiBaseUrl } from "@/config/api";

interface WizardProps {
  onClose: () => void;
  onSuccess: () => void;
}

export function Wizard({ onClose, onSuccess }: WizardProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Form State across 8 Steps with friendly test defaults
  const [formData, setFormData] = useState({
    // Step 1
    name: "Test Sales Org",
    slug: "test-sales-org",
    parentTenantId: "",

    // Step 2
    registrationNumber: "REG-TEST-9981",
    timezone: "Asia/Kolkata",
    retentionDays: 365,

    // Step 3: Agents
    enabledAgents: ["call_assist", "call_intel"],

    // Step 4: Storage
    storageBucket: "tenant-documents-bucket",

    // Step 5: Admin User (Pre-filled with test email!)
    adminName: "Test Administrator",
    adminEmail: "admin@test.com",

    // Step 6: Security Policy Blocklist
    prohibitedClaims: "100% guaranteed return, zero risk, instant payout",

    // Step 7: Benchmark Sign-off Gate
    benchmarkPassed: true,
    benchmarkNotes: "All compliance checks verified against target domain specs.",

    // Step 8: Activation Status
    status: "active"
  });

  const stepsList = [
    { num: 1, title: "Identity & Hierarchy", desc: "Name, slug & parent scope" },
    { num: 2, title: "Regional Settings", desc: "Timezone, retention & registration" },
    { num: 3, title: "Agent Entitlements", desc: "Enable A1–A5 sales agents" },
    { num: 4, title: "Storage Provisioning", desc: "Isolated Supabase document bucket" },
    { num: 5, title: "Initial Admin User", desc: "Tenant administrator credentials" },
    { num: 6, title: "Security Blocklist", desc: "Prohibited claim keywords" },
    { num: 7, title: "Benchmark Gate", desc: "Compliance sign-off checklist" },
    { num: 8, title: "Review & Activate", desc: "Final verification & deployment" },
  ];

  function toggleAgent(agentKey: string) {
    setFormData((prev) => {
      const agents = prev.enabledAgents.includes(agentKey)
        ? prev.enabledAgents.filter((a) => a !== agentKey)
        : [...prev.enabledAgents, agentKey];
      return { ...prev, enabledAgents: agents };
    });
  }

  async function handleFinalSubmit() {
    if (!formData.benchmarkPassed) {
      setError("Step 7 Benchmark Sign-Off Gate is required before activating tenant.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const baseUrl = getApiBaseUrl();
      const res = await fetch(`${baseUrl}/api/v1/tenants`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-user-role": "platform_admin"
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (data.success) {
        onSuccess();
        onClose();
      } else {
        setError(data.error || "Failed to provision tenant.");
      }
    } catch (err) {
      setError(`Backend API Server is not reachable at ${getApiBaseUrl()}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{
      position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
      background: "rgba(15, 23, 42, 0.4)", backdropFilter: "blur(6px)",
      display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200, padding: "20px"
    }}>
      <div style={{
        background: "#FFFFFF", border: "1px solid #E2E8F0",
        borderRadius: "20px", width: "100%", maxWidth: "800px",
        maxHeight: "90vh", display: "flex", flexDirection: "column", overflow: "hidden",
        boxShadow: "0 20px 40px rgba(0, 0, 0, 0.1)"
      }}>
        {/* Header */}
        <div style={{ padding: "24px 32px", borderBottom: "1px solid #E2E8F0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <span style={{ fontSize: "10px", fontWeight: "700", color: "#0284C7", letterSpacing: "0.12em", textTransform: "uppercase" }}>
              STEP {currentStep} OF 8 · GUIDED PROVISIONING WIZARD
            </span>
            <h2 style={{ fontSize: "20px", fontWeight: "800", marginTop: "2px", color: "#0F172A" }}>
              {stepsList[currentStep - 1].title}
            </h2>
          </div>
          <button onClick={onClose} style={{ background: "transparent", border: "none", color: "#64748B", fontSize: "20px", cursor: "pointer", fontWeight: 700 }}>✕</button>
        </div>

        {/* Progress Tracker Bar */}
        <div style={{ display: "flex", background: "#F8FAFC", borderBottom: "1px solid #E2E8F0" }}>
          {stepsList.map((s) => (
            <div
              key={s.num}
              onClick={() => setCurrentStep(s.num)}
              style={{
                flex: 1, padding: "10px 4px", textAlign: "center", cursor: "pointer",
                borderBottom: currentStep === s.num ? "3px solid #0284C7" : "3px solid transparent",
                background: currentStep === s.num ? "#E0F2FE" : "transparent",
                color: currentStep === s.num ? "#0284C7" : (s.num < currentStep ? "#059669" : "#64748B"),
                fontSize: "11px", fontWeight: "700"
              }}
            >
              Step {s.num}
            </div>
          ))}
        </div>

        {/* Form Body */}
        <div style={{ padding: "32px", flex: 1, overflowY: "auto" }}>
          {error && (
            <div style={{ background: "#FFF1F2", border: "1px solid #FECDD3", color: "#E11D48", padding: "10px 14px", borderRadius: "8px", fontSize: "13px", marginBottom: "20px" }}>
              {error}
            </div>
          )}

          {/* STEP 1 */}
          {currentStep === 1 && (
            <div>
              <h3 style={{ fontSize: "16px", marginBottom: "16px", color: "#0F172A", fontWeight: 700 }}>Tenant Identity & Hierarchy Scope</h3>
              <div style={{ marginBottom: "16px" }}>
                <label style={{ display: "block", fontSize: "12px", color: "#334155", marginBottom: "6px", fontWeight: 700 }}>Organization Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({
                    ...formData,
                    name: e.target.value,
                    slug: e.target.value.toLowerCase().replace(/[^a-z0-9]/g, "-")
                  })}
                  placeholder="e.g. Apex Financial Corp"
                  style={{ width: "100%", padding: "12px", background: "#FFFFFF", border: "1px solid #CBD5E1", borderRadius: "8px", color: "#0F172A" }}
                />
              </div>
              <div style={{ marginBottom: "16px" }}>
                <label style={{ display: "block", fontSize: "12px", color: "#334155", marginBottom: "6px", fontWeight: 700 }}>Tenant Slug (Unique URL Handle) *</label>
                <input
                  type="text"
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  placeholder="apex-financial"
                  style={{ width: "100%", padding: "12px", background: "#FFFFFF", border: "1px solid #CBD5E1", borderRadius: "8px", color: "#0F172A" }}
                />
              </div>
            </div>
          )}

          {/* STEP 2 */}
          {currentStep === 2 && (
            <div>
              <h3 style={{ fontSize: "16px", marginBottom: "16px", color: "#0F172A", fontWeight: 700 }}>Regional & Compliance Metadata</h3>
              <div style={{ marginBottom: "16px" }}>
                <label style={{ display: "block", fontSize: "12px", color: "#334155", marginBottom: "6px", fontWeight: 700 }}>Catalog Registration Number</label>
                <input
                  type="text"
                  value={formData.registrationNumber}
                  onChange={(e) => setFormData({ ...formData, registrationNumber: e.target.value })}
                  placeholder="REG-88492-IN"
                  style={{ width: "100%", padding: "12px", background: "#FFFFFF", border: "1px solid #CBD5E1", borderRadius: "8px", color: "#0F172A" }}
                />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "12px", color: "#334155", marginBottom: "6px", fontWeight: 700 }}>Timezone</label>
                  <select
                    value={formData.timezone}
                    onChange={(e) => setFormData({ ...formData, timezone: e.target.value })}
                    style={{ width: "100%", padding: "12px", background: "#FFFFFF", border: "1px solid #CBD5E1", borderRadius: "8px", color: "#0F172A" }}
                  >
                    <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
                    <option value="America/New_York">America/New_York (EST)</option>
                    <option value="Europe/London">Europe/London (GMT)</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "12px", color: "#334155", marginBottom: "6px", fontWeight: 700 }}>Data Retention (Days)</label>
                  <input
                    type="number"
                    value={formData.retentionDays}
                    onChange={(e) => setFormData({ ...formData, retentionDays: parseInt(e.target.value) || 365 })}
                    style={{ width: "100%", padding: "12px", background: "#FFFFFF", border: "1px solid #CBD5E1", borderRadius: "8px", color: "#0F172A" }}
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {currentStep === 3 && (
            <div>
              <h3 style={{ fontSize: "16px", marginBottom: "16px", color: "#0F172A", fontWeight: 700 }}>Agent Entitlements & Runtime Toggles</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {[
                  { key: "call_assist", name: "A1: CALL-ASSIST", desc: "Live operator grounded Q&A document search engine" },
                  { key: "call_intel", name: "A2: CALL-INTEL", desc: "Speech transcription & deterministic scoring rule engine" },
                  { key: "reactivate", name: "A3: REACTIVATE", desc: "Outbound lead follow-up sequences with 60s reply interrupt" },
                  { key: "audience_sync", name: "A4: AUDIENCE-SYNC", desc: "Client-side SHA-256 hashed ad audience sync engine" },
                  { key: "network_view", name: "A5: NETWORK-VIEW", desc: "Partner distribution catalog truth broadcast" },
                ].map((a) => (
                  <div
                    key={a.key}
                    onClick={() => toggleAgent(a.key)}
                    style={{
                      background: formData.enabledAgents.includes(a.key) ? "#EFF6FF" : "#F8FAFC",
                      border: formData.enabledAgents.includes(a.key) ? "1px solid #0284C7" : "1px solid #E2E8F0",
                      padding: "14px", borderRadius: "10px", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center"
                    }}
                  >
                    <div>
                      <strong style={{ fontSize: "14px", display: "block", color: "#0F172A" }}>{a.name}</strong>
                      <span style={{ fontSize: "12px", color: "#475569" }}>{a.desc}</span>
                    </div>
                    <input type="checkbox" checked={formData.enabledAgents.includes(a.key)} readOnly />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STEP 4 */}
          {currentStep === 4 && (
            <div>
              <h3 style={{ fontSize: "16px", marginBottom: "16px", color: "#0F172A", fontWeight: 700 }}>Isolated Storage Bucket Provisioning</h3>
              <p style={{ fontSize: "13px", color: "#475569", marginBottom: "16px" }}>
                Documents uploaded for Agent A1 RAG retrieval will be stored in an isolated tenant path.
              </p>
              <div style={{ background: "#F8FAFC", padding: "16px", borderRadius: "8px", border: "1px solid #E2E8F0" }}>
                <span style={{ fontSize: "11px", color: "#0284C7", textTransform: "uppercase", fontWeight: 700 }}>Target Storage Path</span>
                <p style={{ fontFamily: "monospace", fontSize: "13px", color: "#059669", marginTop: "4px", fontWeight: 700 }}>
                  supabase://catalog_documents/{formData.slug || "tenant-slug"}/
                </p>
              </div>
            </div>
          )}

          {/* STEP 5 */}
          {currentStep === 5 && (
            <div>
              <h3 style={{ fontSize: "16px", marginBottom: "16px", color: "#0F172A", fontWeight: 700 }}>Primary Tenant Administrator Account</h3>
              <p style={{ fontSize: "12px", color: "#475569", marginBottom: "16px" }}>
                💡 <strong>Testing Note</strong>: You can enter any dummy or personal email format (like <code>admin@test.com</code> or <code>myemail@gmail.com</code>). You do NOT need a real company domain!
              </p>
              <div style={{ marginBottom: "16px" }}>
                <label style={{ display: "block", fontSize: "12px", color: "#334155", marginBottom: "6px", fontWeight: 700 }}>Admin Full Name</label>
                <input
                  type="text"
                  value={formData.adminName}
                  onChange={(e) => setFormData({ ...formData, adminName: e.target.value })}
                  placeholder="e.g. Test Administrator"
                  style={{ width: "100%", padding: "12px", background: "#FFFFFF", border: "1px solid #CBD5E1", borderRadius: "8px", color: "#0F172A" }}
                />
              </div>
              <div style={{ marginBottom: "16px" }}>
                <label style={{ display: "block", fontSize: "12px", color: "#334155", marginBottom: "6px", fontWeight: 700 }}>Admin Email Address</label>
                <input
                  type="email"
                  value={formData.adminEmail}
                  onChange={(e) => setFormData({ ...formData, adminEmail: e.target.value })}
                  placeholder="admin@test.com"
                  style={{ width: "100%", padding: "12px", background: "#FFFFFF", border: "1px solid #CBD5E1", borderRadius: "8px", color: "#0F172A" }}
                />
              </div>
            </div>
          )}

          {/* STEP 6 */}
          {currentStep === 6 && (
            <div>
              <h3 style={{ fontSize: "16px", marginBottom: "16px", color: "#0F172A", fontWeight: 700 }}>Prohibited Claim Blocklist Keywords</h3>
              <p style={{ fontSize: "13px", color: "#475569", marginBottom: "12px" }}>
                Agent A1 output will automatically suppress answers containing these prohibited keywords.
              </p>
              <textarea
                rows={4}
                value={formData.prohibitedClaims}
                onChange={(e) => setFormData({ ...formData, prohibitedClaims: e.target.value })}
                style={{ width: "100%", padding: "12px", background: "#FFFFFF", border: "1px solid #CBD5E1", borderRadius: "8px", color: "#0F172A", fontSize: "13px" }}
              />
            </div>
          )}

          {/* STEP 7 - CRITICAL BENCHMARK GATE */}
          {currentStep === 7 && (
            <div>
              <h3 style={{ fontSize: "16px", marginBottom: "12px", color: "#0F172A", fontWeight: 700 }}>🛡️ Step 7 Benchmark Sign-Off Gate</h3>
              <div style={{ background: "#FEF3C7", border: "1px solid #FDE68A", padding: "16px", borderRadius: "10px", marginBottom: "20px" }}>
                <strong style={{ color: "#B45309", fontSize: "13.5px", display: "block", marginBottom: "4px" }}>
                  Mandatory Compliance Check
                </strong>
                <p style={{ fontSize: "12.5px", color: "#78350F" }}>
                  Tenant provisioning cannot be finalized until benchmark testing & regulatory sign-off are explicitly confirmed.
                </p>
              </div>

              <div
                onClick={() => setFormData({ ...formData, benchmarkPassed: !formData.benchmarkPassed })}
                style={{
                  background: formData.benchmarkPassed ? "#ECFDF5" : "#F8FAFC",
                  border: formData.benchmarkPassed ? "1px solid #059669" : "1px solid #CBD5E1",
                  padding: "16px", borderRadius: "10px", cursor: "pointer", display: "flex", gap: "12px", alignItems: "center"
                }}
              >
                <input type="checkbox" checked={formData.benchmarkPassed} readOnly style={{ width: "18px", height: "18px" }} />
                <div>
                  <strong style={{ fontSize: "14px", color: formData.benchmarkPassed ? "#059669" : "#0F172A", display: "block" }}>
                    I confirm Benchmark & Regulatory Sign-Off is Complete
                  </strong>
                  <span style={{ fontSize: "12px", color: "#475569" }}>Verifies catalog accuracy, registration validation & security policies.</span>
                </div>
              </div>
            </div>
          )}

          {/* STEP 8 */}
          {currentStep === 8 && (
            <div>
              <h3 style={{ fontSize: "16px", marginBottom: "16px", color: "#0F172A", fontWeight: 700 }}>Final Review & Tenant Deployment</h3>
              <div style={{ background: "#F8FAFC", padding: "20px", borderRadius: "12px", border: "1px solid #E2E8F0", display: "flex", flexDirection: "column", gap: "12px", color: "#0F172A" }}>
                <div><strong>Tenant Name:</strong> <span style={{ color: "#0284C7" }}>{formData.name || "N/A"}</span></div>
                <div><strong>Slug Handle:</strong> <span style={{ color: "#0284C7" }}>{formData.slug || "N/A"}</span></div>
                <div><strong>Registration No:</strong> <span>{formData.registrationNumber || "N/A"}</span></div>
                <div><strong>Timezone:</strong> <span>{formData.timezone}</span></div>
                <div><strong>Admin Email:</strong> <span style={{ color: "#D97706" }}>{formData.adminEmail}</span></div>
                <div><strong>Enabled Agents:</strong> <span style={{ color: "#059669" }}>{formData.enabledAgents.join(", ")}</span></div>
                <div><strong>Benchmark Gate Status:</strong> <span style={{ color: formData.benchmarkPassed ? "#059669" : "#E11D48", fontWeight: 700 }}>{formData.benchmarkPassed ? "PASSED & SIGNED OFF" : "PENDING"}</span></div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Navigation */}
        <div style={{ padding: "20px 32px", borderTop: "1px solid #E2E8F0", background: "#F8FAFC", display: "flex", justifyContent: "space-between" }}>
          <button
            disabled={currentStep === 1}
            onClick={() => setCurrentStep((prev) => Math.max(1, prev - 1))}
            className="secondary-button"
            style={{ width: "auto", visibility: currentStep === 1 ? "hidden" : "visible" }}
          >
            ← Back
          </button>

          {currentStep < 8 ? (
            <button
              onClick={() => {
                if (currentStep === 1 && (!formData.name || !formData.slug)) {
                  setError("Please fill out Tenant Name and Slug before continuing.");
                  return;
                }
                setError("");
                setCurrentStep((prev) => Math.min(8, prev + 1));
              }}
              className="primary-button"
            >
              Continue to Step {currentStep + 1} →
            </button>
          ) : (
            <button
              disabled={loading || !formData.benchmarkPassed}
              onClick={handleFinalSubmit}
              className="primary-button"
              style={{ background: "linear-gradient(135deg, #059669, #047857)" }}
            >
              {loading ? "Deploying Tenant..." : "🚀 Finalize & Deploy Tenant"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
