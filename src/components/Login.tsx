"use client";

import { useState } from "react";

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
        setError(data.error || "Login failed");
      }
    } catch (err) {
      setError(`Cannot reach Backend API Server on ${getApiBaseUrl()}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: "radial-gradient(at 0% 0%, rgba(99, 102, 241, 0.15) 0px, transparent 50%), radial-gradient(at 100% 0%, rgba(56, 189, 248, 0.12) 0px, transparent 50%), #0A0C10",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "24px"
    }}>
      <div style={{
        background: "rgba(18, 22, 32, 0.85)",
        backdropFilter: "blur(20px)",
        border: "1px solid rgba(255, 255, 255, 0.1)",
        borderRadius: "20px",
        padding: "40px",
        width: "100%",
        maxWidth: "440px",
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.6)"
      }}>
        {/* Brand Header */}
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <div style={{
            width: "48px",
            height: "48px",
            borderRadius: "14px",
            background: "linear-gradient(135deg, #6366F1, #38BDF8)",
            color: "white",
            fontSize: "24px",
            fontWeight: "900",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: "16px",
            boxShadow: "0 0 20px rgba(56, 189, 248, 0.4)"
          }}>
            A
          </div>
          <h1 style={{ fontSize: "22px", fontWeight: "800", color: "#F8FAFC" }}>Agent Platform</h1>
          <p style={{ fontSize: "13px", color: "#94A3B8", marginTop: "4px" }}>Multi-Tenant Sales Automation Console</p>
        </div>

        {error && (
          <div style={{
            background: "rgba(244, 63, 94, 0.15)",
            border: "1px solid rgba(244, 63, 94, 0.3)",
            color: "#F43F5E",
            fontSize: "13px",
            padding: "10px 14px",
            borderRadius: "8px",
            marginBottom: "20px"
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "18px" }}>
            <label style={{ display: "block", fontSize: "12px", fontWeight: "600", color: "#94A3B8", marginBottom: "6px" }}>
              Sign In Role / Permission
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              style={{
                width: "100%",
                padding: "12px",
                background: "#0A0C10",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                borderRadius: "10px",
                color: "#F8FAFC",
                fontSize: "13.5px",
                outline: "none"
              }}
            >
              <option value="platform_admin">👑 Platform Administrator (Global Admin)</option>
              <option value="tenant_admin">🏢 Tenant Organization Admin</option>
              <option value="manager">🏬 Unit Manager (Office/Unit Scope)</option>
              <option value="reviewer">🛡️ Compliance Reviewer</option>
              <option value="operator">📞 Sales Operator</option>
            </select>
          </div>

          <div style={{ marginBottom: "18px" }}>
            <label style={{ display: "block", fontSize: "12px", fontWeight: "600", color: "#94A3B8", marginBottom: "6px" }}>
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@platform.com"
              required
              style={{
                width: "100%",
                padding: "12px",
                background: "#0A0C10",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                borderRadius: "10px",
                color: "#F8FAFC",
                fontSize: "13.5px",
                outline: "none"
              }}
            />
          </div>

          <div style={{ marginBottom: "24px" }}>
            <label style={{ display: "block", fontSize: "12px", fontWeight: "600", color: "#94A3B8", marginBottom: "6px" }}>
              Password
            </label>
            <div style={{ position: "relative" }}>
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                style={{
                  width: "100%",
                  padding: "12px 42px 12px 12px",
                  background: "#0A0C10",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                  borderRadius: "10px",
                  color: "#F8FAFC",
                  fontSize: "13.5px",
                  outline: "none"
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                title={showPassword ? "Hide password" : "Show password"}
                style={{
                  position: "absolute",
                  right: "12px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "transparent",
                  border: "none",
                  color: "#94A3B8",
                  cursor: "pointer",
                  fontSize: "16px",
                  padding: "4px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}
              >
                {showPassword ? "👁️" : "🙈"}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              background: "linear-gradient(135deg, #6366F1, #38BDF8)",
              color: "white",
              border: "none",
              padding: "12px",
              borderRadius: "10px",
              fontSize: "14px",
              fontWeight: "700",
              cursor: loading ? "wait" : "pointer",
              boxShadow: "0 4px 14px rgba(99, 102, 241, 0.4)",
              transition: "transform 0.2s"
            }}
          >
            {loading ? "Signing In..." : "Sign In to Platform"}
          </button>
        </form>

        <div style={{ textAlign: "center", marginTop: "24px", paddingTop: "20px", borderTop: "1px solid rgba(255, 255, 255, 0.08)", fontSize: "12px", color: "#64748B" }}>
          Protected by PostgreSQL Row Level Security (RLS)
        </div>
      </div>
    </div>
  );
}
