"use client";

import { useState } from "react";
import { AnimatedVideoPlayer } from "./AnimatedVideoPlayer";

interface TutorialModalProps {
  onClose: () => void;
}

export function TutorialModal({ onClose }: TutorialModalProps) {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      id: "intro",
      title: "👋 Welcome to the Multi-Tenant AI Agent Platform",
      badge: "OVERVIEW",
      description:
        "This platform provides 5 specialized AI Agents working on a multi-tenant backbone to automate outbound sales, call compliance, lead reactivation, ad audience syncing, and partner catalog distribution.",
      highlights: [
        "100% Tenant Data Isolation (Row-Level Security)",
        "Zero-Hallucination Grounded AI (Google Gemini 1.5 Flash)",
        "Role-Gated Scoped Views for Admins, Reviewers, Managers & Operators"
      ]
    },
    {
      id: "a1",
      title: "🎧 Agent A1 — CALL-ASSIST (Live Real-Time Q&A)",
      badge: "AGENT A1",
      description:
        "Agent A1 is a real-time grounded assistant used by sales operators during live phone calls. It instantly searches your company's product catalog and returns verified factual answers in <1.3 seconds.",
      highlights: [
        "Eliminates operator guesswork & puts an end to long call holds",
        "Strict Grounded Retrieval with zero AI hallucinations",
        "Automatic prohibited-claim post-check blocklist"
      ]
    },
    {
      id: "a2",
      title: "🎙️ Agent A2 — CALL-INTEL (Compliance & Scorecards)",
      badge: "AGENT A2",
      description:
        "Agent A2 processes recorded calls. It runs a Duration Gate (<15s skip to save API costs), transcribes audio with Speaker Diarization (Operator vs Customer), and generates 0–100% compliance scorecards.",
      highlights: [
        "Speaker-Aware Contextual Analysis (Penalizes ONLY Operator line violations)",
        "Deducts 40 points for prohibited claims (e.g. '100% guaranteed return')",
        "Live SLA flag queue for compliance reviewers"
      ]
    },
    {
      id: "a3",
      title: "📣 Agent A3 — REACTIVATE (Lead Sequences & Interrupt)",
      badge: "AGENT A3",
      description:
        "Agent A3 runs patient multi-day follow-up messaging sequences over dormant unsold leads. Its Parallel Reply Interrupt Watch halts automated campaigns in <60 seconds when a lead replies!",
      highlights: [
        "Batch lead importer with deduplication & pre-send suppression checks",
        "Parallel Reply Interrupt Watch halts sequences in <450ms on reply",
        "Triggers urgent Sales Operator Takeover Alert"
      ]
    },
    {
      id: "a4",
      title: "🎯 Agent A4 — AUDIENCE-SYNC (SHA-256 Privacy Hashing)",
      badge: "AGENT A4",
      description:
        "Agent A4 carries closed sales outcomes back to Meta (Facebook/Instagram) CAPI and Google Ads. It hashes emails, phone numbers, and names into 64-character SHA-256 hex strings before sending.",
      highlights: [
        "100% GDPR, CCPA & DPDP privacy compliance (zero plaintext egress)",
        "Lowers Facebook & Google ad costs by 30-50% via Lookalike Audiences",
        "Requires 3-precondition consent checklist before activation"
      ]
    },
    {
      id: "a5",
      title: "🌐 Agent A5 — NETWORK-VIEW (Partner Catalog Distribution)",
      badge: "AGENT A5",
      description:
        "Agent A5 broadcasts catalog truth rules and pricing to authorized partner distribution networks and prevents duplicate partner lead submissions across affiliate feeds.",
      highlights: [
        "Broadcasts inventory & pricing updates within configurable windows",
        "Immutable cross-partner submission deduplication index",
        "Consent-gated aggregate policy summary views"
      ]
    },
    {
      id: "wizard",
      title: "⚙️ Admin Console & 8-Step Provisioning Wizard",
      badge: "ADMIN CONSOLE",
      description:
        "The Admin Console allows non-technical staff to provision new tenants in under 45 minutes without writing any code or editing workflows.",
      highlights: [
        "8-Step Guided Provisioning Flow",
        "Step 7 Blocking Benchmark Gate (human sign-off required)",
        "Prompt Versioning & Rollback without code deployment"
      ]
    }
  ];

  const step = steps[activeStep];

  return (
    <div style={{
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: "rgba(0, 0, 0, 0.85)",
      backdropFilter: "blur(12px)",
      zIndex: 9999,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "20px"
    }}>
      <div style={{
        background: "rgba(18, 22, 32, 0.95)",
        border: "1px solid rgba(56, 189, 248, 0.3)",
        borderRadius: "20px",
        maxWidth: "920px",
        width: "100%",
        boxShadow: "0 25px 60px rgba(0, 0, 0, 0.8)",
        overflow: "hidden"
      }}>
        {/* Modal Header */}
        <div style={{
          background: "rgba(13, 16, 23, 0.95)",
          padding: "16px 24px",
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{
              background: "linear-gradient(135deg, #0EA5E9, #6366F1)",
              color: "#fff",
              padding: "4px 10px",
              borderRadius: "999px",
              fontSize: "11px",
              fontWeight: 800,
              letterSpacing: "0.08em"
            }}>
              🎓 FIRST-TIME TUTORIAL & LIVE VIDEO DEMO ({activeStep + 1}/{steps.length})
            </span>
          </div>
          <button
            onClick={onClose}
            style={{
              background: "rgba(255, 255, 255, 0.08)",
              border: "1px solid rgba(255, 255, 255, 0.15)",
              color: "#94A3B8",
              borderRadius: "50%",
              width: "32px",
              height: "32px",
              cursor: "pointer",
              fontWeight: 700
            }}
          >
            ✕
          </button>
        </div>

        {/* Modal Body */}
        <div style={{ padding: "24px", display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: "24px" }}>
          {/* Left Column: Live Animated Video Player */}
          <div>
            <AnimatedVideoPlayer stepId={step.id} stepTitle={step.badge} />

            {/* Step Navigation Indicators */}
            <div style={{ display: "flex", gap: "6px", marginTop: "16px", justifyContent: "center" }}>
              {steps.map((s, idx) => (
                <button
                  key={s.id}
                  onClick={() => setActiveStep(idx)}
                  style={{
                    width: idx === activeStep ? "24px" : "8px",
                    height: "8px",
                    borderRadius: "999px",
                    background: idx === activeStep ? "#38BDF8" : "rgba(255, 255, 255, 0.2)",
                    border: "none",
                    cursor: "pointer",
                    transition: "all 0.3s ease"
                  }}
                />
              ))}
            </div>
          </div>

          {/* Right Column: Step Explanation & Key Highlights */}
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <span style={{
                background: "rgba(56, 189, 248, 0.15)",
                color: "#38BDF8",
                padding: "2px 8px",
                borderRadius: "4px",
                fontSize: "11px",
                fontWeight: 700,
                fontFamily: "monospace"
              }}>
                {step.badge}
              </span>
              <h3 style={{ fontSize: "18px", fontWeight: 700, margin: "8px 0", color: "#F8FAFC" }}>
                {step.title}
              </h3>
              <p style={{ color: "#94A3B8", fontSize: "13px", lineHeight: "1.6", marginBottom: "16px" }}>
                {step.description}
              </p>

              <h4 style={{ color: "#38BDF8", fontSize: "12.5px", margin: "0 0 8px 0" }}>⚡ Key Features & Business Impact:</h4>
              <ul style={{ listStyleType: "none", padding: 0, margin: 0 }}>
                {step.highlights.map((h, i) => (
                  <li key={i} style={{ color: "#E2E8F0", fontSize: "12px", marginBottom: "6px", display: "flex", alignItems: "center", gap: "6px" }}>
                    <span style={{ color: "#34D399", fontWeight: 800 }}>✓</span> {h}
                  </li>
                ))}
              </ul>
            </div>

            {/* Next / Previous Controls */}
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: "20px", paddingTop: "16px", borderTop: "1px solid rgba(255, 255, 255, 0.08)" }}>
              <button
                onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
                disabled={activeStep === 0}
                style={{
                  background: "rgba(255, 255, 255, 0.08)",
                  border: "1px solid rgba(255, 255, 255, 0.15)",
                  color: activeStep === 0 ? "#64748B" : "#FFF",
                  padding: "8px 16px",
                  borderRadius: "8px",
                  fontSize: "12.5px",
                  fontWeight: 700,
                  cursor: activeStep === 0 ? "not-allowed" : "pointer"
                }}
              >
                ← Previous
              </button>

              {activeStep < steps.length - 1 ? (
                <button
                  onClick={() => setActiveStep(activeStep + 1)}
                  style={{
                    background: "linear-gradient(135deg, #0EA5E9, #0284C7)",
                    color: "#FFF",
                    border: "none",
                    padding: "8px 18px",
                    borderRadius: "8px",
                    fontSize: "12.5px",
                    fontWeight: 700,
                    cursor: "pointer"
                  }}
                >
                  Next Step →
                </button>
              ) : (
                <button
                  onClick={onClose}
                  style={{
                    background: "linear-gradient(135deg, #10B981, #059669)",
                    color: "#FFF",
                    border: "none",
                    padding: "8px 18px",
                    borderRadius: "8px",
                    fontSize: "12.5px",
                    fontWeight: 700,
                    cursor: "pointer"
                  }}
                >
                  🚀 Start Using Platform
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
