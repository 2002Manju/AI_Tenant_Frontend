"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Dashboard } from "@/components/Dashboard";
import { TenantDashboard } from "@/components/TenantDashboard";

export default function AppPage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Clean URL hash if present
    if (typeof window !== "undefined" && window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname);
    }

    const savedUser = localStorage.getItem("agent_platform_user");
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        localStorage.removeItem("agent_platform_user");
        router.replace("/login");
        return;
      }
    } else {
      // Not logged in — send to login
      router.replace("/login");
      return;
    }
    setLoading(false);
  }, [router]);

  function handleLogout() {
    setUser(null);
    localStorage.removeItem("agent_platform_user");
    // Redirect to login page on logout
    router.replace("/login");
  }

  if (loading) {
    return (
      <div style={{ minHeight: "100vh", background: "#F8FAFC", display: "flex", alignItems: "center", justifyContent: "center", color: "#64748B", fontFamily: "Inter, sans-serif", flexDirection: "column", gap: 12 }}>
        <div style={{ width: 40, height: 40, background: "linear-gradient(135deg,#0284C7,#7C3AED)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>🤖</div>
        <span style={{ fontSize: 14, fontWeight: 500 }}>Loading your dashboard...</span>
      </div>
    );
  }

  if (!user) return null;

  // Platform Admin → Global Admin Console
  if (user.role === "platform_admin") {
    return <Dashboard user={user} onLogout={handleLogout} />;
  }

  // Tenant-scoped roles → Tenant Dashboard
  return <TenantDashboard user={user} onLogout={handleLogout} />;
}
