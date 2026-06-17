/**
 * Global API configurations and endpoints for Laravel backend integration.
 * Concentrating all endpoint routes in one central registry allows you to change
 * backend endpoints without modifying raw paths in your hooks or components.
 */

// Base API URL retrieved from environment variables, defaulting to local Laravel server
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

export const apiUrl = (endpoint: string) => `${API_BASE_URL}${endpoint}`;

export const API_ENDPOINTS = {
  // Authentication & Session (Laravel Sanctum SPA Authentication)
  auth: {
    csrfCookie: "/sanctum/csrf-cookie", // Preflight request to fetch XSRF-TOKEN
    login: "/auth/login",
    register: "/auth/register",
    logout: "/auth/logout",
    me: "/auth/me",
  },

  // Vehicle Information (Australian Database & NEVDIS integration)
  vehicles: {
    lookup: (query: string) => `/vehicles/lookup?q=${encodeURIComponent(query)}`,
    specs: (id: string | number) => `/vehicles/${id}`,
    compatibility: "/vehicles/compatibility", // POST fitment verification check
  },

  // Quote Requests & CRM Catalog Processing
  quotes: {
    list: "/quotes", // GET all quotes (role-filtered)
    create: "/quotes", // POST request quote
    details: (id: string | number) => `/quotes/${id}`, // GET single quote specs
    price: (id: string | number) => `/quotes/${id}/price`, // POST apply AI or manual prices
    accept: (id: string | number) => `/quotes/${id}/accept`, // POST customer accept
    reject: (id: string | number) => `/quotes/${id}/reject`, // POST customer decline
  },

  // Admin Configurations & Dashboard Reporting
  admin: {
    pricingRules: "/admin/pricing-rules", // GET/POST default margin coefficients
    apiIntegrations: "/admin/api-integrations", // GET/POST Redbook, OCR status
    reports: "/admin/reports/analytics", // GET revenue conversion feeds
  },
} as const;

export type ApiEndpoints = typeof API_ENDPOINTS;
