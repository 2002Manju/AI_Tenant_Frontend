"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LandingPage } from "@/components/LandingPage";

export default function Home() {
  const [checking, setChecking] = useState(true);
  const router = useRouter();

  useEffect(() => {
    try {
      if (typeof window !== "undefined") {
        const savedUser = window.localStorage.getItem("agent_platform_user");
        if (savedUser) {
          try {
            JSON.parse(savedUser);
            router.replace("/app");
            return;
          } catch {
            window.localStorage.removeItem("agent_platform_user");
          }
        }
      }
    } catch (e) {
      console.warn("Storage access restricted:", e);
    } finally {
      setChecking(false);
    }
  }, [router]);

  // Brief loading flash while checking session
  if (checking) {
    return (
      <div style={{ minHeight: "100vh", background: "#F0F9FF", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Inter, sans-serif", flexDirection: "column", gap: 12 }}>
        <div style={{ width: 40, height: 40, background: "linear-gradient(135deg,#0284C7,#7C3AED)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>🤖</div>
        <span style={{ fontSize: 14, color: "#64748B" }}>Loading...</span>
      </div>
    );
  }

  // No session → show the public landing/marketing page
  return <LandingPage />;
}
