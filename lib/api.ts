export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

export const apiUrl = (endpoint: string) => `${API_BASE_URL}${endpoint}`;

export const API_ENDPOINTS = {
  auth: {
    login: "/auth/login",
    register: "/auth/register",
    logout: "/auth/logout",
    me: "/auth/me",
  },

  customer: {
    vinLookup: "/customer/vin-lookup",
    compatibilityCheck: "/customer/compatibility-check",
    quotes: "/customer/quotes",
    quote: (id: string | number) => `/customer/quotes/${id}`,
    acceptQuote: (id: string | number) => `/customer/quotes/${id}/accept`,
    rejectQuote: (id: string | number) => `/customer/quotes/${id}/reject`,
    partImages: "/customer/part-images",
    interchange: "/customer/interchange",
  },

  seller: {
    dashboard: "/seller/dashboard",
    reports: "/seller/reports",
    priceLookup: "/seller/price-lookup",
    quotes: "/seller/quotes",
    quote: (id: string | number) => `/seller/quotes/${id}`,
    sendQuote: (id: string | number) => `/seller/quotes/${id}/send`,
    pricingRules: "/seller/pricing-rules",
    pricingRule: (id: string | number) => `/seller/pricing-rules/${id}`,
  },

  admin: {
    staff: "/admin/staff",
    staffMember: (id: string | number) => `/admin/staff/${id}`,
    pricingRules: "/admin/pricing-rules",
    pricingRule: (id: string | number) => `/admin/pricing-rules/${id}`,
  },
} as const;
