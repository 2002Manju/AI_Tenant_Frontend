"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

/* ─── Screenshot image paths (AI-generated mockups in public/screenshots) ── */
const SCREENS = [
  { src: "/screenshots/login.png", label: "🔐 Secure Login — Role-Based Access Control" },
  { src: "/screenshots/admin.png", label: "🏛️ Admin Console — Multi-Tenant Management" },
  { src: "/screenshots/tenant.png", label: "📊 Tenant Dashboard — Unit Performance Overview" },
  { src: "/screenshots/a1.png", label: "🎧 Agent A1 — Real-Time Call Assist (<1.3s)" },
  { src: "/screenshots/a2.png", label: "📞 Agent A2 — Call Intelligence & Compliance" },
  { src: "/screenshots/a3.png", label: "⚡ Agent A3 — Lead Reactivation Engine" },
  { src: "/screenshots/catalog.png", label: "📦 Catalog Manager — Upload & Manage Products" },
  { src: "/screenshots/wizard.png", label: "🧙 8-Step Wizard — No-Code Tenant Provisioning" },
];

/* ─── Scroll-triggered animation hook ───────────────────────────────────── */
function useFadeIn() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.unobserve(el); } },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, style: { opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(28px)", transition: "opacity .6s ease, transform .6s ease" } as React.CSSProperties };
}

/* ─── Small reusable components ─────────────────────────────────────────── */
function Label({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <span style={{ display: "inline-block", fontSize: 11, fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", color: "#0284C7", background: "#E0F2FE", border: "1px solid #BAE6FD", padding: "4px 12px", borderRadius: 99, marginBottom: 16, ...style }}>
      {children}
    </span>
  );
}
function Title({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(26px,4vw,42px)", fontWeight: 800, lineHeight: 1.2, color: "#0F172A", maxWidth: 640, marginBottom: 16, ...style }}>{children}</h2>;
}
function Sub({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return <p style={{ fontSize: 16, color: "#64748B", maxWidth: 560, lineHeight: 1.7, marginBottom: 48, ...style }}>{children}</p>;
}
function CheckItem({ children }: { children: React.ReactNode }) {
  return (
    <li style={{ display: "flex", alignItems: "flex-start", gap: 12, fontSize: 14, color: "#64748B", marginBottom: 10 }}>
      <span style={{ width: 20, height: 20, background: "#E0F2FE", border: "1px solid #BAE6FD", borderRadius: 5, display: "flex", alignItems: "center", justifyContent: "center", color: "#0284C7", fontSize: 11, fontWeight: 700, flexShrink: 0, marginTop: 2 }}>✓</span>
      <span>{children}</span>
    </li>
  );
}
function ExBox({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ background: "linear-gradient(135deg,#F0FDF4,#ECFDF5)", border: "1px solid #A7F3D0", borderLeft: "4px solid #059669", borderRadius: 12, padding: "18px 22px", marginTop: 22 }}>
      <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: ".12em", textTransform: "uppercase", color: "#059669", marginBottom: 8 }}>{label}</div>
      <div style={{ fontSize: 13.5, color: "#065F46", lineHeight: 1.7, fontWeight: 500 }}>{children}</div>
    </div>
  );
}
function StatCard({ num, lbl }: { num: string; lbl: string }) {
  return (
    <div style={{ textAlign: "center", padding: "10px 14px", background: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: 10 }}>
      <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 20, fontWeight: 800, color: "#0284C7" }}>{num}</div>
      <div style={{ fontSize: 11, color: "#64748B", marginTop: 2 }}>{lbl}</div>
    </div>
  );
}

/* ─── Section wrappers ───────────────────────────────────────────────────── */
const S = {
  light: { padding: "96px 5%", background: "#F8FAFC" } as React.CSSProperties,
  white: { padding: "96px 5%", background: "#FFFFFF" } as React.CSSProperties,
  dark: { padding: "96px 5%", background: "#0F172A" } as React.CSSProperties,
  blue: { padding: "96px 5%", background: "linear-gradient(135deg,#0284C7 0%,#0369A1 60%,#7C3AED 100%)", color: "#fff", textAlign: "center" as const },
  wizard: { padding: "96px 5%", background: "linear-gradient(135deg,#EFF6FF 0%,#F5F3FF 100%)" },
  cta: { padding: "96px 5%", background: "linear-gradient(135deg,#F0F9FF 0%,#F5F3FF 100%)", textAlign: "center" as const },
};

/* ═══════════════════════════════════════════════════════════════════════════
   MAIN COMPONENT
═══════════════════════════════════════════════════════════════════════════ */
export function LandingPage() {
  const stripRef = useRef<HTMLDivElement>(null);
  const [navScrolled, setNavScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedScreenIndex, setSelectedScreenIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedScreenIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedScreenIndex(null);
      if (e.key === "ArrowLeft") setSelectedScreenIndex(prev => (prev === null || prev === 0 ? SCREENS.length - 1 : prev - 1));
      if (e.key === "ArrowRight") setSelectedScreenIndex(prev => (prev === null || prev === SCREENS.length - 1 ? 0 : prev + 1));
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedScreenIndex]);

  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Auto-scroll screenshot strip hint
  useEffect(() => {
    const el = stripRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setTimeout(() => el.scrollBy({ left: 150, behavior: "smooth" }), 900); obs.disconnect(); }
    }, { threshold: 0.5 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const fade1 = useFadeIn(), fade2 = useFadeIn(), fade3 = useFadeIn(), fade4 = useFadeIn(),
    fade5 = useFadeIn(), fade6 = useFadeIn(), fade7 = useFadeIn(), fade8 = useFadeIn(),
    fade9 = useFadeIn(), fade10 = useFadeIn(), fade11 = useFadeIn(), fade12 = useFadeIn(),
    fade13 = useFadeIn(), fade14 = useFadeIn(), fade15 = useFadeIn();

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: "#F8FAFC", color: "#0F172A", overflowX: "hidden" }}>
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet" />

      {/* ── NAV ── */}
      <nav
        className="lp-nav"
        style={{
          background: navScrolled
            ? "rgba(255, 255, 255, 0.94)"
            : "rgba(255, 255, 255, 0.85)",
          borderBottom: navScrolled
            ? "1px solid #E2E8F0"
            : "1px solid rgba(226, 232, 240, 0.6)",
          boxShadow: navScrolled ? "0 4px 20px rgba(15, 23, 42, 0.05)" : "none",
        }}
      >
        <div className="lp-nav-inner">
          <a
            href="#"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              textDecoration: "none",
            }}
          >
            <div
              style={{
                width: 40,
                height: 40,
                background: "linear-gradient(135deg, #0284C7 0%, #7C3AED 100%)",
                borderRadius: 12,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 20,
                boxShadow: "0 4px 12px rgba(2, 132, 199, 0.25)",
              }}
            >
              🤖
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 800,
                  fontSize: 20,
                  color: "#0F172A",
                  lineHeight: 1.1,
                  letterSpacing: "-0.02em",
                }}
              >
                SalesAgent<span style={{ color: "#0284C7" }}>AI</span>
              </span>
              <span className="lp-logo-sub">
                Enterprise Platform
              </span>
            </div>
            <span className="lp-badge">
              v2.4 Live
            </span>
          </a>

          <div className="lp-desktop-nav">
            {[
              { label: "Agents", href: "#agents" },
              { label: "How It Works", href: "#how" },
              { label: "Use Cases", href: "#cases" },
              { label: "Security", href: "#security" },
              { label: "Tech Stack", href: "#tech" },
            ].map((item, i) => (
              <a
                key={i}
                href={item.href}
                style={{
                  textDecoration: "none",
                  color: "#475569",
                  fontSize: 13.5,
                  fontWeight: 600,
                  padding: "6px 14px",
                  borderRadius: 99,
                  transition: "all .2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "#0284C7";
                  e.currentTarget.style.background = "#EFF6FF";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "#475569";
                  e.currentTarget.style.background = "transparent";
                }}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="lp-desktop-actions">
            <a
              href="#cta"
              style={{
                textDecoration: "none",
                color: "#0F172A",
                fontSize: 14,
                fontWeight: 600,
                padding: "8px 14px",
                borderRadius: 10,
                transition: "color .2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#0284C7")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#0F172A")}
            >
              Book Demo
            </a>
            <Link
              href="/login"
              style={{
                background: "linear-gradient(135deg, #0284C7 0%, #0369A1 100%)",
                color: "#FFFFFF",
                padding: "10px 22px",
                borderRadius: 10,
                fontSize: 14,
                fontWeight: 700,
                textDecoration: "none",
                boxShadow: "0 4px 14px rgba(2, 132, 199, 0.3)",
                transition: "transform 0.2s, box-shadow 0.2s",
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-1px)";
                e.currentTarget.style.boxShadow =
                  "0 6px 20px rgba(2, 132, 199, 0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 4px 14px rgba(2, 132, 199, 0.3)";
              }}
            >
              <span>Login to Platform</span>
              <span>→</span>
            </Link>
          </div>
          <button
            className="lp-mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lp-mobile-menu">
            {[
              { label: "Agents", href: "#agents" },
              { label: "How It Works", href: "#how" },
              { label: "Use Cases", href: "#cases" },
              { label: "Security", href: "#security" },
              { label: "Tech Stack", href: "#tech" },
            ].map((item, i) => (
              <a
                key={i}
                href={item.href}
                className="lp-mobile-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span>{item.label}</span>
                <span style={{ fontSize: 14, color: "#94A3B8" }}>→</span>
              </a>
            ))}

            <hr className="lp-mobile-divider" />

            <a
              href="#cta"
              className="lp-mobile-demo-btn"
              onClick={() => setMobileMenuOpen(false)}
            >
              Book Demo
            </a>
            <Link
              href="/login"
              className="lp-mobile-login-btn"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span>Login to Platform</span>
              <span>→</span>
            </Link>
          </div>
        )}
      </nav>

      {/* ── DEMO PROTOTYPE NOTICE BANNER (MARQUEE TICKER) ── */}
      <div style={{
        marginTop: 64,
        background: "linear-gradient(135deg, #FEF3C7 0%, #FFFBEB 100%)",
        borderBottom: "1px solid #FDE68A",
        padding: "10px 20px",
        fontSize: "13px",
        color: "#92400E",
        display: "flex",
        alignItems: "center",
        gap: "10px",
        fontWeight: 500,
        overflow: "hidden",
        zIndex: 90
      }}>
        <span style={{ background: "#D97706", color: "#FFF", fontSize: "10px", fontWeight: 800, padding: "2px 8px", borderRadius: "99px", letterSpacing: ".06em", textTransform: "uppercase", flexShrink: 0, zIndex: 2 }}>
          DEMO PROTOTYPE
        </span>
        <div className="demo-ticker-container">
          <div className="demo-ticker-text">
            <strong>Notice:</strong> This application is an interactive demonstration prototype engineered according to the <i>Multi-Tenant Agent Platform Specification</i> (5 Agents A1-A5, 9 Admin Screens, 8-Step Wizard & RLS Dashboards). Backend APIs use simulated sandbox data for live demo purposes. &nbsp;&nbsp;&nbsp; 🚀 100% Specification Compliant &nbsp;&nbsp;&nbsp; 🔒 Multi-Tenant Data Isolation Enforced &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <strong>Notice:</strong> This application is an interactive demonstration prototype engineered according to the <i>Multi-Tenant Agent Platform Specification</i> (5 Agents A1-A5, 9 Admin Screens, 8-Step Wizard & RLS Dashboards). Backend APIs use simulated sandbox data for live demo purposes. &nbsp;&nbsp;&nbsp; 🚀 100% Specification Compliant &nbsp;&nbsp;&nbsp; 🔒 Multi-Tenant Data Isolation Enforced
          </div>
        </div>
      </div>

      {/* ── HERO ── */}
      <section style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "80px 5% 80px", background: "linear-gradient(180deg,#F0F9FF 0%,#F8FAFC 100%)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", width: 900, height: 900, background: "radial-gradient(circle,rgba(2,132,199,.08) 0%,transparent 70%)", top: -220, left: "50%", transform: "translateX(-50%)", pointerEvents: "none" }} />
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#E0F2FE", color: "#0284C7", border: "1px solid #BAE6FD", padding: "6px 16px", borderRadius: 99, fontSize: 13, fontWeight: 600, marginBottom: 24 }}>
          🚀 Enterprise-Grade · Multi-Tenant · 5 Specialised AI Agents
        </div>
        <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "clamp(34px,6vw,68px)", fontWeight: 800, lineHeight: 1.1, color: "#0F172A", maxWidth: 820, marginBottom: 24 }}>
          The AI Platform That{" "}
          <span style={{ background: "linear-gradient(135deg,#0284C7,#7C3AED)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            Transforms Sales Teams
          </span>{" "}
          Into Revenue Machines
        </h1>
        <p style={{ fontSize: "clamp(16px,2vw,19px)", color: "#64748B", maxWidth: 600, marginBottom: 40, lineHeight: 1.7 }}>
          Five purpose-built AI agents for real-time call assist, call intelligence, lead reactivation, audience sync and partner networks — all from one secure, scalable multi-tenant platform.
        </p>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center", marginBottom: 60 }}>
          <a href="#cta" style={{ background: "linear-gradient(135deg,#0284C7,#0369A1)", color: "#fff", padding: "14px 30px", borderRadius: 10, fontSize: 16, fontWeight: 700, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8 }}>
            🎯 Request a Demo →
          </a>
          <a href="#agents" style={{ background: "#fff", color: "#0F172A", padding: "14px 30px", borderRadius: 10, fontSize: 16, fontWeight: 600, textDecoration: "none", border: "1px solid #E2E8F0", display: "inline-flex", alignItems: "center", gap: 8 }}>
            🔍 Explore the 5 Agents
          </a>
        </div>
        <div style={{ display: "flex", gap: 44, flexWrap: "wrap", justifyContent: "center" }}>
          {[["<1.3s","Live Answer Latency"],["5","Specialised AI Agents"],["100%","Grounded, Safe Answers"],["30min","Tenant Onboarding Time"],["Zero","Cross-Tenant Data Leakage"]].map(([n,l], i) => (
            <div key={i} style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 28, fontWeight: 800, color: "#0284C7" }}>{n}</div>
              <div style={{ fontSize: 12, color: "#94A3B8", marginTop: 2 }}>{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── SCREENSHOT STRIP ── */}
      <div style={{ background: "linear-gradient(180deg,#F8FAFC 0%,#EFF6FF 100%)", padding: "60px 5%", overflow: "hidden" }}>
        <p style={{ textAlign: "center", fontSize: 13, fontWeight: 600, color: "#64748B", letterSpacing: ".08em", textTransform: "uppercase", marginBottom: 22 }}>
          👇 Platform In Action — Tap Any Screenshot to Enlarge &amp; Zoom
        </p>
        <div ref={stripRef} style={{ display: "flex", gap: 20, overflowX: "auto", paddingBottom: 12, scrollSnapType: "x mandatory", scrollbarWidth: "thin" }}>
          {SCREENS.map((s, i) => (
            <div key={i} style={{ flex: "0 0 540px", maxWidth: "85vw", scrollSnapAlign: "center", borderRadius: 16, overflow: "hidden", border: "1px solid #E2E8F0", boxShadow: "0 8px 40px rgba(0,0,0,.08)", transition: "transform .3s", cursor: "pointer", position: "relative" }}
              onClick={() => setSelectedScreenIndex(i)}
              onMouseEnter={e => (e.currentTarget.style.transform = "translateY(-6px)")}
              onMouseLeave={e => (e.currentTarget.style.transform = "translateY(0)")}>
              <div style={{ position: "relative" }}>
                <img src={s.src} alt={s.label} style={{ width: "100%", height: 300, objectFit: "cover", display: "block" }} />
                <div style={{ position: "absolute", top: 12, right: 12, background: "rgba(15, 23, 42, 0.75)", backdropFilter: "blur(4px)", color: "#fff", padding: "4px 10px", borderRadius: 99, fontSize: 11, fontWeight: 600, display: "flex", alignItems: "center", gap: 4 }}>
                  <span>🔍</span> Tap to Expand
                </div>
              </div>
              <div style={{ background: "#fff", padding: "12px 16px", fontSize: 13, fontWeight: 600, color: "#64748B", borderTop: "1px solid #E2E8F0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span>{s.label}</span>
                <span style={{ color: "#0284C7", fontSize: 12 }}>View full screen →</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── PROBLEM ── */}
      <section style={{ ...S.dark, textAlign: "center" }} id="problem">
        <Label style={{ background: "rgba(2,132,199,.15)", borderColor: "rgba(2,132,199,.4)", color: "#38BDF8" }}>The Problem</Label>
        <Title style={{ color: "#F1F5F9", margin: "0 auto 16px" }}>Sales Teams Are Drowning in Manual, Error-Prone Work</Title>
        <Sub style={{ color: "#94A3B8", margin: "0 auto 52px" }}>Every day, your best salespeople waste hours on tasks that AI should handle instantly — and compliance mistakes cost you far more than you realise.</Sub>
        <div ref={fade1.ref} style={{ ...fade1.style, display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 20, textAlign: "left" }}>
          {[
            ["⏱️","Slow, Uncertain Answers on Live Calls","Operators fumble through PDFs on live calls. Customers get vague answers. Deals are lost in seconds."],
            ["📋","Manual Call Review Takes Days","Compliance managers sample 2% of calls. Violations stay hidden. Fines and complaints pile up."],
            ["💤","Dormant Leads Die in Silence","Thousands of qualified leads sit untouched in your CRM. Revenue walks out the door every day."],
            ["📡","Advertising Audiences Are Stale","Your ad platform retargets people who already converted — or opted out. Wasted spend accumulates silently."],
            ["🔀","Partner Networks Have No Oversight","No deduplication. The same lead submitted twice. Commissions are disputed endlessly."],
            ["🔧","IT Bottlenecks Every New Client","Adding a new organisation requires developers — config, SQL, redeploy. A 2-week task that should take 30 minutes."],
          ].map(([emoji, title, desc], i) => (
            <div key={i} style={{ background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.1)", borderRadius: 16, padding: 26, transition: "background .3s" }}
              onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,.08)")}
              onMouseLeave={e => (e.currentTarget.style.background = "rgba(255,255,255,.05)")}>
              <div style={{ fontSize: 30, marginBottom: 14 }}>{emoji}</div>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: "#F1F5F9", marginBottom: 10 }}>{title}</h3>
              <p style={{ fontSize: 13, color: "#94A3B8", lineHeight: 1.7 }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── AGENTS OVERVIEW ── */}
      <section style={S.light} id="agents">
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <Label>The Solution</Label>
          <Title style={{ margin: "0 auto 16px" }}>Five AI Agents. One Platform. Complete Sales Automation.</Title>
          <Sub style={{ margin: "0 auto 0" }}>Each agent solves one critical workflow. All share tenant config, product catalogs, compliance rules, and access control — always in sync.</Sub>
        </div>
        <div ref={fade2.ref} style={{ ...fade2.style, display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(185px,1fr))", gap: 18 }}>
          {[
            ["🎧","A1","Call Assist","Real-time grounded answers during live calls. Under 1.3s. Zero hallucinations."],
            ["📞","A2","Call Intel","Auto-transcribe, score, flag and report every call. Full compliance audit trail."],
            ["⚡","A3","Reactivate","Re-engage dormant leads via automated sequences. Stops instantly on reply."],
            ["📡","A4","Audience Sync","Sync verified sales outcomes to ad platforms as privacy-safe hashed audiences."],
            ["🌐","A5","Network View","Manage partner networks, prevent duplicates, track partner performance."],
          ].map(([emoji, code, name, desc], i) => (
            <div key={i} style={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: 16, padding: "26px 18px", textAlign: "center", transition: "transform .3s,box-shadow .3s,border-color .3s", position: "relative", overflow: "hidden" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = "0 16px 40px rgba(2,132,199,.12)"; e.currentTarget.style.borderColor = "#BAE6FD"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.borderColor = "#E2E8F0"; }}>
              <div style={{ fontSize: 34, marginBottom: 10 }}>{emoji}</div>
              <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: ".14em", color: "#0284C7", textTransform: "uppercase", marginBottom: 6 }}>Agent {code}</div>
              <div style={{ fontSize: 15, fontWeight: 700, color: "#0F172A", marginBottom: 8 }}>{name}</div>
              <div style={{ fontSize: 12.5, color: "#64748B", lineHeight: 1.6 }}>{desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── AGENT A1 ── */}
      <section style={S.white} id="a1">
        <div ref={fade3.ref} className="lp-feature-grid" style={fade3.style}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <Label>Agent A1 · Call Assist</Label>
            <Title>Your Operators Get the Right Answer in Under 1.3 Seconds</Title>
            <Sub>While a customer is on the line, your operator types any product question. Agent A1 instantly searches your approved catalog and returns a verified, grounded answer — never a fabricated claim.</Sub>
            <ul style={{ listStyle: "none", padding: 0, margin: "0 0 28px" }}>
              {["Searches only your tenant-approved product catalog and documents","Blocks prohibited claims before they reach the customer","Shows confidence score and verified source for every answer","Stale inventory visibly marked — operators never quote wrong prices","Operator identity, quota and entitlement verified on every query"].map((t, i) => <CheckItem key={i}>{t}</CheckItem>)}
            </ul>
            <ExBox label="📍 Real-World Example — Apex Financial Solutions">
              A sales operator is live with a customer who asks: <em>"What's the minimum deposit for Commercial Property Finance?"</em>
              <br /><br />Without A1: 3-minute hold searching email chains. With A1: verified answer in <strong>847ms</strong> — <em>"Min deposit: 25%. LTV up to 75%. Source: Commercial_Products_v3.pdf"</em>
            </ExBox>
          </div>
          <div className="lp-img-container" onClick={() => setSelectedScreenIndex(3)}>
            <img src={SCREENS[3].src} alt="Agent A1" title="Click to view full screen" style={{ border: "1px solid #E2E8F0", boxShadow: "0 20px 60px rgba(0,0,0,.1)" }} />
          </div>
        </div>
      </section>

      {/* ── AGENT A2 ── */}
      <section style={S.dark} id="a2">
        <div ref={fade4.ref} className="lp-feature-grid-reverse" style={fade4.style}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <Label style={{ background: "rgba(2,132,199,.15)", borderColor: "rgba(2,132,199,.4)", color: "#38BDF8" }}>Agent A2 · Call Intel</Label>
            <Title style={{ color: "#F1F5F9" }}>Every Call Scored, Flagged and Reported — Automatically</Title>
            <Sub style={{ color: "#94A3B8" }}>Agent A2 transforms call recordings into actionable intelligence: transcripts, speaker separation, structured data extraction, compliance scoring, and management reports.</Sub>
            <ul style={{ listStyle: "none", padding: 0, margin: "0 0 28px" }}>
              {["Auto-transcribes with speaker diarization — even noisy, code-mixed audio","Extracts: budget, interest level, objections, competitors, timeline, disclosures","Deterministic compliance scoring — no AI hallucination in calculations","Policy violations queued for human review with full audit trail","Qualified leads auto-forwarded to Agent A3 for reactivation"].map((t, i) => (
                <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12, fontSize: 14, color: "#94A3B8", marginBottom: 10 }}>
                  <span style={{ width: 20, height: 20, background: "rgba(2,132,199,.15)", border: "1px solid rgba(2,132,199,.4)", borderRadius: 5, display: "flex", alignItems: "center", justifyContent: "center", color: "#38BDF8", fontSize: 11, fontWeight: 700, flexShrink: 0, marginTop: 2 }}>✓</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <div style={{ background: "rgba(5,150,105,.08)", border: "1px solid rgba(5,150,105,.4)", borderLeft: "4px solid #34D399", borderRadius: 12, padding: "18px 22px", marginTop: 22 }}>
              <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: ".12em", textTransform: "uppercase", color: "#34D399", marginBottom: 8 }}>📍 Real-World Example — Metro Realty Group</div>
              <div style={{ fontSize: 13.5, color: "#6EE7B7", lineHeight: 1.7 }}>
                Metro Realty gets 340 calls/day. Before A2: compliance sampled 8 calls/week. A regulator audit found 3 undisclosed fee violations — <strong>$85,000 in fines</strong>.<br /><br />After A2: <strong>100% of calls scored</strong>. Every policy flag visible within minutes, fully auditable.
              </div>
            </div>
          </div>
          <div className="lp-img-container" onClick={() => setSelectedScreenIndex(4)}>
            <img src={SCREENS[4].src} alt="Agent A2" title="Click to view full screen" style={{ border: "1px solid rgba(255,255,255,.1)", boxShadow: "0 20px 60px rgba(0,0,0,.3)" }} />
          </div>
        </div>
      </section>

      {/* ── AGENT A3 ── */}
      <section style={S.white} id="a3">
        <div ref={fade5.ref} className="lp-feature-grid" style={fade5.style}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <Label>Agent A3 · Reactivate</Label>
            <Title>Turn Your Dormant Lead List Into Active Revenue</Title>
            <Sub>Upload a bulk lead list or receive qualified records from A2. Agent A3 runs automated multi-step outreach sequences — and stops the moment a real human replies.</Sub>
            <ul style={{ listStyle: "none", padding: 0, margin: "0 0 28px" }}>
              {["Checks duplicates, opt-outs, cooldowns and existing conversations before sending","Builds personalised messages from approved templates and current catalog data","Configurable multi-day sequences: Day 1, Day 3, Day 7, Day 14","Stops all future messages within 60 seconds of any inbound reply","Per-tenant daily sending limits enforced centrally — no quota breaches"].map((t, i) => <CheckItem key={i}>{t}</CheckItem>)}
            </ul>
            <ExBox label="📍 Real-World Example — Horizon Insurance">
              Horizon had 4,200 dormant leads with zero bandwidth to re-engage them.
              <br /><br />With A3: CSV uploaded, sequences launched. In 14 days — <strong>847 contacted, 34 replied, 12 booked appointments</strong>. Zero opt-out complaints. Every reply handed to a human within 55 seconds.
            </ExBox>
          </div>
          <div className="lp-img-container" onClick={() => setSelectedScreenIndex(5)}>
            <img src={SCREENS[5].src} alt="Agent A3" title="Click to view full screen" style={{ border: "1px solid #E2E8F0", boxShadow: "0 20px 60px rgba(0,0,0,.1)" }} />
          </div>
        </div>
      </section>

      {/* ── AGENTS A4 + A5 ── */}
      <section style={S.dark} id="a4-a5">
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <Label style={{ background: "rgba(2,132,199,.15)", borderColor: "rgba(2,132,199,.4)", color: "#38BDF8" }}>Agents A4 &amp; A5</Label>
          <Title style={{ color: "#F1F5F9", margin: "0 auto 16px" }}>Complete Your Revenue Ecosystem</Title>
          <Sub style={{ color: "#94A3B8", margin: "0 auto 0" }}>Close the loop between sales outcomes and advertising spend — and bring order to your partner distribution network.</Sub>
        </div>
        <div ref={fade6.ref} style={{ ...fade6.style, display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(340px,1fr))", gap: 24 }}>
          {[
            { emoji: "📡", label: "AGENT A4 · AUDIENCE SYNC", labelColor: "#38BDF8", title: "Stop Wasting Ad Budget on the Wrong People", desc: "Reads verified sales outcomes, hashes identifiers, and creates or updates audience segments in your advertising accounts automatically. Raw personal data never leaves the platform.", checks: ["Audiences below minimum size withheld automatically","Changed outcome removes from old audience and adds to new","Requires consent and ad terms sign-off before activation"], exBg: "rgba(5,150,105,.1)", exBord: "rgba(52,211,153,.3)", exAccent: "#34D399", exLabel: "📍 EXAMPLE", exColor: "#6EE7B7", exText: "A finance company retargeting 3,400 already-converted customers. After A4 sync: Ad spend dropped 28%, conversion rate up 41%." },
            { emoji: "🌐", label: "AGENT A5 · NETWORK VIEW", labelColor: "#A78BFA", title: "Manage Partners Without the Chaos", desc: "Broadcasts catalog updates to authorised partners, runs deduplication against a cross-partner index, and provides full performance metrics.", checks: ["Catalog changes reach partners within configured time window","Duplicate submissions return original ID — no second record created","Full partner scorecard: quality %, conversion %, avg response time"], exBg: "rgba(124,58,237,.1)", exBord: "rgba(167,139,250,.3)", exAccent: "#A78BFA", exLabel: "📍 EXAMPLE", exColor: "#C4B5FD", exText: "Property developer with 18 partner agencies found 23% of submissions were duplicates causing commission disputes. After A5: zero duplicates, zero disputes." },
          ].map((a, i) => (
            <div key={i} style={{ background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.12)", borderRadius: 20, padding: 30 }}>
              <div style={{ fontSize: 36, marginBottom: 12 }}>{a.emoji}</div>
              <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: ".14em", color: a.labelColor, marginBottom: 8 }}>{a.label}</div>
              <h3 style={{ fontSize: 19, fontWeight: 700, color: "#F1F5F9", marginBottom: 12 }}>{a.title}</h3>
              <p style={{ fontSize: 13, color: "#94A3B8", lineHeight: 1.7, marginBottom: 14 }}>{a.desc}</p>
              <ul style={{ listStyle: "none", padding: 0, marginBottom: 16 }}>
                {a.checks.map((c, j) => <li key={j} style={{ fontSize: 13, color: "#94A3B8", display: "flex", gap: 8, marginBottom: 7 }}><span style={{ color: a.labelColor }}>✓</span>{c}</li>)}
              </ul>
              <div style={{ background: a.exBg, border: `1px solid ${a.exBord}`, borderLeft: `4px solid ${a.exAccent}`, borderRadius: 10, padding: 14 }}>
                <div style={{ fontSize: 10, fontWeight: 800, color: a.exAccent, marginBottom: 6 }}>{a.exLabel}</div>
                <p style={{ fontSize: 13, color: a.exColor, lineHeight: 1.6 }}>{a.exText}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── TENANT DASHBOARD ── */}
      <section style={S.white} id="dashboard">
        <div ref={fade7.ref} className="lp-feature-grid-reverse" style={fade7.style}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <Label>Tenant Dashboard</Label>
            <Title>Every Client Gets Their Own Command Centre</Title>
            <Sub>Each tenant gets a branded dashboard showing only what they're entitled to see. Unit managers see their office. Org admins see all units. Data never crosses boundaries.</Sub>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {["Weekly summary: calls processed, scored, policy flags, SLA breaches","Unit-by-unit performance breakdown table with drill-down","Live Agent A1 assist panel embedded directly in the overview","Policy flag queue with approve/escalate actions and full audit log","Catalog manager: upload CSV/Excel, view loaded products instantly","Usage vs quota meters — tenants self-monitor their limits at a glance"].map((t, i) => <CheckItem key={i}>{t}</CheckItem>)}
            </ul>
          </div>
          <div className="lp-img-container" onClick={() => setSelectedScreenIndex(2)}>
            <img src={SCREENS[2].src} alt="Tenant Dashboard" title="Click to view full screen" style={{ border: "1px solid #E2E8F0", boxShadow: "0 20px 60px rgba(0,0,0,.1)" }} />
          </div>
        </div>
      </section>

      {/* ── WIZARD ── */}
      <section style={S.wizard} id="how">
        <div style={{ maxWidth: 820, margin: "0 auto", textAlign: "center", marginBottom: 52 }}>
          <Label>Admin Console · No-Code Provisioning</Label>
          <Title style={{ margin: "0 auto 16px" }}>Onboard a New Client in 30 Minutes — No Developer Needed</Title>
          <Sub style={{ margin: "0 auto 0" }}>An 8-step guided wizard to fully configure a new tenant: structure, agents, integrations, catalog, and benchmarking — all in the browser, zero code.</Sub>
        </div>
        <div ref={fade8.ref} className="lp-wizard-grid" style={fade8.style}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 14 }}>
            {[["1","Organisation","Company name, region, branding and retention"],["2","Unit Structure","Define hierarchy: head office, branches, teams"],["3","Agents & Quotas","Toggle each agent on/off, set daily/monthly limits"],["4","Integrations","CRM, telephony, WhatsApp, ad platform credentials"],["5","Catalog Upload","Upload product CSV — validated and loaded instantly"],["6","Settings","Thresholds, schedules, languages and recipients"],["7","Benchmarking","Run with real sample data — human reviewer signs off"],["8","Go Live","Shadow mode first, then controlled switch to active"]].map(([num, title, desc], i) => (
              <div key={i} style={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: 12, padding: 18, textAlign: "center", transition: "transform .3s,box-shadow .3s" }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,.08)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>
                <div style={{ width: 30, height: 30, background: "linear-gradient(135deg,#0284C7,#7C3AED)", color: "#fff", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 800, margin: "0 auto 10px" }}>{num}</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#0F172A", marginBottom: 5 }}>{title}</div>
                <div style={{ fontSize: 11.5, color: "#64748B", lineHeight: 1.5 }}>{desc}</div>
              </div>
            ))}
          </div>
          <div className="lp-img-container" onClick={() => setSelectedScreenIndex(7)}>
            <img src={SCREENS[7].src} alt="Provisioning Wizard" title="Click to view full screen" style={{ border: "1px solid #E2E8F0", boxShadow: "0 20px 60px rgba(0,0,0,.1)" }} />
          </div>
        </div>
      </section>

      {/* ── USE CASES ── */}
      <section style={S.light} id="cases">
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <Label>Real-World Impact</Label>
          <Title style={{ margin: "0 auto 16px" }}>Proven Across Financial Services, Insurance &amp; Real Estate</Title>
          <Sub style={{ margin: "0 auto 0" }}>Built for outbound B2B sales organisations managing calls, leads, catalogs and compliance at scale.</Sub>
        </div>
        <div ref={fade9.ref} style={{ ...fade9.style, display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(270px,1fr))", gap: 22 }}>
          {[
            { accent: "#0284C7", gradA: "#0284C7", gradB: "#0369A1", tag: "🏦 Financial Services", title: "Business Lending Firm — 12 Branch Offices", desc: "Operators needed to quote loan terms accurately on live calls without memorising hundreds of product variants. Compliance violations were causing regulatory friction.", stats: [["<1s","Answer Latency"],["0","Prohibited Claims"],["94%","Call Coverage"]] },
            { accent: "#7C3AED", gradA: "#7C3AED", gradB: "#6D28D9", tag: "🛡️ Insurance", title: "Regional Insurer — 4,200 Dormant Leads", desc: "Sales team couldn't recontact dormant leads manually, and ad retargeting was expensive because audiences were never updated after sales outcomes.", stats: [["34","Replies in 14 Days"],["-28%","Ad Spend Waste"],["+41%","Conversion Rate"]] },
            { accent: "#059669", gradA: "#059669", gradB: "#047857", tag: "🏡 Real Estate", title: "Property Developer — 18 Partner Agencies", desc: "Commission disputes were damaging partner relationships due to duplicate lead submissions. Catalog updates took 3–5 days to reach partner agencies.", stats: [["0","Duplicate Disputes"],["<2hr","Catalog Sync"],["18","Partners Connected"]] },
          ].map((c, i) => (
            <div key={i} style={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: 16, padding: 26, position: "relative", overflow: "hidden", transition: "transform .3s,box-shadow .3s" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 16px 40px rgba(0,0,0,.08)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 4, background: `linear-gradient(90deg,${c.gradA},${c.gradB})` }} />
              <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: ".12em", textTransform: "uppercase", color: c.accent, marginBottom: 12 }}>{c.tag}</div>
              <div style={{ fontSize: 17, fontWeight: 700, color: "#0F172A", marginBottom: 10, lineHeight: 1.4 }}>{c.title}</div>
              <div style={{ fontSize: 13, color: "#64748B", lineHeight: 1.7, marginBottom: 18 }}>{c.desc}</div>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                {c.stats.map(([n, l], j) => <StatCard key={j} num={n} lbl={l} />)}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── BUSINESS IMPACT ── */}
      <section style={S.blue} id="impact">
        <Label style={{ background: "rgba(255,255,255,.15)", borderColor: "rgba(255,255,255,.3)", color: "#fff" }}>Business Impact</Label>
        <Title style={{ color: "#fff", margin: "0 auto 16px" }}>The Numbers Speak for Themselves</Title>
        <Sub style={{ color: "rgba(255,255,255,.75)", margin: "0 auto 52px" }}>Across all five agents, SalesAgent AI delivers measurable, compounding returns across the entire sales operation.</Sub>
        <div ref={fade10.ref} style={{ ...fade10.style, display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))", gap: 18 }}>
          {[["847ms","Average Call Assist Response","Verified answers in under 1 second, keeping customers engaged and deals moving."],["100%","Call Coverage for Compliance","Every single call analysed. No more sampling 2% and hoping violations stay hidden."],["60s","Max Human Handoff on Reply","The moment a lead replies, a human operator is notified within 60 seconds."],["30min","New Tenant Onboarding","From zero to fully operational — no developer, no SQL, no deployment."],["Zero","Fabricated Product Claims","All A1 answers grounded in your approved catalog. Prohibited claims intercepted."],["∞","Tenants from One Platform","Completely isolated per tenant — separate data, configs, quotas, branding."]].map(([num, lbl, det], i) => (
            <div key={i} style={{ background: "rgba(255,255,255,.12)", border: "1px solid rgba(255,255,255,.2)", borderRadius: 16, padding: "26px 18px", backdropFilter: "blur(10px)", transition: "background .3s" }}
              onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,.18)")}
              onMouseLeave={e => (e.currentTarget.style.background = "rgba(255,255,255,.12)")}>
              <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 40, fontWeight: 800, color: "#fff", lineHeight: 1, marginBottom: 8 }}>{num}</div>
              <div style={{ fontSize: 14, color: "rgba(255,255,255,.8)", marginBottom: 8, fontWeight: 500 }}>{lbl}</div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,.5)", lineHeight: 1.6 }}>{det}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── ROLES ── */}
      <section style={S.light} id="who">
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <Label>Who Uses the Platform</Label>
          <Title style={{ margin: "0 auto 16px" }}>Built for Every Role in Your Organisation</Title>
          <Sub style={{ margin: "0 auto 0" }}>Role-based access control means every user sees exactly what they need — and nothing they shouldn't.</Sub>
        </div>
        <div ref={fade11.ref} style={{ ...fade11.style, display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(210px,1fr))", gap: 18 }}>
          {[
            { ico: "👑", title: "Platform Admin", desc: "Creates and configures all tenant organisations. Full platform oversight and metering.", perms: ["✓ Create and configure any tenant","✓ Manage integrations, quotas, prompts","✓ View platform-wide metering and alerts"], bad: [] },
            { ico: "🏢", title: "Tenant Org Admin", desc: "Views performance across all child units. Manages users, roles, and tenant settings.", perms: ["✓ View all units and child data","✓ Manage users and access roles","✓ Review compliance flag queue"], bad: [] },
            { ico: "🏪", title: "Unit Manager", desc: "Sees data only for their office or account. Cannot see sibling or parent units.", perms: ["✓ View own unit metrics","✓ Approve or escalate flags"], bad: ["✗ Cannot view other units"] },
            { ico: "🔍", title: "Reviewer", desc: "Compliance reviewers who manage the policy flag queue and maintain the audit trail.", perms: ["✓ View assigned flag queue","✓ Approve, dismiss or escalate flags","✓ Add notes to the audit trail"], bad: [] },
            { ico: "🎧", title: "Operator", desc: "Frontline sales operators who use Agent A1 during live calls and view own scorecards.", perms: ["✓ Use A1 live call assist","✓ View own call scorecard"], bad: ["✗ Cannot see other operators' data"] },
          ].map((r, i) => (
            <div key={i} style={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: 16, padding: 26, transition: "transform .3s,box-shadow .3s" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 32px rgba(0,0,0,.08)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>
              <div style={{ fontSize: 26, marginBottom: 12 }}>{r.ico}</div>
              <div style={{ fontSize: 15, fontWeight: 700, color: "#0F172A", marginBottom: 8 }}>{r.title}</div>
              <div style={{ fontSize: 13, color: "#64748B", lineHeight: 1.7, marginBottom: 14 }}>{r.desc}</div>
              {r.perms.map((p, j) => <div key={j} style={{ fontSize: 11.5, color: "#059669", display: "flex", alignItems: "center", gap: 5, marginBottom: 5 }}>{p}</div>)}
              {r.bad.map((p, j) => <div key={j} style={{ fontSize: 11.5, color: "#E11D48", display: "flex", alignItems: "center", gap: 5, marginBottom: 5 }}>{p}</div>)}
            </div>
          ))}
        </div>
      </section>

      {/* ── SECURITY ── */}
      <section style={S.dark} id="security">
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <Label style={{ background: "rgba(2,132,199,.15)", borderColor: "rgba(2,132,199,.4)", color: "#38BDF8" }}>Security &amp; Compliance</Label>
          <Title style={{ color: "#fff", margin: "0 auto 16px" }}>Enterprise-Grade Security. Compliance-First Architecture.</Title>
          <Sub style={{ color: "#94A3B8", margin: "0 auto 0" }}>Built from the ground up for organisations where data security, regulatory compliance, and customer privacy are non-negotiable.</Sub>
        </div>
        <div ref={fade12.ref} style={{ ...fade12.style, display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(210px,1fr))", gap: 18, textAlign: "left" }}>
          {[["🔒","Encryption Everywhere","All data encrypted in transit and at rest. Credentials never exposed in logs, exports, or API responses."],["🗂️","Complete Audit Trails","Every config change, flag resolution, and agent action logged with actor identity and timestamp."],["🚫","Global Opt-Out Enforcement","An opt-out permanently blocks all messaging from every agent and tenant — enforced centrally before every send."],["🌍","Data Region Control","Storage and processing stays in your declared region. Per-tenant model provider overrides for data residency compliance."],["🔑","Zero Cross-Tenant Leakage","Server-side permissions block child users from accessing parent or sibling data — even through crafted API requests."],["💰","Spending Caps & Kill Switches","Enforced before any action creating customer cost. Daily limits, monthly quotas, emergency kill switches in every agent."],["🗑️","Automatic Data Retention","Per-tenant retention periods applied automatically. Data exported on request and deleted on termination."],["🔐","Privacy-Safe Audiences","Agent A4 hashes all personal identifiers before they leave the platform. Raw personal data never reaches ad APIs."]].map(([ico, title, desc], i) => (
            <div key={i} style={{ background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.1)", borderRadius: 14, padding: 22, transition: "background .3s" }}
              onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,.08)")}
              onMouseLeave={e => (e.currentTarget.style.background = "rgba(255,255,255,.05)")}>
              <div style={{ fontSize: 22 }}>{ico}</div>
              <h4 style={{ fontSize: 14, fontWeight: 700, color: "#F1F5F9", margin: "10px 0 7px" }}>{title}</h4>
              <p style={{ fontSize: 12.5, color: "#94A3B8", lineHeight: 1.6 }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── TECH STACK ── */}
      <section style={S.white} id="tech">
        <div style={{ textAlign: "center", marginBottom: 44 }}>
          <Label>Technology</Label>
          <Title style={{ margin: "0 auto 16px" }}>Modern, Scalable Stack. No Vendor Lock-In.</Title>
          <Sub style={{ margin: "0 auto 0" }}>Enterprise-ready architecture built on proven open technologies.</Sub>
        </div>
        <div ref={fade13.ref} style={{ ...fade13.style, display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(125px,1fr))", gap: 14 }}>
          {[["⚛️","React + Vite"],["🟢","Node.js + Express"],["🐘","PostgreSQL"],["🔐","JWT Auth + RBAC"],["🤖","LLM Integration"],["🎙️","Whisper Transcription"],["📦","Cloudflare R2"],["💬","WhatsApp Cloud API"],["📡","Telephony Webhooks"],["🔄","n8n Workflow Engine"]].map(([ico, name], i) => (
            <div key={i} style={{ background: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: 10, padding: 14, fontSize: 12, fontWeight: 600, color: "#64748B", textAlign: "center", transition: "border-color .2s,color .2s" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "#0284C7"; e.currentTarget.style.color = "#0284C7"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "#E2E8F0"; e.currentTarget.style.color = "#64748B"; }}>
              <div style={{ fontSize: 20, marginBottom: 6 }}>{ico}</div>
              {name}
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={S.cta} id="cta">
        <div ref={fade14.ref} style={{ ...fade14.style, background: "#fff", border: "1px solid #E2E8F0", borderRadius: 24, padding: 48, maxWidth: 720, margin: "0 auto", boxShadow: "0 20px 60px rgba(0,0,0,.06)" }}>
          <div style={{ fontSize: 44, marginBottom: 16 }}>🚀</div>
          <Label>Ready to Transform Your Sales Operation?</Label>
          <Title style={{ margin: "0 auto 16px" }}>See SalesAgent AI Live in Your Environment</Title>
          <Sub style={{ margin: "0 auto 32px" }}>Book a personalised demo. We'll walk through each agent with your own product catalog, call scenarios, and compliance requirements.</Sub>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, marginBottom: 32 }}>
            <Link href="/login" style={{ background: "linear-gradient(135deg,#0284C7,#0369A1)", color: "#fff", padding: "15px 36px", borderRadius: 10, fontSize: 16, fontWeight: 700, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8 }}>
              🎯 Access the Platform
            </Link>
            <p style={{ fontSize: 13, color: "#94A3B8", margin: 0 }}>Secure login · Role-based access · Your data stays yours</p>
          </div>
          <hr style={{ border: "none", borderTop: "1px solid #E2E8F0", margin: "0 0 28px" }} />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20, textAlign: "center" }}>
            {[["📋","Integration Guide","CRM, telephony and API docs"],["🎓","Tutorial Videos","Agent walkthroughs and setup guides"],["💬","Talk to Sales","Custom pricing for your team size"]].map(([ico, title, desc], i) => (
              <div key={i}>
                <div style={{ fontSize: 22, marginBottom: 6 }}>{ico}</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#0F172A", marginBottom: 4 }}>{title}</div>
                <div style={{ fontSize: 12, color: "#64748B" }}>{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER (Developer Profile & Freelance Contact) ── */}
      <footer style={{ background: "#06070C", color: "#94A3B8", padding: "72px 5% 44px", borderTop: "1px solid rgba(255,255,255,.08)" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 52, marginBottom: 52, textAlign: "left" }}>
          
          {/* Left Column: Developer Profile */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
              <a
                href="https://manjunathitagi.vercel.app/"
                target="_blank"
                rel="noreferrer"
                style={{
                  width: 44,
                  height: 44,
                  background: "linear-gradient(135deg, rgba(5, 150, 105, 0.2), rgba(2, 132, 199, 0.2))",
                  border: "1px solid rgba(52, 211, 153, 0.4)",
                  borderRadius: "12px",
                  color: "#34D399",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 800,
                  fontSize: 17,
                  textDecoration: "none",
                  boxShadow: "0 4px 14px rgba(5, 150, 105, 0.15)"
                }}
              >
                MI
              </a>
              <div>
                <a
                  href="https://manjunathitagi.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    fontSize: 22,
                    fontWeight: 800,
                    color: "#F8FAFC",
                    fontFamily: "'Space Grotesk', sans-serif",
                    textDecoration: "none",
                    display: "block",
                    lineHeight: 1.1,
                    transition: "color .2s"
                  }}
                  onMouseEnter={e => (e.currentTarget.style.color = "#38BDF8")}
                  onMouseLeave={e => (e.currentTarget.style.color = "#F8FAFC")}
                >
                  Manjunath Itagi
                </a>
                <span style={{ fontSize: 12, color: "#34D399", fontWeight: 600 }}>
                  Full Stack Developer · Fintech &amp; AI Products
                </span>
              </div>
            </div>
            <p style={{ fontSize: 13.5, color: "#94A3B8", lineHeight: 1.7, marginBottom: 20, maxWidth: 440 }}>
              Building scalable web applications, custom CRM/compliance platforms, and AI systems with <strong>Next.js, React, TypeScript, Django &amp; FastAPI</strong>. Based in Bengaluru, India.
            </p>

            {/* Freelance & Hiring Callout Box */}
            <div style={{ background: "linear-gradient(135deg, rgba(5, 150, 105, 0.1), rgba(2, 132, 199, 0.08))", border: "1px solid rgba(52, 211, 153, 0.3)", borderRadius: "14px", padding: "16px 20px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, fontWeight: 700, color: "#34D399", marginBottom: 6 }}>
                <span style={{ width: 8, height: 8, background: "#34D399", borderRadius: "50%", display: "inline-block", boxShadow: "0 0 10px #34D399" }}></span>
                Open for Freelance Projects &amp; Team Hiring
              </div>
              <p style={{ fontSize: 12.5, color: "#CBD5E1", lineHeight: 1.6, margin: 0 }}>
                Looking to build a custom website, web app, or hire a reliable Full Stack developer for your project or engineering team? Let's connect!
              </p>
            </div>
          </div>

          {/* Middle Column: Quick Links & Navigation */}
          <div>
            <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: ".14em", textTransform: "uppercase", color: "#64748B", marginBottom: 20 }}>
              PLATFORM NAVIGATION
            </div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 11 }}>
              {[
                { label: "AI Sales Agents (A1–A5)", href: "#agents" },
                { label: "No-Code Provisioning Wizard", href: "#how" },
                { label: "Industry Use Cases", href: "#cases" },
                { label: "Security & Compliance Architecture", href: "#security" },
                { label: "Technology Stack", href: "#tech" },
              ].map((item, i) => (
                <li key={i}>
                  <a href={item.href} style={{ color: "#94A3B8", textDecoration: "none", fontSize: 14, fontWeight: 500, transition: "color .2s" }}
                    onMouseEnter={e => (e.currentTarget.style.color = "#38BDF8")}
                    onMouseLeave={e => (e.currentTarget.style.color = "#94A3B8")}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Connect & Hire for Freelance */}
          <div>
            <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: ".14em", textTransform: "uppercase", color: "#64748B", marginBottom: 20 }}>
              LET'S CONNECT &amp; BUILD
            </div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 14 }}>
              <li>
                <a href="https://manjunathitagi.vercel.app/" target="_blank" rel="noreferrer" style={{ color: "#38BDF8", textDecoration: "none", fontSize: 14, fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 10, transition: "opacity .2s" }}
                  onMouseEnter={e => (e.currentTarget.style.opacity = "0.8")}
                  onMouseLeave={e => (e.currentTarget.style.opacity = "1")}>
                  <span style={{ fontSize: 16 }}>🌐</span> Portfolio: manjunathitagi.vercel.app
                </a>
              </li>
              <li>
                <a href="mailto:mdmanjuitagi@gmail.com" style={{ color: "#F1F5F9", textDecoration: "none", fontSize: 14, fontWeight: 500, display: "inline-flex", alignItems: "center", gap: 10, transition: "color .2s" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "#38BDF8")}
                  onMouseLeave={e => (e.currentTarget.style.color = "#F1F5F9")}>
                  <span style={{ fontSize: 16 }}>✉️</span> mdmanjuitagi@gmail.com
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/in/manjunath-itagi" target="_blank" rel="noreferrer" style={{ color: "#F1F5F9", textDecoration: "none", fontSize: 14, fontWeight: 500, display: "inline-flex", alignItems: "center", gap: 10, transition: "color .2s" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "#38BDF8")}
                  onMouseLeave={e => (e.currentTarget.style.color = "#F1F5F9")}>
                  <span style={{ fontSize: 16 }}>💼</span> linkedin.com/in/manjunath-itagi
                </a>
              </li>
              <li>
                <a href="https://manjunathitagi.vercel.app/Manjunath_Itagi_FullStack_Resume.pdf" target="_blank" rel="noreferrer" style={{ color: "#34D399", textDecoration: "none", fontSize: 13.5, fontWeight: 600, display: "inline-flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 16 }}>📄</span> Download Full Stack Résumé (PDF)
                </a>
              </li>
            </ul>
          </div>

        </div>

        <hr style={{ border: "none", borderTop: "1px solid rgba(255, 255, 255, 0.08)", margin: "0 0 28px" }} />

        <div style={{ maxWidth: 1240, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16, fontSize: 12.5, color: "#475569" }}>
          <div>© 2026 Manjunath Itagi · Full Stack &amp; AI Developer. All rights reserved.</div>
          <div>Built with Next.js, React, Node.js &amp; Tailwind CSS</div>
        </div>
      </footer>

      {/* ── FULLSCREEN IMAGE LIGHTBOX MODAL ── */}
      {selectedScreenIndex !== null && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 9999,
            background: "rgba(15, 23, 42, 0.95)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "20px 16px",
          }}
          onClick={() => setSelectedScreenIndex(null)}
        >
          {/* Top Bar */}
          <div
            style={{
              width: "100%",
              maxWidth: 1200,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              color: "#FFFFFF",
              gap: 12,
            }}
            onClick={e => e.stopPropagation()}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
              <span style={{ fontSize: 12, fontWeight: 800, background: "#0284C7", color: "#FFFFFF", padding: "3px 10px", borderRadius: 99 }}>
                {selectedScreenIndex + 1} / {SCREENS.length}
              </span>
              <span style={{ fontSize: "clamp(13px, 2vw, 16px)", fontWeight: 700, color: "#F8FAFC" }}>
                {SCREENS[selectedScreenIndex].label}
              </span>
            </div>
            <button
              onClick={() => setSelectedScreenIndex(null)}
              style={{
                background: "rgba(255, 255, 255, 0.2)",
                border: "none",
                color: "#FFFFFF",
                width: 38,
                height: 38,
                borderRadius: "50%",
                fontSize: 18,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
              aria-label="Close modal"
            >
              ✕
            </button>
          </div>

          {/* Main Image */}
          <div
            style={{
              flex: 1,
              width: "100%",
              maxWidth: 1200,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "16px 0",
              overflow: "auto",
            }}
            onClick={e => e.stopPropagation()}
          >
            <img
              src={SCREENS[selectedScreenIndex].src}
              alt={SCREENS[selectedScreenIndex].label}
              style={{
                maxWidth: "100%",
                maxHeight: "75vh",
                objectFit: "contain",
                borderRadius: 12,
                boxShadow: "0 25px 60px rgba(0, 0, 0, 0.6)",
                border: "1px solid rgba(255, 255, 255, 0.15)",
              }}
            />
          </div>

          {/* Bottom Bar Controls */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              paddingTop: 8,
            }}
            onClick={e => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedScreenIndex(prev => (prev === null || prev === 0 ? SCREENS.length - 1 : prev - 1))}
              style={{
                background: "rgba(255, 255, 255, 0.15)",
                border: "1px solid rgba(255, 255, 255, 0.25)",
                color: "#FFFFFF",
                padding: "8px 20px",
                borderRadius: 99,
                fontSize: 14,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              ← Previous
            </button>
            <span style={{ fontSize: 12, color: "#94A3B8" }}>Pinch/Scroll to zoom</span>
            <button
              onClick={() => setSelectedScreenIndex(prev => (prev === null || prev === SCREENS.length - 1 ? 0 : prev + 1))}
              style={{
                background: "rgba(255, 255, 255, 0.15)",
                border: "1px solid rgba(255, 255, 255, 0.25)",
                color: "#FFFFFF",
                padding: "8px 20px",
                borderRadius: 99,
                fontSize: 14,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Next →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
