"use client";

import { useState } from "react";
import Link from "next/link";
import { getApiBaseUrl } from "@/config/api";

interface LoginProps {
  onLoginSuccess: (user: any) => void;
}

export function Login({ onLoginSuccess }: LoginProps) {
  const [email, setEmail] = useState("admin@platform.com");
  const [password, setPassword] = useState("admin123");
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState("platform_admin");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Password Reset Modal State
  const [showResetModal, setShowResetModal] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);
  const [resetSuccess, setResetSuccess] = useState("");
  const [resetError, setResetError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const baseUrl = getApiBaseUrl();
      const res = await fetch(`${baseUrl}/api/v1/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, role }),
      });

      const data = await res.json();
      if (data.success) {
        onLoginSuccess(data.user);
      } else {
        setError(data.error || "Invalid email or password");
      }
    } catch (err) {
      setError(`Cannot reach Backend API Server on ${getApiBaseUrl()}`);
    } finally {
      setLoading(false);
    }
  }

  async function handleResetPassword(e: React.FormEvent) {
    e.preventDefault();
    setResetLoading(true);
    setResetError("");
    setResetSuccess("");

    if (newPassword !== confirmPassword) {
      setResetError("New password and confirm password do not match.");
      setResetLoading(false);
      return;
    }

    if (newPassword.length < 6) {
      setResetError("Password must be at least 6 characters long.");
      setResetLoading(false);
      return;
    }

    try {
      const baseUrl = getApiBaseUrl();
      const res = await fetch(`${baseUrl}/api/v1/auth/reset-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: resetEmail || email, newPassword }),
      });

      const data = await res.json();
      if (data.success) {
        setResetSuccess(data.message || "Password reset successfully!");
        setPassword(newPassword);
        if (resetEmail) setEmail(resetEmail);
        setTimeout(() => {
          setShowResetModal(false);
          setResetSuccess("");
        }, 2000);
      } else {
        setResetError(data.error || "Password reset failed.");
      }
    } catch (err) {
      setResetError("Failed to reach server to update password.");
    } finally {
      setResetLoading(false);
    }
  }

  function applyPreset(presetEmail: string, presetRole: string) {
    setEmail(presetEmail);
    setRole(presetRole);
    setPassword("admin123");
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#F4F6F9",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "32px 20px",
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
      }}
    >
      {/* ── Outer Header (Robot Icon + Title) ── */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          marginBottom: "32px",
        }}
      >
        <div
          style={{
            width: "44px",
            height: "44px",
            background: "#EBF3FF",
            border: "1px solid #BFDBFE",
            borderRadius: "14px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "24px",
            boxShadow: "0 2px 8px rgba(0,102,255,0.08)",
          }}
        >
          🤖
        </div>
        <h1
          style={{
            fontSize: "26px",
            fontWeight: "800",
            color: "#0F172A",
            margin: 0,
            letterSpacing: "-0.02em",
          }}
        >
          AI Sales Agent Platform
        </h1>
      </div>

      {/* ── Login Card ── */}
      <div
        style={{
          background: "#FFFFFF",
          borderRadius: "20px",
          boxShadow: "0 12px 36px rgba(15, 23, 42, 0.08)",
          border: "1px solid #E5E7EB",
          padding: "40px 36px 36px",
          width: "100%",
          maxWidth: "430px",
        }}
      >
        {/* Card Header */}
        <div style={{ textAlign: "center", marginBottom: "28px" }}>
          <h2
            style={{
              fontSize: "26px",
              fontWeight: "800",
              color: "#0F172A",
              marginBottom: "6px",
              letterSpacing: "-0.02em",
            }}
          >
            Welcome back
          </h2>
          <p style={{ fontSize: "14px", color: "#64748B", margin: 0 }}>
            Sign in to your account
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div
            style={{
              background: "#FEF2F2",
              border: "1px solid #FCA5A5",
              color: "#991B1B",
              padding: "10px 14px",
              borderRadius: "10px",
              fontSize: "13px",
              marginBottom: "20px",
              fontWeight: 500,
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <span>⚠️</span>
            <span>{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit}>
          {/* Sign In Role / Account Dropdown */}
          <div style={{ marginBottom: "18px" }}>
            <label
              style={{
                display: "block",
                fontSize: "13px",
                fontWeight: "600",
                color: "#1E293B",
                marginBottom: "6px",
              }}
            >
              Sign In Role / Permission
            </label>
            <div style={{ position: "relative" }}>
              <select
                value={role}
                onChange={(e) => {
                  const selectedRole = e.target.value;
                  setRole(selectedRole);
                  if (selectedRole === "platform_admin") setEmail("admin@platform.com");
                  else if (selectedRole === "tenant_admin") setEmail("tenant_admin@apex.com");
                  else if (selectedRole === "manager") setEmail("manager@apex.com");
                  else if (selectedRole === "reviewer") setEmail("reviewer@apex.com");
                  else if (selectedRole === "operator") setEmail("operator@apex.com");
                  setPassword("admin123");
                }}
                style={{
                  width: "100%",
                  height: "46px",
                  padding: "0 14px",
                  borderRadius: "10px",
                  border: "1px solid #D1D5DB",
                  fontSize: "14px",
                  color: "#0F172A",
                  background: "#FFFFFF",
                  outline: "none",
                  cursor: "pointer",
                  appearance: "none",
                  WebkitAppearance: "none",
                  boxSizing: "border-box",
                  fontWeight: "500"
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = "#0066FF";
                  e.target.style.boxShadow = "0 0 0 3px rgba(0, 102, 255, 0.12)";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "#D1D5DB";
                  e.target.style.boxShadow = "none";
                }}
              >
                <option value="platform_admin">👑 Platform Administrator (Global Admin)</option>
                <option value="tenant_admin">🏢 Tenant Administrator (Apex Financial)</option>
                <option value="manager">🏪 Unit Manager (Apex Branch 1)</option>
                <option value="reviewer">🔍 Compliance Reviewer (Audit Queue)</option>
                <option value="operator">🎧 Sales Operator (Live Call Assist)</option>
              </select>
              {/* Chevron Down Arrow */}
              <div style={{ position: "absolute", right: "14px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none", color: "#64748B", fontSize: "12px" }}>
                ▼
              </div>
            </div>
          </div>

          {/* Email Input */}
          <div style={{ marginBottom: "18px" }}>
            <label
              style={{
                display: "block",
                fontSize: "13px",
                fontWeight: "600",
                color: "#1E293B",
                marginBottom: "6px",
              }}
            >
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="enter your work email"
              required
              style={{
                width: "100%",
                height: "46px",
                padding: "0 14px",
                borderRadius: "10px",
                border: "1px solid #D1D5DB",
                fontSize: "14px",
                color: "#0F172A",
                outline: "none",
                transition: "border-color 0.2s, box-shadow 0.2s",
                boxSizing: "border-box",
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "#0066FF";
                e.target.style.boxShadow = "0 0 0 3px rgba(0, 102, 255, 0.12)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "#D1D5DB";
                e.target.style.boxShadow = "none";
              }}
            />
          </div>

          {/* Password Input */}
          <div style={{ marginBottom: "22px" }}>
            <label
              style={{
                display: "block",
                fontSize: "13px",
                fontWeight: "600",
                color: "#1E293B",
                marginBottom: "6px",
              }}
            >
              Password
            </label>
            <div style={{ position: "relative" }}>
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="enter your password"
                required
                style={{
                  width: "100%",
                  height: "46px",
                  padding: "0 44px 0 14px",
                  borderRadius: "10px",
                  border: "1px solid #D1D5DB",
                  fontSize: "14px",
                  color: "#0F172A",
                  outline: "none",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                  boxSizing: "border-box",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = "#0066FF";
                  e.target.style.boxShadow =
                    "0 0 0 3px rgba(0, 102, 255, 0.12)";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "#D1D5DB";
                  e.target.style.boxShadow = "none";
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: "absolute",
                  right: "12px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "transparent",
                  border: "none",
                  color: "#64748B",
                  cursor: "pointer",
                  padding: "4px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "16px",
                }}
                title={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  /* Eye Off SVG */
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                    <line x1="1" y1="1" x2="23" y2="23" />
                  </svg>
                ) : (
                  /* Eye SVG */
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Sign In Button */}
          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              height: "46px",
              background: "#0066FF",
              color: "#FFFFFF",
              borderRadius: "10px",
              border: "none",
              fontSize: "15px",
              fontWeight: "600",
              cursor: loading ? "wait" : "pointer",
              transition: "background 0.2s, transform 0.1s",
              boxShadow: "0 4px 12px rgba(0, 102, 255, 0.25)",
            }}
            onMouseEnter={(e) => {
              if (!loading) e.currentTarget.style.background = "#0052CC";
            }}
            onMouseLeave={(e) => {
              if (!loading) e.currentTarget.style.background = "#0066FF";
            }}
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        {/* Links below Sign In */}
        <div style={{ textAlign: "center", marginTop: "16px" }}>
          <button
            type="button"
            onClick={() => {
              setResetEmail(email);
              setShowResetModal(true);
            }}
            style={{
              background: "transparent",
              border: "none",
              color: "#64748B",
              fontSize: "13.5px",
              fontWeight: "500",
              cursor: "pointer",
              padding: "4px 8px",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#0066FF")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#64748B")}
          >
            Forgot password?
          </button>
        </div>

        <div style={{ textAlign: "center", marginTop: "4px" }}>
          <Link
            href="/"
            style={{
              fontSize: "12.5px",
              color: "#0284C7",
              textDecoration: "none",
              fontWeight: "500",
            }}
          >
            ← Back to Landing Page
          </Link>
        </div>

        {/* ── Sign in as Divider ── */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            margin: "24px 0 20px",
          }}
        >
          <div style={{ flex: 1, height: "1px", background: "#E5E7EB" }} />
          <span
            style={{
              padding: "0 12px",
              fontSize: "12px",
              fontWeight: "500",
              color: "#94A3B8",
            }}
          >
            Sign in as
          </span>
          <div style={{ flex: 1, height: "1px", background: "#E5E7EB" }} />
        </div>

        {/* ── Role Preset Pills (Same as Image 2) ── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "10px",
          }}
        >
          <button
            type="button"
            onClick={() => applyPreset("admin@platform.com", "platform_admin")}
            style={{
              background: role === "platform_admin" ? "#EFF6FF" : "#FFFFFF",
              border:
                role === "platform_admin"
                  ? "1px solid #0066FF"
                  : "1px solid #D1D5DB",
              borderRadius: "10px",
              padding: "10px 8px",
              color: role === "platform_admin" ? "#0066FF" : "#374151",
              fontSize: "13px",
              fontWeight: role === "platform_admin" ? "600" : "500",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "6px",
              transition: "all 0.15s ease",
              boxShadow:
                role === "platform_admin"
                  ? "0 0 0 1px #0066FF"
                  : "0 1px 2px rgba(0,0,0,0.03)",
            }}
          >
            <span>👑</span>
            <span>Admin</span>
          </button>

          <button
            type="button"
            onClick={() => applyPreset("tenant_admin@apex.com", "tenant_admin")}
            style={{
              background: role === "tenant_admin" ? "#EFF6FF" : "#FFFFFF",
              border:
                role === "tenant_admin"
                  ? "1px solid #0066FF"
                  : "1px solid #D1D5DB",
              borderRadius: "10px",
              padding: "10px 8px",
              color: role === "tenant_admin" ? "#0066FF" : "#374151",
              fontSize: "13px",
              fontWeight: role === "tenant_admin" ? "600" : "500",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "6px",
              transition: "all 0.15s ease",
              boxShadow:
                role === "tenant_admin"
                  ? "0 0 0 1px #0066FF"
                  : "0 1px 2px rgba(0,0,0,0.03)",
            }}
          >
            <span>🏢</span>
            <span>Tenant Admin</span>
          </button>

          <button
            type="button"
            onClick={() => applyPreset("operator@apex.com", "operator")}
            style={{
              background: role === "operator" ? "#EFF6FF" : "#FFFFFF",
              border:
                role === "operator"
                  ? "1px solid #0066FF"
                  : "1px solid #D1D5DB",
              borderRadius: "10px",
              padding: "10px 8px",
              color: role === "operator" ? "#0066FF" : "#374151",
              fontSize: "13px",
              fontWeight: role === "operator" ? "600" : "500",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "6px",
              transition: "all 0.15s ease",
              boxShadow:
                role === "operator"
                  ? "0 0 0 1px #0066FF"
                  : "0 1px 2px rgba(0,0,0,0.03)",
            }}
          >
            <span>🎧</span>
            <span>Operator</span>
          </button>
        </div>
      </div>

      {/* ── Password Reset Modal ── */}
      {showResetModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(15, 23, 42, 0.5)",
            backdropFilter: "blur(4px)",
            zIndex: 1000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          }}
        >
          <div
            style={{
              background: "#FFFFFF",
              borderRadius: "18px",
              maxWidth: "420px",
              width: "100%",
              padding: "28px",
              boxShadow: "0 20px 40px rgba(0, 0, 0, 0.2)",
              border: "1px solid #E5E7EB",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "16px",
              }}
            >
              <h3
                style={{
                  fontSize: "18px",
                  fontWeight: "700",
                  color: "#0F172A",
                  margin: 0,
                }}
              >
                Set or Reset Password
              </h3>
              <button
                type="button"
                onClick={() => setShowResetModal(false)}
                style={{
                  background: "transparent",
                  border: "none",
                  fontSize: "20px",
                  color: "#64748B",
                  cursor: "pointer",
                }}
              >
                ✕
              </button>
            </div>

            {resetSuccess && (
              <div
                style={{
                  background: "#ECFDF5",
                  border: "1px solid #A7F3D0",
                  color: "#059669",
                  padding: "10px 14px",
                  borderRadius: "8px",
                  fontSize: "13px",
                  marginBottom: "16px",
                  fontWeight: 600,
                }}
              >
                ✅ {resetSuccess}
              </div>
            )}

            {resetError && (
              <div
                style={{
                  background: "#FFF1F2",
                  border: "1px solid #FECDD3",
                  color: "#E11D48",
                  padding: "10px 14px",
                  borderRadius: "8px",
                  fontSize: "13px",
                  marginBottom: "16px",
                  fontWeight: 600,
                }}
              >
                ⚠️ {resetError}
              </div>
            )}

            <form onSubmit={handleResetPassword}>
              <div style={{ marginBottom: "16px" }}>
                <label
                  style={{
                    display: "block",
                    fontSize: "12px",
                    fontWeight: 700,
                    color: "#334155",
                    marginBottom: "6px",
                  }}
                >
                  Account Email
                </label>
                <input
                  type="email"
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  placeholder="admin@platform.com"
                  required
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    background: "#FFFFFF",
                    border: "1px solid #CBD5E1",
                    borderRadius: "8px",
                    fontSize: "13.5px",
                    color: "#0F172A",
                    boxSizing: "border-box",
                  }}
                />
              </div>

              <div style={{ marginBottom: "16px" }}>
                <label
                  style={{
                    display: "block",
                    fontSize: "12px",
                    fontWeight: 700,
                    color: "#334155",
                    marginBottom: "6px",
                  }}
                >
                  New Password
                </label>
                <div style={{ position: "relative" }}>
                  <input
                    type={showNewPassword ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Enter new password (min 6 chars)"
                    required
                    style={{
                      width: "100%",
                      padding: "10px 38px 10px 12px",
                      background: "#FFFFFF",
                      border: "1px solid #CBD5E1",
                      borderRadius: "8px",
                      fontSize: "13.5px",
                      color: "#0F172A",
                      boxSizing: "border-box",
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    style={{
                      position: "absolute",
                      right: "10px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      background: "transparent",
                      border: "none",
                      color: "#475569",
                      cursor: "pointer",
                    }}
                  >
                    {showNewPassword ? "👁️" : "🙈"}
                  </button>
                </div>
              </div>

              <div style={{ marginBottom: "20px" }}>
                <label
                  style={{
                    display: "block",
                    fontSize: "12px",
                    fontWeight: 700,
                    color: "#334155",
                    marginBottom: "6px",
                  }}
                >
                  Confirm New Password
                </label>
                <input
                  type={showNewPassword ? "text" : "password"}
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
                    color: "#0F172A",
                    boxSizing: "border-box",
                  }}
                />
              </div>

              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  justifyContent: "flex-end",
                }}
              >
                <button
                  type="button"
                  onClick={() => setShowResetModal(false)}
                  style={{
                    padding: "10px 16px",
                    background: "#F1F5F9",
                    border: "1px solid #CBD5E1",
                    borderRadius: "8px",
                    color: "#475569",
                    fontSize: "13px",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={resetLoading}
                  style={{
                    padding: "10px 20px",
                    background: "linear-gradient(135deg, #0066FF, #0052CC)",
                    border: "none",
                    borderRadius: "8px",
                    color: "#FFF",
                    fontSize: "13px",
                    fontWeight: 700,
                    cursor: resetLoading ? "wait" : "pointer",
                  }}
                >
                  {resetLoading ? "Updating..." : "🔐 Save Password"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
