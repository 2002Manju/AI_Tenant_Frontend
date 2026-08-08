"use client";

import { useState, useEffect } from "react";
import { getApiBaseUrl } from "@/config/api";

interface CatalogProps {
  tenants: any[];
}

export function Catalog({ tenants }: CatalogProps) {
  const [selectedTenantId, setSelectedTenantId] = useState<string>("");
  const [documents, setDocuments] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);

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
      const res = await fetch(`${baseUrl}/api/v1/tenants/${tenantId}/catalog`);
      if (!res.ok) {
        setDocuments([]);
        return;
      }
      const data = await res.json();
      if (data && data.success) {
        setDocuments(data.documents || []);
      }
    } catch (err) {
      console.error("Error fetching catalog:", err);
    } finally {
      setLoading(false);
    }
  }

  async function handleUploadSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title || !content || !selectedTenantId) return;

    setUploadLoading(true);
    setUploadError("");

    try {
      const baseUrl = getApiBaseUrl();
      const res = await fetch(`${baseUrl}/api/v1/tenants/${selectedTenantId}/catalog/upload`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          documentType,
          registrationNumber,
          content
        }),
      });

      if (!res.ok) {
        const text = await res.text();
        setUploadError(`Server returned status ${res.status}`);
        return;
      }

      const data = await res.json();
      if (data && data.success) {
        setShowUploadModal(false);
        setTitle("");
        setContent("");
        fetchCatalog(selectedTenantId);
      } else {
        setUploadError(data?.error || "Failed to upload document.");
      }
    } catch (err) {
      setUploadError(`Backend API Server is not reachable at ${getApiBaseUrl()}`);
    } finally {
      setUploadLoading(false);
    }
  }

  const selectedTenant = tenants.find((t) => t.id === selectedTenantId);

  return (
    <div style={{ padding: "0 0 32px 0" }}>
      {/* Top Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
        <div>
          <span style={{ fontSize: "11px", fontWeight: "700", color: "#38BDF8", letterSpacing: "0.12em", textTransform: "uppercase" }}>
            SCREEN 3 · CATALOG & DOCUMENT MANAGER
          </span>
          <h1 style={{ fontSize: "24px", fontWeight: "800", marginTop: "2px" }}>
            Catalog Documents & A1 Ingestion
          </h1>
        </div>

        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          {/* Tenant Selector */}
          <select
            value={selectedTenantId}
            onChange={(e) => setSelectedTenantId(e.target.value)}
            style={{
              padding: "10px 14px", background: "#121620", border: "1px solid rgba(255, 255, 255, 0.12)",
              borderRadius: "8px", color: "white", fontSize: "13px", outline: "none"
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
          >
            + Upload Catalog Document
          </button>
        </div>
      </div>

      {/* Scope Card */}
      <div style={{ background: "rgba(18, 22, 32, 0.8)", border: "1px solid rgba(255, 255, 255, 0.08)", borderRadius: "14px", padding: "20px", marginBottom: "24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <span style={{ fontSize: "11px", color: "#94A3B8", textTransform: "uppercase", letterSpacing: "0.08em" }}>Active Tenant Scope</span>
          <h2 style={{ fontSize: "18px", fontWeight: "700", marginTop: "2px", color: "#38BDF8" }}>
            {selectedTenant?.name || "Select a Tenant"}
          </h2>
          <small style={{ color: "#64748B", fontSize: "12px" }}>
            Registration No: {selectedTenant?.registrationNumber || "None"} · Storage Path: supabase://catalog_documents/{selectedTenant?.slug || "scope"}/
          </small>
        </div>
        <div style={{ textAlign: "right" }}>
          <strong style={{ fontSize: "24px", color: "#34D399", display: "block" }}>{documents.length}</strong>
          <span style={{ fontSize: "12px", color: "#94A3B8" }}>Indexed Documents</span>
        </div>
      </div>

      {/* Document List */}
      <div style={{ background: "rgba(18, 22, 32, 0.8)", border: "1px solid rgba(255, 255, 255, 0.08)", borderRadius: "16px", padding: "24px" }}>
        <h3 style={{ fontSize: "16px", fontWeight: "700", marginBottom: "16px" }}>Indexed Catalog Documents</h3>

        {loading ? (
          <p style={{ fontSize: "13px", color: "#94A3B8" }}>Loading catalog documents...</p>
        ) : documents.length === 0 ? (
          <div style={{ textAlign: "center", padding: "40px 20px", color: "#94A3B8" }}>
            <p style={{ fontSize: "14px" }}>No catalog documents uploaded yet for this tenant.</p>
            <button
              onClick={() => setShowUploadModal(true)}
              className="primary-button"
              style={{ marginTop: "12px" }}
            >
              + Upload First Catalog PDF / Document
            </button>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {documents.map((doc) => (
              <div
                key={doc.id}
                style={{
                  background: "rgba(255, 255, 255, 0.03)", border: "1px solid rgba(255, 255, 255, 0.06)",
                  borderRadius: "10px", padding: "16px", display: "flex", justifyContent: "space-between", alignItems: "center"
                }}
              >
                <div>
                  <strong style={{ fontSize: "15px", display: "block", color: "#F8FAFC" }}>{doc.title}</strong>
                  <div style={{ display: "flex", gap: "12px", marginTop: "4px", fontSize: "12px", color: "#94A3B8" }}>
                    <span>Type: <code style={{ color: "#38BDF8" }}>{doc.documentType}</code></span>
                    <span>Registration: <code>{doc.registrationNumber}</code></span>
                  </div>
                  <small style={{ fontFamily: "monospace", color: "#64748B", fontSize: "11px", marginTop: "4px", display: "block" }}>
                    Path: {doc.filePath}
                  </small>
                </div>

                <div style={{ textAlign: "right" }}>
                  <span style={{ fontSize: "11px", background: "rgba(16, 185, 129, 0.15)", color: "#34D399", padding: "4px 10px", borderRadius: "99px", fontWeight: "700" }}>
                    Ready for A1 Retrieval
                  </span>
                  <small style={{ display: "block", fontSize: "11px", color: "#64748B", marginTop: "6px" }}>
                    Uploaded {new Date(doc.createdAt).toLocaleDateString()}
                  </small>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div style={{
          position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
          background: "rgba(0,0,0,0.85)", backdropFilter: "blur(12px)",
          display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200, padding: "20px"
        }}>
          <form onSubmit={handleUploadSubmit} style={{
            background: "#121620", border: "1px solid rgba(255,255,255,0.12)", borderRadius: "20px",
            padding: "32px", width: "100%", maxWidth: "540px"
          }}>
            <h2 style={{ fontSize: "20px", fontWeight: "800", marginBottom: "16px" }}>
              Upload Catalog Document for Agent A1
            </h2>

            {uploadError && (
              <div style={{ background: "rgba(244,63,94,0.15)", border: "1px solid rgba(244,63,94,0.3)", color: "#F43F5E", padding: "10px 14px", borderRadius: "8px", fontSize: "13px", marginBottom: "16px" }}>
                {uploadError}
              </div>
            )}

            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", fontSize: "12px", color: "#94A3B8", marginBottom: "6px" }}>Document Title *</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Standard Health Plan Pricing & Benefits 2026"
                required
                style={{ width: "100%", padding: "10px", background: "#0A0C10", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", color: "white" }}
              />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
              <div>
                <label style={{ display: "block", fontSize: "12px", color: "#94A3B8", marginBottom: "6px" }}>Document Type</label>
                <select
                  value={documentType}
                  onChange={(e) => setDocumentType(e.target.value)}
                  style={{ width: "100%", padding: "10px", background: "#0A0C10", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", color: "white" }}
                >
                  <option value="pricing_guide">Pricing Guide</option>
                  <option value="terms_of_service">Terms of Service</option>
                  <option value="compliance_manual">Compliance Manual</option>
                  <option value="product_brochure">Product Brochure</option>
                </select>
              </div>

              <div>
                <label style={{ display: "block", fontSize: "12px", color: "#94A3B8", marginBottom: "6px" }}>Registration No Check</label>
                <input
                  type="text"
                  value={registrationNumber}
                  onChange={(e) => setRegistrationNumber(e.target.value)}
                  placeholder="REG-TEST-9981"
                  style={{ width: "100%", padding: "10px", background: "#0A0C10", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", color: "white" }}
                />
              </div>
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", fontSize: "12px", color: "#94A3B8", marginBottom: "6px" }}>Document Content / Product Specs *</label>
              <textarea
                rows={5}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Enter raw product details, terms, and specs for A1 vector indexing..."
                required
                style={{ width: "100%", padding: "10px", background: "#0A0C10", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", color: "white", fontSize: "13px" }}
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
