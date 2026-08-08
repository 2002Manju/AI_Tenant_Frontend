"use client";

import { useState, useEffect } from "react";
import { Login } from "@/components/Login";
import { Dashboard } from "@/components/Dashboard";
import { TenantDashboard } from "@/components/TenantDashboard";

export default function Home() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Clean URL hash if present
    if (typeof window !== "undefined" && window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname);
    }

    // Check saved session in localStorage
    const savedUser = localStorage.getItem("agent_platform_user");
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        localStorage.removeItem("agent_platform_user");
      }
    }
    setLoading(false);
  }, []);

  function handleLoginSuccess(userSession: any) {
    setUser(userSession);
    localStorage.setItem("agent_platform_user", JSON.stringify(userSession));
  }

  function handleLogout() {
    setUser(null);
    localStorage.removeItem("agent_platform_user");
    if (typeof window !== "undefined" && window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname);
    }
  }

  if (loading) {
    return (
      <div style={{ minHeight: "100vh", background: "#0A0C10", display: "flex", alignItems: "center", justifyContent: "center", color: "#94A3B8" }}>
        Loading platform authentication...
      </div>
    );
  }

  if (!user) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  // If user is Platform Admin -> render Global Admin Console
  if (user.role === "platform_admin") {
    return <Dashboard user={user} onLogout={handleLogout} />;
  }

  // For tenant-scoped roles (tenant_admin, manager, reviewer, operator) -> render Tenant Dashboard!
  return <TenantDashboard user={user} onLogout={handleLogout} />;
}
