export const getApiBaseUrl = (): string => {
  if (process.env.NEXT_PUBLIC_API_URL) {
    return process.env.NEXT_PUBLIC_API_URL;
  }
  if (typeof window !== "undefined" && window.location.hostname.includes("onrender.com")) {
    return "https://ai-tenant-backend.onrender.com";
  }
  return "http://localhost:4000";
};

export const API_BASE_URL = getApiBaseUrl();
