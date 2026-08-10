"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Login } from "@/components/Login";

export default function LoginPage() {
  const [checking, setChecking] = useState(true);
  const router = useRouter();

  useEffect(() => {
    setChecking(false);
  }, []);

  function handleLoginSuccess(userSession: any) {
    localStorage.setItem("agent_platform_user", JSON.stringify(userSession));
    router.replace("/app");
  }

  if (checking) {
    return (
      <div style={{ minHeight: "100vh", background: "#F8FAFC", display: "flex", alignItems: "center", justifyContent: "center", color: "#64748B", fontFamily: "Inter, sans-serif", flexDirection: "column", gap: 12 }}>
        <div style={{ width: 40, height: 40, background: "linear-gradient(135deg,#0284C7,#7C3AED)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>🤖</div>
        <span>Loading...</span>
      </div>
    );
  }

  return <Login onLoginSuccess={handleLoginSuccess} />;
}
