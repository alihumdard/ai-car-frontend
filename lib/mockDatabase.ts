export type Vehicle = {
  id: number;
  vin?: string;
  rego_number?: string;
  make: string;
  model: string;
  year: number;
  engine?: string;
  transmission?: string;
  body_type?: string;
  variant?: string;
};

export type QuoteItem = {
  id: number;
  part_name: string;
  part_number?: string;
  oem_number?: string;
  quantity: number;
  image_url?: string;
  status: 'pending' | 'compatible' | 'incompatible' | 'review_required';
  ai_pricing?: {
    cost_price: number;
    fast_sale_price: number;
    market_average_price: number;
    recommended_price: number;
    premium_price: number;
    confidence_score: number;
    justification: string;
  };
  final_price?: number;
};

export type Quote = {
  id: number;
  quote_number: string;
  status: 'pending' | 'in_review' | 'priced' | 'sent' | 'accepted' | 'rejected' | 'expired';
  customer_name: string;
  customer_email: string;
  customer_phone?: string;
  vehicle?: Vehicle;
  items: QuoteItem[];
  created_at: string;
  seller_notes?: string;
};

export type PricingRule = {
  id: string;
  category: string;
  fastSaleMargin: number; // percentage, e.g. 10
  recommendedMargin: number; // percentage, e.g. 30
  premiumMargin: number; // percentage, e.g. 50
  isActive: boolean;
};

// ----------------------------------------------------
// Mock Data Store
// ----------------------------------------------------

export const MOCK_VEHICLES: Vehicle[] = [
  {
    id: 1,
    vin: "MHR1234567890ABCD",
    rego_number: "TXL999",
    make: "Toyota",
    model: "Hilux",
    year: 2021,
    engine: "2.8L Turbo Diesel (1GD-FTV)",
    transmission: "6-Speed Automatic",
    body_type: "Double Cab Utility",
    variant: "SR5 4x4"
  },
  {
    id: 2,
    vin: "MMB3456789012EFGH",
    rego_number: "MZD333",
    make: "Mazda",
    model: "3",
    year: 2020,
    engine: "2.0L SkyActiv-G",
    transmission: "6-Speed Manual",
    body_type: "Hatchback",
    variant: "G20 Pure"
  },
  {
    id: 3,
    vin: "1FMCU9GD3J2456789",
    rego_number: "FDR111",
    make: "Ford",
    model: "Ranger",
    year: 2022,
    engine: "2.0L Bi-Turbo Diesel",
    transmission: "10-Speed Automatic",
    body_type: "Super Cab",
    variant: "Wildtrak 4x4"
  },
  {
    id: 4,
    vin: "WBA3A5C50GJ123456",
    rego_number: "BMW444",
    make: "BMW",
    model: "330i",
    year: 2019,
    engine: "2.0L Turbo Inline-4 (B48)",
    transmission: "8-Speed Automatic",
    body_type: "Sedan",
    variant: "M Sport"
  }
];

export const MOCK_PARTS_COMPATIBILITY = [
  { part_number: "DB1482", oem_number: "04465-0K280", name: "Front Brake Pads", fitment: { 1: "compatible", 2: "incompatible", 3: "incompatible", 4: "incompatible" } },
  { part_number: "DB1845", oem_number: "D1060-4BA0A", name: "Front Brake Pads", fitment: { 1: "incompatible", 2: "compatible", 3: "incompatible", 4: "incompatible" } },
  { part_number: "DB1990", oem_number: "JB3C-2001-AA", name: "Front Brake Pads", fitment: { 1: "incompatible", 2: "incompatible", 3: "compatible", 4: "incompatible" } },
  { part_number: "DB2240", oem_number: "34116854181", name: "Front Brake Pads", fitment: { 1: "incompatible", 2: "incompatible", 3: "incompatible", 4: "compatible" } },
  { part_number: "WA1234", oem_number: "17801-0L040", name: "Air Filter", fitment: { 1: "compatible", 2: "incompatible", 3: "incompatible", 4: "incompatible" } },
  { part_number: "WA5678", oem_number: "PE07-13-3A0A", name: "Air Filter", fitment: { 1: "incompatible", 2: "compatible", 3: "incompatible", 4: "incompatible" } }
];

const DEFAULT_PRICING_RULES: PricingRule[] = [
  { id: "1", category: "Brakes & Fitments", fastSaleMargin: 15, recommendedMargin: 35, premiumMargin: 55, isActive: true },
  { id: "2", category: "Filters & Maintenance", fastSaleMargin: 12, recommendedMargin: 30, premiumMargin: 50, isActive: true },
  { id: "3", category: "Suspension & Steering", fastSaleMargin: 18, recommendedMargin: 40, premiumMargin: 65, isActive: true },
  { id: "4", category: "General Electrical", fastSaleMargin: 10, recommendedMargin: 25, premiumMargin: 45, isActive: true }
];

const MOCK_INITIAL_QUOTES: Quote[] = [
  {
    id: 1001,
    quote_number: "QT-2026-001",
    status: "pending",
    customer_name: "Sarah Jenkins",
    customer_email: "sarah.j@outlook.com",
    customer_phone: "+61 491 570 156",
    vehicle: MOCK_VEHICLES[0], // Toyota Hilux
    items: [
      {
        id: 1,
        part_name: "Front Brake Pads",
        part_number: "DB1482",
        quantity: 1,
        status: "compatible",
        ai_pricing: {
          cost_price: 65.00,
          fast_sale_price: 74.75, // 15% margin
          market_average_price: 95.00,
          recommended_price: 100.00, // 35% margin (rounded)
          premium_price: 144.44, // 55% margin
          confidence_score: 96,
          justification: "OEM spec match with 8 local supplier data signals. Price stability high."
        }
      }
    ],
    created_at: new Date(Date.now() - 4 * 3600000).toISOString() // 4 hours ago
  },
  {
    id: 1002,
    quote_number: "QT-2026-002",
    status: "priced",
    customer_name: "David Miller",
    customer_email: "david.miller@gmail.com",
    customer_phone: "+61 491 570 159",
    vehicle: MOCK_VEHICLES[1], // Mazda 3
    items: [
      {
        id: 2,
        part_name: "Cabin Air Filter",
        part_number: "WA5678",
        quantity: 1,
        status: "compatible",
        ai_pricing: {
          cost_price: 22.00,
          fast_sale_price: 25.00, // 12% margin approx
          market_average_price: 36.00,
          recommended_price: 31.42, // 30% margin
          premium_price: 44.00, // 50% margin
          confidence_score: 92,
          justification: "Low seasonal volatility. Matching Mazda SkyActiv filters across 3 marketplaces."
        },
        final_price: 31.42
      }
    ],
    created_at: new Date(Date.now() - 24 * 3600000).toISOString(), // 1 day ago
    seller_notes: "Priced with recommended tier. Parts are ready in central warehouse."
  },
  {
    id: 1003,
    quote_number: "QT-2026-003",
    status: "sent",
    customer_name: "John Carter",
    customer_email: "j.carter@transport.com",
    customer_phone: "+61 491 570 112",
    vehicle: MOCK_VEHICLES[2], // Ford Ranger
    items: [
      {
        id: 3,
        part_name: "Heavy Duty Front Brake Pads",
        part_number: "DB1990",
        quantity: 2,
        status: "compatible",
        ai_pricing: {
          cost_price: 88.00,
          fast_sale_price: 101.20,
          market_average_price: 135.00,
          recommended_price: 135.38,
          premium_price: 195.55,
          confidence_score: 89,
          justification: "OEM matched. Supplier availability stable. High market demand."
        },
        final_price: 135.38
      }
    ],
    created_at: new Date(Date.now() - 36 * 3600000).toISOString(), // 1.5 days ago
    seller_notes: "Sent to customer. Applied Recommended tier."
  }
];

// Helper to check environment and get localStorage
const getStorageItem = <T>(key: string, defaultValue: T): T => {
  if (typeof window === "undefined") return defaultValue;
  const val = localStorage.getItem(key);
  if (!val) {
    localStorage.setItem(key, JSON.stringify(defaultValue));
    return defaultValue;
  }
  try {
    return JSON.parse(val) as T;
  } catch {
    return defaultValue;
  }
};

const setStorageItem = <T>(key: string, value: T): void => {
  if (typeof window !== "undefined") {
    localStorage.setItem(key, JSON.stringify(value));
  }
};

// ----------------------------------------------------
// Public APIs / Database Managers
// ----------------------------------------------------

export const getVehicles = (): Vehicle[] => {
  return MOCK_VEHICLES;
};

export const vinLookup = (search: string): Vehicle | null => {
  const cleanSearch = search.trim().toUpperCase();
  if (!cleanSearch) return null;
  const match = MOCK_VEHICLES.find(
    v => v.vin?.toUpperCase() === cleanSearch || v.rego_number?.toUpperCase() === cleanSearch
  );
  return match || null;
};

export const checkCompatibility = (vehicleId: number, partQuery: string): { status: 'compatible' | 'incompatible' | 'review_required'; part: any } => {
  const cleanQuery = partQuery.trim().toUpperCase();
  if (!cleanQuery) return { status: 'review_required', part: null };

  // Find exact part by code
  const part = MOCK_PARTS_COMPATIBILITY.find(
    p => p.part_number.toUpperCase() === cleanQuery || p.oem_number.toUpperCase() === cleanQuery || p.name.toUpperCase().includes(cleanQuery)
  );

  if (!part) {
    return {
      status: 'review_required',
      part: {
        part_number: partQuery,
        oem_number: "Unknown",
        name: partQuery.includes("Pad") ? "Brake Pads (Variant Match Needed)" : "Requested Part"
      }
    };
  }

  const fitResult = part.fitment[vehicleId as keyof typeof part.fitment];
  if (!fitResult) {
    return { status: 'review_required', part };
  }

  return { status: fitResult as 'compatible' | 'incompatible' | 'review_required', part };
};

export const getPricingRules = (): PricingRule[] => {
  return getStorageItem<PricingRule[]>("pricing_rules", DEFAULT_PRICING_RULES);
};

export const updatePricingRules = (rules: PricingRule[]): void => {
  setStorageItem("pricing_rules", rules);
};

export const getQuotes = (): Quote[] => {
  return getStorageItem<Quote[]>("quotes", MOCK_INITIAL_QUOTES);
};

export const getQuoteById = (id: number): Quote | null => {
  const quotes = getQuotes();
  return quotes.find(q => q.id === id) || null;
};

// Generate AI Pricing recommendation based on cost and category
export const calculateAiPricing = (partName: string, costPrice: number) => {
  const rules = getPricingRules();
  let selectedRule = rules[3]; // default General Electrical
  
  const nameUpper = partName.toUpperCase();
  if (nameUpper.includes("BRAKE") || nameUpper.includes("PAD") || nameUpper.includes("DISC")) {
    selectedRule = rules[0];
  } else if (nameUpper.includes("FILTER") || nameUpper.includes("OIL") || nameUpper.includes("SPARK")) {
    selectedRule = rules[1];
  } else if (nameUpper.includes("SHOCK") || nameUpper.includes("STRUT") || nameUpper.includes("ARM") || nameUpper.includes("BUSH")) {
    selectedRule = rules[2];
  }

  const fastSaleMargin = selectedRule.fastSaleMargin / 100;
  const recommendedMargin = selectedRule.recommendedMargin / 100;
  const premiumMargin = selectedRule.premiumMargin / 100;

  // Margin formula: Price = Cost / (1 - Margin)
  const fast_sale_price = Math.round((costPrice / (1 - fastSaleMargin)) * 100) / 100;
  const recommended_price = Math.round((costPrice / (1 - recommendedMargin)) * 100) / 100;
  const premium_price = Math.round((costPrice / (1 - premiumMargin)) * 100) / 100;
  const market_average_price = Math.round((recommended_price * (0.9 + Math.random() * 0.2)) * 100) / 100;

  return {
    cost_price: costPrice,
    fast_sale_price,
    market_average_price,
    recommended_price,
    premium_price,
    confidence_score: Math.floor(85 + Math.random() * 14),
    justification: `AI pricing evaluated using ${selectedRule.category} margins. Margin settings: Fast (${selectedRule.fastSaleMargin}%), Rec (${selectedRule.recommendedMargin}%), Premium (${selectedRule.premiumMargin}%). Combined with 14 wholesale index streams.`
  };
};

export const createQuote = (quoteData: {
  customer_name: string;
  customer_email: string;
  customer_phone?: string;
  vehicle_id?: number;
  part_name: string;
  part_number?: string;
  quantity: number;
  image_url?: string;
  notes?: string;
}): Quote => {
  const quotes = getQuotes();
  const nextId = quotes.length > 0 ? Math.max(...quotes.map(q => q.id)) + 1 : 1001;
  const quoteNum = `QT-2026-${String(nextId - 1000).padStart(3, "0")}`;

  const vehicle = MOCK_VEHICLES.find(v => v.id === quoteData.vehicle_id) || undefined;

  let compStatus: 'pending' | 'compatible' | 'incompatible' | 'review_required' = 'pending';
  let matchedPart: any = null;
  if (vehicle && quoteData.part_number) {
    const res = checkCompatibility(vehicle.id, quoteData.part_number);
    compStatus = res.status;
    matchedPart = res.part;
  }

  // Simulate pricing computation automatically (internal only, hidden from client)
  // Base cost price simulator
  let estimatedCost = 45.00; // default base cost
  if (quoteData.part_name.toLowerCase().includes("pad")) estimatedCost = 65.00;
  if (quoteData.part_name.toLowerCase().includes("filter")) estimatedCost = 18.00;
  if (quoteData.part_name.toLowerCase().includes("engine")) estimatedCost = 1200.00;

  const pricing = calculateAiPricing(quoteData.part_name, estimatedCost);

  const newItem: QuoteItem = {
    id: 1,
    part_name: quoteData.part_name,
    part_number: quoteData.part_number || matchedPart?.part_number || "REQ-" + Math.floor(100 + Math.random()*900),
    oem_number: matchedPart?.oem_number || undefined,
    quantity: quoteData.quantity,
    image_url: quoteData.image_url,
    status: compStatus,
    ai_pricing: pricing
  };

  const newQuote: Quote = {
    id: nextId,
    quote_number: quoteNum,
    status: "pending",
    customer_name: quoteData.customer_name,
    customer_email: quoteData.customer_email,
    customer_phone: quoteData.customer_phone,
    vehicle,
    items: [newItem],
    created_at: new Date().toISOString(),
    seller_notes: quoteData.notes
  };

  quotes.unshift(newQuote);
  setStorageItem("quotes", quotes);
  return newQuote;
};

export const updateQuoteStatus = (
  id: number,
  status: Quote["status"],
  updates?: {
    final_price?: number;
    seller_notes?: string;
    itemsStatus?: { itemId: number; status: QuoteItem["status"] }[];
  }
): Quote | null => {
  const quotes = getQuotes();
  const index = quotes.findIndex(q => q.id === id);
  if (index === -1) return null;

  const quote = quotes[index];
  quote.status = status;

  if (updates) {
    if (updates.seller_notes !== undefined) {
      quote.seller_notes = updates.seller_notes;
    }
    if (updates.final_price !== undefined) {
      quote.items[0].final_price = updates.final_price;
    }
    if (updates.itemsStatus) {
      updates.itemsStatus.forEach(it => {
        const item = quote.items.find(i => i.id === it.itemId);
        if (item) item.status = it.status;
      });
    }
  }

  quotes[index] = quote;
  setStorageItem("quotes", quotes);
  return quote;
};

export const getDashboardStats = () => {
  const quotes = getQuotes();
  const total = quotes.length;
  const pending = quotes.filter(q => q.status === "pending" || q.status === "in_review").length;
  const priced = quotes.filter(q => q.status === "priced" || q.status === "sent").length;
  const accepted = quotes.filter(q => q.status === "accepted").length;
  const rejected = quotes.filter(q => q.status === "rejected").length;

  const conversionRate = total > 0 ? Math.round((accepted / total) * 100) : 0;
  
  // Calculate revenue
  const revenue = quotes
    .filter(q => q.status === "accepted")
    .reduce((sum, q) => sum + (q.items[0]?.final_price || 0) * (q.items[0]?.quantity || 1), 0);

  return {
    total,
    pending,
    priced,
    accepted,
    rejected,
    conversionRate,
    revenue: Math.round(revenue * 100) / 100
  };
};
