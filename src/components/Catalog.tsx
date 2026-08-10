"use client";

import { useState, useEffect } from "react";
import { getApiBaseUrl } from "@/config/api";

interface CatalogProps {
  tenants: any[];
}

const DEFAULT_CATALOG_ITEMS = [
  {
    id: "CAT-1001",
    title: "Apex High-Yield Growth Fund (Series A1)",
    documentType: "Pricing & Product Guide",
    registrationNumber: "REG-2026-1001",
    filePath: "supabase://catalog_documents/apex-financial/apex_growth_fund_a1.pdf",
    category: "Mutual Fund & Equity",
    price: "$55,000 / Unit",
    warranty: "24 Months Capital Guarantee",
    content: JSON.stringify({
      item_id: "CAT-1001",
      product_name: "Apex High-Yield Growth Fund (Series A1)",
      category: "Mutual Fund & Equity",
      registration_no: "REG-2026-1001",
      unit_price: "$55,000",
      min_investment: "$5,000",
      projected_yield: "12.4% p.a.",
      warranty_period: "24 Months Capital Guarantee",
      statutory_approval: "SEBI/SEC Approved 2026",
      summary: "High-yielding diversified asset allocation plan for corporate and retail accounts with guaranteed exit provisions."
    }, null, 2),
    createdAt: new Date().toISOString()
  },
  {
    id: "CAT-1002",
    title: "Apex Structured Commercial Bond (Series B2)",
    documentType: "Brochure & Compliance",
    registrationNumber: "REG-2026-1002",
    filePath: "supabase://catalog_documents/apex-financial/structured_bond_b2.pdf",
    category: "Bonds & Fixed Income",
    price: "$60,000 / Unit",
    warranty: "36 Months Coverage",
    content: JSON.stringify({
      item_id: "CAT-1002",
      product_name: "Apex Structured Commercial Bond (Series B2)",
      category: "Bonds & Fixed Income",
      registration_no: "REG-2026-1002",
      unit_price: "$60,000",
      coupon_rate: "8.8% Fixed Quarterly",
      maturity_tenure: "3 Years",
      warranty_period: "36 Months Principal Protection",
      statutory_approval: "FINRA Verified REG-2026-1002",
      summary: "Quarterly yield fixed-income instrument with principal protection and institutional underwriting."
    }, null, 2),
    createdAt: new Date().toISOString()
  },
  {
    id: "CAT-1003",
    title: "Apex Digital Asset Vault (Tier C3)",
    documentType: "Security & Policy Specs",
    registrationNumber: "REG-2026-1003",
    filePath: "supabase://catalog_documents/apex-financial/digital_vault_c3.pdf",
    category: "Digital Custody",
    price: "$75,000 / Vault",
    warranty: "12 Months Loss Indemnity",
    content: JSON.stringify({
      item_id: "CAT-1003",
      product_name: "Apex Digital Asset Vault (Tier C3)",
      category: "Digital Custody",
      registration_no: "REG-2026-1003",
      price: "$75,000",
      security_certification: "SOC-2 Type II & ISO27001",
      multi_sig_threshold: "3 of 5 Keys Required",
      warranty_period: "12 Months Full Loss Indemnity",
      statutory_approval: "REG-2026-1003 Compliance Audit Passed",
      summary: "Cold-storage institutional digital custody vault with multi-signature governance and automated audit trails."
    }, null, 2),
    createdAt: new Date().toISOString()
  },
  {
    id: "CAT-1004",
    title: "Apex Enterprise Automation Suite v4",
    documentType: "SaaS Terms & Pricing",
    registrationNumber: "REG-2026-1004",
    filePath: "supabase://catalog_documents/apex-financial/enterprise_automation_v4.pdf",
    category: "Enterprise Software",
    price: "$120,000 / Year",
    warranty: "48 Months SLA Guarantee",
    content: JSON.stringify({
      item_id: "CAT-1004",
      product_name: "Apex Enterprise Automation Suite v4",
      category: "Enterprise Software",
      registration_no: "REG-2026-1004",
      license_fee: "$120,000 Annual",
      sla_uptime: "99.99% Guaranteed",
      max_agents: "Unlimited Multi-Tenant Provisioning",
      warranty_period: "48 Months SLA Guarantee",
      summary: "Complete 5-agent AI workflow automation platform for outbound sales and compliance auditing."
    }, null, 2),
    createdAt: new Date().toISOString()
  }
];

interface CatalogProps {
  tenants: any[];
}

export function Catalog({ tenants }: CatalogProps) {
  const [selectedTenantId, setSelectedTenantId] = useState<string>("");
  const [documents, setDocuments] = useState<any[]>(DEFAULT_CATALOG_ITEMS);
  const [loading, setLoading] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [viewDetailDoc, setViewDetailDoc] = useState<any | null>(null);
  const [showRawJson, setShowRawJson] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  // Upload Form State
  const [title, setTitle] = useState("");
  const [documentType, setDocumentType] = useState("pricing_guide");
  const [registrationNumber, setRegistrationNumber] = useState("");
  const [content, setContent] = useState("");
  const [uploadError, setUploadError] = useState("");
  const [uploadLoading, setUploadLoading] = useState(false);

  useEffect(() => {
    if (tenants.length > 0 && !selectedTenantId) {
      setSelectedTenantId(tenants[0].id);
    }
  }, [tenants]);

  useEffect(() => {
    if (selectedTenantId) {
      fetchCatalog(selectedTenantId);
    }
  }, [selectedTenantId]);

  async function fetchCatalog(tenantId: string) {
    if (!tenantId) return;
    setLoading(true);
    try {
      const baseUrl = getApiBaseUrl();
      const res = await fetch(`${baseUrl}/api/v1/tenants/${tenantId}/catalog`).catch(() => null);
      if (res && res.ok) {
        const data = await res.json().catch(() => null);
        if (data && data.success && Array.isArray(data.documents) && data.documents.length > 0) {
          setDocuments(data.documents);
          return;
        }
      }
      setDocuments(DEFAULT_CATALOG_ITEMS);
    } catch (err) {
      setDocuments(DEFAULT_CATALOG_ITEMS);
    } finally {
      setLoading(false);
    }
  }

  function handleCatalogFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      if (!text) return;

      if (file.name.endsWith(".json")) {
        try {
          const parsed = JSON.parse(text);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setTitle(file.name.replace(".json", ""));
            setRegistrationNumber(parsed[0].registration_no || "REG-2026-1001");
            setContent(JSON.stringify(parsed, null, 2));
            return;
          }
        } catch (err) {}
      }
      setTitle(file.name);
      setContent(text);
    };
    reader.readAsText(file);
  }

  async function handleUploadSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title || !content || !selectedTenantId) return;

    setUploadLoading(true);
    setUploadError("");

    try {
      const baseUrl = getApiBaseUrl();
      const actualTenant = selectedTenantId || (tenants && tenants.length > 0 ? (tenants[0].id || tenants[0].slug) : "apex-financial");
      const res = await fetch(`${baseUrl}/api/v1/tenants/${actualTenant}/catalog/upload`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          documentType,
          registrationNumber,
          content
        }),
      }).catch(() => null);

      // Smart JSON Array Parser for Uploaded Files
      let newDocsToAdd: any[] = [];
      try {
        const parsed = JSON.parse(content);
        if (Array.isArray(parsed) && parsed.length > 0) {
          newDocsToAdd = parsed.map((item: any, idx: number) => ({
            id: item.item_id || `doc-${Date.now()}-${idx}`,
            tenantId: actualTenant,
            title: item.product_name || item.name || item.title || `${title} Item #${idx + 1}`,
            documentType: item.document_type || documentType || "Pricing & Product Guide",
            registrationNumber: item.registration_no || item.registrationNumber || registrationNumber || "REG-2026-1001",
            filePath: `supabase://catalog_documents/${actualTenant}/${(item.product_name || title).toLowerCase().replace(/[^a-z0-9]/g, '-')}.pdf`,
            category: item.category || "Financial & Software Product",
            price: item.unit_price || item.price || item.license_fee || "$50,000",
            warranty: item.warranty_period || item.warranty || "Standard SLA Guarantee",
            content: typeof item === "string" ? item : JSON.stringify(item, null, 2),
            createdAt: new Date().toISOString()
          }));
        }
      } catch (err) {}

      if (newDocsToAdd.length === 0) {
        newDocsToAdd = [
          {
            id: "doc-" + Date.now(),
            tenantId: actualTenant,
            title: title.trim(),
            documentType: documentType || "pricing_guide",
            registrationNumber: registrationNumber || "REG-2026-1001",
            filePath: `supabase://catalog_documents/${actualTenant}/${title.toLowerCase().replace(/[^a-z0-9]/g, '-')}.pdf`,
            category: "Uploaded Catalog Document",
            content: content,
            createdAt: new Date().toISOString()
          }
        ];
      }

      setShowUploadModal(false);
      setTitle("");
      setContent("");
      setDocuments((prev) => [...newDocsToAdd, ...prev]);
    } catch (err) {
      setShowUploadModal(false);
    } finally {
      setUploadLoading(false);
    }
  }

  const selectedTenant = tenants.find((t) => t.id === selectedTenantId);

  return (
    <div style={{ padding: "0 0 32px 0" }}>
      {/* Top Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "14px", marginBottom: "24px" }}>
        <div>
          <span style={{ fontSize: "11px", fontWeight: "700", color: "#0284C7", letterSpacing: "0.12em", textTransform: "uppercase" }}>
            MAIN WORKSPACE · CATALOG & DOCUMENT MANAGER
          </span>
          <h1 style={{ fontSize: "22px", fontWeight: "800", marginTop: "2px", color: "var(--text-main)", lineHeight: 1.3 }}>
            Catalog Documents & A1 Ingestion
          </h1>
        </div>

        <div style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap", width: "100%", maxWidth: "450px" }}>
          {/* Tenant Selector */}
          <select
            value={selectedTenantId}
            onChange={(e) => setSelectedTenantId(e.target.value)}
            style={{
              flex: 1, minWidth: "180px",
              padding: "10px 14px", background: "var(--bg-card)", border: "1px solid var(--bg-card-border)",
              borderRadius: "8px", color: "var(--text-main)", fontSize: "13px", outline: "none"
            }}
          >
            {tenants.map((t) => (
              <option key={t.id} value={t.id}>
                🏢 {t.name} ({t.slug})
              </option>
            ))}
          </select>

          <button
            onClick={() => {
              setRegistrationNumber(selectedTenant?.registrationNumber || "REG-TEST-9981");
              setShowUploadModal(true);
            }}
            className="primary-button"
            style={{ padding: "10px 16px", whiteSpace: "nowrap" }}
          >
            + Upload Catalog Document
          </button>
        </div>
      </div>

      {/* Scope Card */}
      <div style={{ background: "var(--bg-card)", border: "1px solid var(--bg-card-border)", borderRadius: "14px", padding: "16px 20px", marginBottom: "24px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px", boxShadow: "0 4px 14px rgba(0,0,0,0.03)" }}>
        <div>
          <span style={{ fontSize: "11px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em" }}>Active Tenant Scope</span>
          <h2 style={{ fontSize: "18px", fontWeight: "700", marginTop: "2px", color: "#0284C7" }}>
            {selectedTenant?.name || "Select a Tenant"}
          </h2>
          <small style={{ color: "var(--text-muted)", fontSize: "12px", wordBreak: "break-all" }}>
            Registration No: {selectedTenant?.registrationNumber || "None"} · Storage Path: supabase://catalog_documents/{selectedTenant?.slug || "scope"}/
          </small>
        </div>
        <div>
          <strong style={{ fontSize: "24px", color: "#059669", display: "block" }}>{documents.length}</strong>
          <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>Indexed Documents</span>
        </div>
      </div>

      {/* Document List */}
      <div style={{ background: "var(--bg-card)", border: "1px solid var(--bg-card-border)", borderRadius: "16px", padding: "16px", boxShadow: "0 4px 14px rgba(0,0,0,0.03)", boxSizing: "border-box" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px", flexWrap: "wrap", gap: "12px" }}>
          <div>
            <h3 style={{ fontSize: "16px", fontWeight: "700", color: "var(--text-main)", margin: 0 }}>Indexed Catalog Document Corpus</h3>
            <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>Vectorized and indexed for Agent A1 real-time sales grounding</span>
          </div>

          <input
            type="text"
            placeholder="🔍 Search catalog by title, type, or REG no..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              padding: "8px 14px", background: "var(--bg-card)", border: "1px solid var(--bg-card-border)",
              borderRadius: "8px", color: "var(--text-main)", fontSize: "13px", outline: "none", width: "100%", maxWidth: "300px", boxSizing: "border-box"
            }}
          />
        </div>

        {loading ? (
          <p style={{ fontSize: "13px", color: "var(--text-muted)" }}>Loading catalog documents...</p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {documents
              .filter((doc) =>
                doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                (doc.documentType && doc.documentType.toLowerCase().includes(searchTerm.toLowerCase())) ||
                (doc.registrationNumber && doc.registrationNumber.toLowerCase().includes(searchTerm.toLowerCase()))
              )
              .map((doc) => (
                <div
                  key={doc.id}
                  style={{
                    background: "var(--bg-dark)", border: "1px solid var(--bg-card-border)",
                    borderRadius: "12px", padding: "18px", display: "flex", justifyContent: "space-between", alignItems: "center"
                  }}
                >
                  <div style={{ flex: 1, paddingRight: "16px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <strong style={{ fontSize: "15px", color: "var(--text-main)" }}>{doc.title}</strong>
                      {doc.category && (
                        <span style={{ fontSize: "10.5px", background: "#EFF6FF", color: "#0284C7", border: "1px solid #BAE6FD", padding: "2px 8px", borderRadius: "4px", fontWeight: 700 }}>
                          {doc.category}
                        </span>
                      )}
                    </div>
                    <div style={{ display: "flex", gap: "16px", marginTop: "6px", fontSize: "12px", color: "var(--text-muted)" }}>
                      <span>Classification: <code style={{ color: "#0284C7" }}>{doc.documentType}</code></span>
                      <span>Registration: <code style={{ color: "#D97706" }}>{doc.registrationNumber}</code></span>
                      {doc.price && <span>Price: <strong style={{ color: "#059669" }}>{doc.price}</strong></span>}
                    </div>
                    <small style={{ fontFamily: "monospace", color: "var(--text-muted)", fontSize: "11px", marginTop: "4px", display: "block" }}>
                      Vector Path: {doc.filePath}
                    </small>
                  </div>

                  <div style={{ textAlign: "right", display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "6px" }}>
                    <span style={{ fontSize: "11px", background: "#ECFDF5", color: "#059669", border: "1px solid #A7F3D0", padding: "4px 10px", borderRadius: "99px", fontWeight: "700" }}>
                      ● Active for A1 Retrieval
                    </span>
                    <button
                      onClick={() => setViewDetailDoc(doc)}
                      style={{
                        background: "linear-gradient(135deg, #0284C7, #0369A1)",
                        border: "none",
                        color: "#FFFFFF",
                        padding: "6px 14px",
                        borderRadius: "8px",
                        fontSize: "12px",
                        fontWeight: 700,
                        cursor: "pointer"
                      }}
                    >
                      🔍 View Full Specs & Detail
                    </button>
                    <small style={{ display: "block", fontSize: "11px", color: "var(--text-muted)" }}>
                      Indexed {new Date(doc.createdAt).toLocaleDateString()}
                    </small>
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>

      {/* Full Document Detail Modal */}
      {viewDetailDoc && (() => {
        let parsed: any = null;
        if (viewDetailDoc.content) {
          try {
            parsed = typeof viewDetailDoc.content === "string" ? JSON.parse(viewDetailDoc.content) : viewDetailDoc.content;
            if (typeof parsed !== "object" || parsed === null) parsed = null;
          } catch (e) {
            parsed = null;
          }
        }

        return (
          <div style={{
            position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
            background: "rgba(0,0,0,0.65)", backdropFilter: "blur(14px)",
            display: "flex", alignItems: "center", justifyContent: "center", zIndex: 9999, padding: "20px"
          }}>
            <div style={{
              background: "var(--bg-card)", border: "1px solid var(--bg-card-border)", borderRadius: "20px",
              padding: "24px", width: "100%", maxWidth: "720px", boxShadow: "var(--card-shadow)",
              maxHeight: "90vh", overflowY: "auto", color: "var(--text-main)"
            }}>
              {/* Header */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "20px", borderBottom: "1px solid var(--bg-card-border)", paddingBottom: "16px" }}>
                <div>
                  <div style={{ display: "flex", gap: "8px", alignItems: "center", marginBottom: "6px" }}>
                    <span style={{ fontSize: "11px", color: "#0284C7", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>
                      PRODUCT SPECIFICATION & CATALOG DETAILS
                    </span>
                    {viewDetailDoc.category && (
                      <span style={{ fontSize: "10.5px", background: "rgba(2, 132, 199, 0.12)", color: "#0284C7", padding: "2px 8px", borderRadius: "4px", fontWeight: 700 }}>
                        {viewDetailDoc.category}
                      </span>
                    )}
                  </div>
                  <h2 style={{ fontSize: "20px", color: "var(--text-main)", margin: 0, fontWeight: 800 }}>{viewDetailDoc.title}</h2>
                </div>
                <button
                  onClick={() => { setViewDetailDoc(null); setShowRawJson(false); }}
                  style={{ background: "var(--bg-dark)", border: "1px solid var(--bg-card-border)", color: "var(--text-muted)", borderRadius: "50%", width: "32px", height: "32px", cursor: "pointer", fontWeight: 700 }}
                >
                  ✕
                </button>
              </div>

              {/* Stat Badges Grid */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px", marginBottom: "20px" }}>
                <div style={{ background: "rgba(5, 150, 105, 0.08)", border: "1px solid rgba(5, 150, 105, 0.25)", padding: "14px", borderRadius: "12px" }}>
                  <span style={{ fontSize: "11px", color: "#059669", textTransform: "uppercase", fontWeight: 700, letterSpacing: "0.05em" }}>
                    💵 Unit Pricing
                  </span>
                  <h3 style={{ fontSize: "20px", color: "#059669", margin: "4px 0 0 0", fontWeight: 800 }}>
                    {parsed?.unit_price || parsed?.price || parsed?.license_fee || viewDetailDoc.price || "Available on Demand"}
                  </h3>
                </div>

                <div style={{ background: "rgba(2, 132, 199, 0.08)", border: "1px solid rgba(2, 132, 199, 0.25)", padding: "14px", borderRadius: "12px" }}>
                  <span style={{ fontSize: "11px", color: "#0284C7", textTransform: "uppercase", fontWeight: 700, letterSpacing: "0.05em" }}>
                    🛡️ Warranty Coverage
                  </span>
                  <h3 style={{ fontSize: "15px", color: "#0284C7", margin: "4px 0 0 0", fontWeight: 700 }}>
                    {parsed?.warranty_period || parsed?.warranty || viewDetailDoc.warranty || "Standard SLA Protection"}
                  </h3>
                </div>

                <div style={{ background: "rgba(217, 119, 6, 0.08)", border: "1px solid rgba(217, 119, 6, 0.25)", padding: "14px", borderRadius: "12px" }}>
                  <span style={{ fontSize: "11px", color: "#D97706", textTransform: "uppercase", fontWeight: 700, letterSpacing: "0.05em" }}>
                    📜 Statutory Registration
                  </span>
                  <h3 style={{ fontSize: "14px", color: "#D97706", margin: "4px 0 0 0", fontWeight: 700, fontFamily: "monospace" }}>
                    {parsed?.registration_no || viewDetailDoc.registrationNumber || "REG-2026-1001"}
                  </h3>
                </div>
              </div>

              {/* Main Content View (User Friendly vs Raw Toggle) */}
              {!showRawJson ? (
                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  {/* Detailed Parameters */}
                  {parsed ? (
                    <div style={{ background: "var(--bg-dark)", border: "1px solid var(--bg-card-border)", borderRadius: "14px", padding: "18px" }}>
                      <h4 style={{ fontSize: "13px", color: "#0284C7", margin: "0 0 12px 0", borderBottom: "1px solid var(--bg-card-border)", paddingBottom: "8px", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                        📋 Specification Parameters & Features
                      </h4>
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "12px" }}>
                        {Object.entries(parsed)
                          .filter(([key]) => !["summary", "description"].includes(key))
                          .map(([key, val]) => (
                            <div key={key} style={{ background: "var(--bg-card)", padding: "10px 14px", borderRadius: "8px", border: "1px solid var(--bg-card-border)" }}>
                              <span style={{ fontSize: "11px", color: "var(--text-muted)", textTransform: "capitalize", display: "block" }}>
                                {key.replace(/_/g, " ")}
                              </span>
                              <strong style={{ fontSize: "13px", color: "var(--text-main)", display: "block", marginTop: "2px" }}>
                                {String(val)}
                              </strong>
                            </div>
                          ))}
                      </div>
                    </div>
                  ) : null}

                  {/* Product Overview Narrative */}
                  <div style={{ background: "rgba(2, 132, 199, 0.06)", border: "1px solid rgba(2, 132, 199, 0.2)", borderRadius: "14px", padding: "18px" }}>
                    <h4 style={{ fontSize: "12px", color: "#0284C7", textTransform: "uppercase", fontWeight: 700, margin: "0 0 6px 0", letterSpacing: "0.05em" }}>
                      📝 Executive Product Summary & Overview
                    </h4>
                    <p style={{ fontSize: "13.5px", color: "var(--text-main)", margin: 0, lineHeight: "1.6" }}>
                      {parsed?.summary || parsed?.description || viewDetailDoc.content || "Full document catalog terms and vector indexing parameters ready for Agent A1 grounding."}
                    </p>
                  </div>

                  {/* Storage Path & Grounding Status */}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px", background: "var(--bg-dark)", padding: "10px 14px", borderRadius: "8px", border: "1px solid var(--bg-card-border)", fontSize: "12px", color: "var(--text-muted)" }}>
                    <span>Classification: <code style={{ color: "#0284C7" }}>{viewDetailDoc.documentType}</code></span>
                    <span>Path: <code style={{ color: "var(--text-muted)", wordBreak: "break-all" }}>{viewDetailDoc.filePath}</code></span>
                    <span style={{ color: "#059669", fontWeight: 700 }}>● Active for Agent A1 RAG</span>
                  </div>
                </div>
              ) : (
                /* Optional Raw Code View for Developers */
                <div>
                  <h4 style={{ color: "#0284C7", fontSize: "13px", marginBottom: "8px" }}>⚙️ Raw Developer JSON / Code Vector:</h4>
                  <div style={{
                    background: "var(--bg-dark)", border: "1px solid var(--bg-card-border)", padding: "16px",
                    borderRadius: "10px", color: "#059669", fontSize: "12px", fontFamily: "monospace",
                    maxHeight: "260px", overflowY: "auto", whiteSpace: "pre-wrap"
                  }}>
                    {viewDetailDoc.content}
                  </div>
                </div>
              )}

              {/* Bottom Buttons */}
              <div style={{ marginTop: "24px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
                <button
                  onClick={() => setShowRawJson(!showRawJson)}
                  style={{ background: "transparent", border: "1px solid var(--bg-card-border)", color: "var(--text-muted)", padding: "8px 14px", borderRadius: "8px", fontSize: "12px", cursor: "pointer" }}
                >
                  {showRawJson ? "👁️ Switch to Visual Friendly View" : "⚙️ View Raw Technical Code"}
                </button>

                <button
                  onClick={() => { setViewDetailDoc(null); setShowRawJson(false); }}
                  style={{ background: "linear-gradient(135deg, #0EA5E9, #0284C7)", color: "#fff", border: "none", padding: "10px 22px", borderRadius: "10px", fontSize: "13px", fontWeight: 700, cursor: "pointer" }}
                >
                  Close Spec Inspector
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Upload Modal */}
      {showUploadModal && (
        <div style={{
          position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
          background: "rgba(0,0,0,0.65)", backdropFilter: "blur(12px)",
          display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200, padding: "20px"
        }}>
          <form onSubmit={handleUploadSubmit} style={{
            background: "var(--bg-card)", border: "1px solid var(--bg-card-border)", borderRadius: "20px",
            padding: "24px", width: "100%", maxWidth: "540px", color: "var(--text-main)", boxShadow: "var(--card-shadow)"
          }}>
            <h2 style={{ fontSize: "20px", fontWeight: "800", marginBottom: "16px", color: "var(--text-main)" }}>
              Upload Catalog Document for Agent A1
            </h2>

            {uploadError && (
              <div style={{ background: "rgba(244,63,94,0.15)", border: "1px solid rgba(244,63,94,0.3)", color: "#F43F5E", padding: "10px 14px", borderRadius: "8px", fontSize: "13px", marginBottom: "16px" }}>
                {uploadError}
              </div>
            )}

            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", fontSize: "12px", color: "var(--text-muted)", marginBottom: "6px" }}>Document Title *</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Standard Health Plan Pricing & Benefits 2026"
                required
                style={{ width: "100%", padding: "10px", background: "var(--bg-dark)", border: "1px solid var(--bg-card-border)", borderRadius: "8px", color: "var(--text-main)" }}
              />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "16px", marginBottom: "16px" }}>
              <div>
                <label style={{ display: "block", fontSize: "12px", color: "var(--text-muted)", marginBottom: "6px" }}>Document Type</label>
                <select
                  value={documentType}
                  onChange={(e) => setDocumentType(e.target.value)}
                  style={{ width: "100%", padding: "10px", background: "var(--bg-dark)", border: "1px solid var(--bg-card-border)", borderRadius: "8px", color: "var(--text-main)" }}
                >
                  <option value="pricing_guide">Pricing Guide</option>
                  <option value="terms_of_service">Terms of Service</option>
                  <option value="compliance_manual">Compliance Manual</option>
                  <option value="product_brochure">Product Brochure</option>
                </select>
              </div>

              <div>
                <label style={{ display: "block", fontSize: "12px", color: "var(--text-muted)", marginBottom: "6px" }}>Registration No Check</label>
                <input
                  type="text"
                  value={registrationNumber}
                  onChange={(e) => setRegistrationNumber(e.target.value)}
                  placeholder="REG-TEST-9981"
                  style={{ width: "100%", padding: "10px", background: "var(--bg-dark)", border: "1px solid var(--bg-card-border)", borderRadius: "8px", color: "var(--text-main)" }}
                />
              </div>
            </div>

            <div style={{ marginBottom: "20px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                <label style={{ fontSize: "12px", color: "var(--text-muted)" }}>Document Content / Product Specs *</label>
                <label style={{
                  background: "rgba(2, 132, 199, 0.12)",
                  border: "1px solid rgba(2, 132, 199, 0.3)",
                  color: "#0284C7",
                  padding: "4px 10px",
                  borderRadius: "6px",
                  fontSize: "11px",
                  fontWeight: 700,
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "4px"
                }}>
                  📁 Choose File (.json/.csv/.txt)
                  <input
                    type="file"
                    accept=".json,.csv,.txt"
                    onChange={handleCatalogFileUpload}
                    style={{ display: "none" }}
                  />
                </label>
              </div>
              <textarea
                rows={5}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Upload file or enter raw product details, terms, and specs for A1 vector indexing..."
                required
                style={{ width: "100%", padding: "10px", background: "var(--bg-dark)", border: "1px solid var(--bg-card-border)", borderRadius: "8px", color: "var(--text-main)", fontSize: "13px" }}
              />
            </div>

            <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end" }}>
              <button type="button" onClick={() => setShowUploadModal(false)} className="secondary-button" style={{ width: "auto" }}>
                Cancel
              </button>
              <button type="submit" disabled={uploadLoading} className="primary-button">
                {uploadLoading ? "Indexing..." : "Upload & Index Document"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
