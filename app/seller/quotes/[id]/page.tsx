"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { 
  getQuoteById, 
  updateQuoteStatus, 
  Quote 
} from "@/lib/mockDatabase";
import { 
  ArrowLeft, 
  Car, 
  FileText, 
  Cpu, 
  DollarSign, 
  TrendingUp, 
  Info,
  CheckCircle2,
  AlertTriangle,
  Mail,
  Phone,
  User,
  ShieldAlert,
  HelpCircle,
  FileSpreadsheet,
  Loader2
} from "lucide-react";
import { useTheme } from "@/lib/ThemeContext";

export default function SellerQuotePricingWorkspace({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = React.use(params);
  const quoteId = Number(resolvedParams.id);
  const router = useRouter();
  const { theme } = useTheme();

  const [quote, setQuote] = useState<Quote | null>(null);
  const [quotedPrice, setQuotedPrice] = useState<string>("");
  const [sellerNotes, setSellerNotes] = useState<string>("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const isDark = theme === "dark";

  useEffect(() => {
    const q = getQuoteById(quoteId);
    if (q) {
      setQuote(q);
      const defaultPrice = q.items[0]?.final_price || q.items[0]?.ai_pricing?.recommended_price || 0;
      setQuotedPrice(defaultPrice > 0 ? String(defaultPrice) : "");
      setSellerNotes(q.seller_notes || "");
    }
  }, [quoteId]);

  if (!quote) {
    return (
      <div className="flex-1 py-20 px-4 text-center space-y-4 max-w-md mx-auto text-slate-500">
        <AlertTriangle className="w-12 h-12 text-amber-500 mx-auto" />
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Quote Not Found</h2>
        <p className="text-xs text-slate-500">
          We could not locate this quote request in the CRM database.
        </p>
        <Link
          href="/seller/quotes"
          className="inline-block px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold"
        >
          Return to CRM
        </Link>
      </div>
    );
  }

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quotedPrice.trim()) return;

    setSubmitting(true);

    setTimeout(() => {
      updateQuoteStatus(quoteId, "sent", {
        final_price: Number(quotedPrice),
        seller_notes: sellerNotes
      });
      setSubmitting(false);
      setSuccess(true);
      setTimeout(() => {
        router.push("/seller/quotes");
      }, 1500);
    }, 1200);
  };

  const item = quote.items[0];
  const aiPricing = item?.ai_pricing;

  return (
    <div className="space-y-8 animate-fade-in text-slate-500 dark:text-slate-300 max-w-6xl mx-auto transition-colors">
      {/* Back button */}
      <div>
        <Link
          href="/seller/quotes"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-slate-300 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Quote CRM
        </Link>
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-indigo-600 dark:text-brand-teal-500 block">
            Pricing Workspace
          </span>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white mt-1">
            Evaluate Quote {quote.quote_number}
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Status: <span className="text-slate-600 dark:text-slate-300 capitalize">{quote.status}</span>
          </p>
        </div>

        {success && (
          <div className="px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 font-bold text-xs flex items-center gap-2 animate-bounce shadow-sm">
            <CheckCircle2 className="w-4.5 h-4.5" />
            <span>Pricing published to customer dashboard!</span>
          </div>
        )}
      </div>

      <div className="grid lg:grid-cols-3 gap-8 items-start">
        {/* Left Columns: Specifications */}
        <div className="lg:col-span-2 space-y-6">
          {/* Customer Specs */}
          <div className="dashboard-panel rounded-2xl p-6 shadow-sm space-y-5">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 dark:border-slate-800 pb-3">
              1. Customer Profile
            </h3>
            <div className="grid sm:grid-cols-3 gap-4 text-xs font-medium">
              <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-brand-dark-border p-3 rounded-xl">
                <User className="w-4 h-4 text-slate-400" />
                <div>
                  <span className="text-slate-400 block text-[9px] uppercase font-bold">Name</span>
                  <span className="text-slate-900 dark:text-white font-bold">{quote.customer_name}</span>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-brand-dark-border p-3 rounded-xl">
                <Mail className="w-4 h-4 text-slate-400" />
                <div>
                  <span className="text-slate-400 block text-[9px] uppercase font-bold">Email</span>
                  <span className="text-slate-900 dark:text-white font-bold truncate block max-w-[120px]">{quote.customer_email}</span>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-brand-dark-border p-3 rounded-xl">
                <Phone className="w-4 h-4 text-slate-400" />
                <div>
                  <span className="text-slate-400 block text-[9px] uppercase font-bold">Phone</span>
                  <span className="text-slate-900 dark:text-white font-bold">{quote.customer_phone || "Not provided"}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Vehicle Specs */}
          {quote.vehicle && (
            <div className="dashboard-panel rounded-2xl p-6 shadow-sm space-y-4">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 dark:border-slate-800 pb-3">
                2. Vehicle Specifications
              </h3>
              <div className="grid sm:grid-cols-2 gap-y-3.5 gap-x-8 text-xs font-semibold bg-slate-50 dark:bg-slate-900/40 p-4 rounded-xl border border-slate-200 dark:border-brand-dark-border">
                {[
                  { label: "Make / Model", value: `${quote.vehicle.make} ${quote.vehicle.model}` },
                  { label: "Year", value: quote.vehicle.year },
                  { label: "Engine", value: quote.vehicle.engine || "N/A" },
                  { label: "Transmission", value: quote.vehicle.transmission || "N/A" },
                  { label: "Body Type", value: quote.vehicle.body_type || "N/A" },
                  { label: "Variant/Trim", value: quote.vehicle.variant || "N/A" },
                ].map((spec, i) => (
                  <div key={i} className="flex items-center justify-between border-b border-slate-200/50 dark:border-brand-dark-border/40 pb-2">
                    <span className="text-slate-400">{spec.label}</span>
                    <span className="text-slate-900 dark:text-white font-extrabold text-right">{spec.value}</span>
                  </div>
                ))}
                <div className="sm:col-span-2 flex items-center justify-between pt-1">
                  <span className="text-slate-400">VIN</span>
                  <span className="text-indigo-600 dark:text-brand-teal-500 font-mono text-[10px] font-bold tracking-wider">{quote.vehicle.vin}</span>
                </div>
              </div>
            </div>
          )}

          {/* Part Request Specs */}
          <div className="dashboard-panel rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 dark:border-slate-800 pb-3">
              3. Part Detail Review
            </h3>
            <div className="flex gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-brand-dark-border text-xs">
              <div className="w-10 h-10 rounded-lg bg-indigo-50 dark:bg-brand-teal-500/10 border border-indigo-100 dark:border-brand-teal-500/20 flex items-center justify-center text-indigo-600 dark:text-brand-teal-500 shrink-0">
                <FileText className="w-5 h-5" />
              </div>
              <div className="space-y-1.5 flex-1">
                <h4 className="font-bold text-slate-900 dark:text-white">
                  Requested Descriptor: {item?.part_name}
                </h4>
                <div className="text-slate-500 dark:text-slate-400 grid grid-cols-2 gap-2 text-[11px] font-bold">
                  <span>Part Number: {item?.part_number || "Review Needed"}</span>
                  <span>Quantity: {item?.quantity || 1}</span>
                </div>

                {item?.status && (
                  <div className="pt-2 flex items-center gap-1.5 font-bold">
                    <span className="text-[10px] text-slate-400">Database Compatibility Result:</span>
                    <span
                      className={`text-[9px] px-1.5 py-0.2 rounded border uppercase tracking-wider font-extrabold ${
                        item.status === "compatible"
                          ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/25"
                          : item.status === "incompatible"
                          ? "bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/25"
                          : "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/25"
                      }`}
                    >
                      {item.status.replace("_", " ")}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Photo file view */}
            {item?.image_url && (
              <div className="space-y-2.5">
                <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 block">
                  Customer Uploaded Photo Attachment
                </span>
                <div className="w-full sm:max-w-lg aspect-video rounded-xl border border-slate-200 dark:border-brand-dark-border overflow-hidden bg-black flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image_url}
                    alt="Customer visual attachment"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right column: AI Pricing Console */}
        <div className="space-y-6">
          <div className="dashboard-panel rounded-2xl p-6 shadow-sm space-y-6 relative overflow-hidden">
            {/* Corner ambient glow */}
            <div className="absolute right-0 top-0 w-24 h-24 bg-indigo-500/5 dark:bg-brand-teal-500/5 blur-2xl pointer-events-none"></div>

            <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-4">
              <Cpu className="w-5 h-5 text-indigo-600 dark:text-brand-teal-500 animate-pulse" />
              <div>
                <h3 className="font-extrabold text-slate-900 dark:text-white text-sm">AI Pricing Engine</h3>
                <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Internal Quoting Console</p>
              </div>
            </div>

            {aiPricing ? (
              <div className="space-y-6">
                {/* Metrics */}
                <div className="grid grid-cols-2 gap-4 text-xs font-semibold">
                  <div className="p-3 bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-brand-dark-border rounded-xl space-y-1">
                    <span className="text-[9px] text-slate-400 uppercase tracking-wider block">Wholesale Cost</span>
                    <span className="text-base font-bold text-slate-900 dark:text-white font-mono">${aiPricing.cost_price.toFixed(2)}</span>
                  </div>
                  <div className="p-3 bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-brand-dark-border rounded-xl space-y-1">
                    <span className="text-[9px] text-slate-400 uppercase tracking-wider block">Confidence Score</span>
                    <span className="text-base font-bold text-indigo-600 dark:text-brand-teal-500 font-mono">{aiPricing.confidence_score}%</span>
                  </div>
                </div>

                {/* Tiers */}
                <div className="space-y-2.5">
                  <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Pricing Recommendations</span>
                  <div className="space-y-2">
                    {[
                      { label: "Fast Sale (Low Margin)", val: aiPricing.fast_sale_price, style: "border-slate-200 dark:border-brand-dark-border" },
                      { label: "Market Average Benchmark", val: aiPricing.market_average_price, style: "border-slate-200 dark:border-brand-dark-border" },
                      { label: "Recommended Price (Target Margin)", val: aiPricing.recommended_price, style: "border-indigo-500/30 dark:border-brand-teal-500/35 bg-indigo-50/40 dark:bg-brand-teal-500/5 ring-1 ring-indigo-500/25 dark:ring-brand-teal-500/20 text-indigo-700 dark:text-brand-teal-400", active: true },
                      { label: "Premium Price (Scarcity Margin)", val: aiPricing.premium_price, style: "border-slate-200 dark:border-brand-dark-border" }
                    ].map((tier, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setQuotedPrice(String(tier.val))}
                        className={`w-full p-3 rounded-xl border text-left flex justify-between items-center transition-all cursor-pointer hover:bg-slate-100 dark:hover:bg-white/2 ${
                          tier.active ? tier.style : "border-slate-200 dark:border-brand-dark-border text-slate-700 dark:text-slate-300"
                        }`}
                      >
                        <div>
                          <span className={`text-[10px] block font-semibold ${tier.active ? "" : "text-slate-400"}`}>
                            {tier.label}
                          </span>
                        </div>
                        <span className={`text-sm font-black font-mono ${tier.active ? "" : "text-slate-800 dark:text-white"}`}>
                          ${tier.val.toFixed(2)}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* AI Justification text */}
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-brand-dark-border text-[10px] text-slate-500 leading-normal flex gap-2">
                  <Info className="w-4 h-4 text-indigo-500 dark:text-brand-teal-500 shrink-0 mt-0.5" />
                  <p>{aiPricing.justification}</p>
                </div>
              </div>
            ) : (
              <div className="text-center py-6 text-xs text-slate-400 space-y-1">
                <HelpCircle className="w-8 h-8 text-slate-300 mx-auto" />
                <p>No pricing recommendations generated.</p>
              </div>
            )}

            {/* Quoted Form Submission */}
            <form onSubmit={handlePublish} className="border-t border-slate-100 dark:border-slate-800 pt-5 space-y-4">
              <div className="space-y-2">
                <label className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">
                  Active Price Quoted to Customer ($)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    required
                    value={quotedPrice}
                    onChange={(e) => setQuotedPrice(e.target.value)}
                    className={`w-full pl-9 pr-3 py-2.5 rounded-xl border focus:outline-none focus:ring-2 text-sm font-extrabold font-mono transition-colors ${
                      isDark 
                        ? "border-slate-700 focus:ring-brand-teal-500/20 focus:border-brand-teal-500 bg-slate-900 text-white" 
                        : "border-slate-300 focus:ring-indigo-500/20 focus:border-indigo-600 bg-slate-50 text-slate-900"
                    }`}
                  />
                  <DollarSign className="w-4.5 h-4.5 text-slate-400 absolute left-3 top-3.5" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">
                  Staff Notes to Customer
                </label>
                <textarea
                  placeholder="Notes shown in tracking portal (e.g. availability details)"
                  value={sellerNotes}
                  onChange={(e) => setSellerNotes(e.target.value)}
                  rows={3.5}
                  className={`w-full px-3 py-2.2 rounded-xl border focus:outline-none focus:ring-2 text-xs font-semibold transition-colors ${
                    isDark
                      ? "border-slate-700 focus:ring-brand-teal-500/20 focus:border-brand-teal-500 bg-slate-900 text-slate-300"
                      : "border-slate-300 focus:ring-indigo-500/20 focus:border-indigo-600 bg-slate-50 text-slate-700"
                  }`}
                />
              </div>

              <button
                type="submit"
                disabled={submitting || success || !quotedPrice.trim()}
                className={`w-full py-3 rounded-xl font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50 ${
                  isDark
                    ? "bg-brand-teal-500 hover:bg-brand-teal-600 text-brand-dark shadow-brand-teal-500/10"
                    : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-600/10"
                }`}
              >
                {submitting ? (
                  <Loader2 className={`w-4 h-4 animate-spin ${isDark ? "text-brand-dark" : "text-white"}`} />
                ) : (
                  <CheckCircle2 className="w-4.5 h-4.5" />
                )}
                <span>Publish Quoted Pricing</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
