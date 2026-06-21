"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authFetch } from "@/lib/authFetch";
import { API_ENDPOINTS } from "@/lib/api";

type QuoteItem = {
  id: number;
  part_name: string;
  part_number?: string;
  quantity: number;
  final_price?: number;
  status?: string;
  image_url?: string;
};

type Quote = {
  id: number;
  quote_number: string;
  status: string;
  customer_name: string;
  customer_email: string;
  customer_phone?: string;
  vehicle?: {
    make: string; model: string; year: number | null;
    engine?: string; transmission?: string;
    body_type?: string; variant?: string; vin?: string;
  };
  items: QuoteItem[];
  seller_notes?: string;
};

type AiPricing = {
  fast_sale_price: number;
  market_average_price: number;
  recommended_price: number;
  premium_price: number;
  confidence_score: number;
  calculation_method?: string;
  justification?: string;
};

import {
  ArrowLeft, FileText, Cpu, DollarSign,
  CheckCircle2, AlertTriangle, Mail, Phone, User,
  HelpCircle, Loader2, Sparkles, Zap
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
  const [loadingQuote, setLoadingQuote] = useState(true);
  const [quotedPrice, setQuotedPrice] = useState<string>("");
  const [sellerNotes, setSellerNotes] = useState<string>("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const [aiPricing, setAiPricing] = useState<AiPricing | null>(null);
  const [runningAi, setRunningAi] = useState(false);

  const isDark = theme === "dark";

  useEffect(() => {
    setLoadingQuote(true);
    authFetch(API_ENDPOINTS.seller.quote(quoteId))
      .then((r) => r.json())
      .then((d) => {
        const q = d.quote ?? d.data ?? d;
        setQuote(q);
        setQuotedPrice(q.items?.[0]?.final_price ? String(q.items[0].final_price) : "");
        setSellerNotes(q.seller_notes || "");
      })
      .catch(() => setQuote(null))
      .finally(() => setLoadingQuote(false));
  }, [quoteId]);

  const handleRunAiPricing = async () => {
    if (!quote) return;
    const item = quote.items[0];
    if (!item) return;
    setRunningAi(true);
    try {
      const res = await authFetch(API_ENDPOINTS.seller.priceLookup, {
        method: "POST",
        body: JSON.stringify({
          part_name: item.part_name,
          condition: "new",
        }),
      });
      const data = await res.json();
      if (res.ok && data.pricing) {
        const p = data.pricing;
        setAiPricing({
          fast_sale_price:      Number(p.fast_sale_price),
          market_average_price: Number(p.market_average_price),
          recommended_price:    Number(p.recommended_price),
          premium_price:        Number(p.premium_price),
          confidence_score:     Number(p.confidence_score) * (Number(p.confidence_score) <= 1 ? 100 : 1),
          calculation_method:   p.calculation_method,
          justification:        p.justification ?? `Pricing calculated using ${p.calculation_method ?? "market analysis"} method with ${Math.round(Number(p.confidence_score) * (Number(p.confidence_score) <= 1 ? 100 : 1))}% confidence.`,
        });
      }
    } catch {
      // silently fail — user can retry
    } finally {
      setRunningAi(false);
    }
  };

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quotedPrice.trim()) return;
    setSubmitting(true);
    try {
      const res = await authFetch(API_ENDPOINTS.seller.sendQuote(quoteId), {
        method: "POST",
        body: JSON.stringify({
          final_price: Number(quotedPrice),
          seller_notes: sellerNotes || null,
        }),
      });
      if (res.ok) {
        setSuccess(true);
        setTimeout(() => router.push("/seller/quotes"), 1800);
      } else {
        const d = await res.json();
        alert(d.message || "Failed to send quote.");
      }
    } catch {
      alert("Could not reach the server.");
    } finally {
      setSubmitting(false);
    }
  };

  // ── Loading state ─────────────────────────────────────────────────────────
  if (loadingQuote) {
    return (
      <div className="flex-1 py-24 flex flex-col items-center justify-center gap-4 text-slate-500">
        <Loader2 className="w-10 h-10 animate-spin text-indigo-500 dark:text-brand-teal-500" />
        <p className="text-xs font-bold tracking-wider uppercase">Loading Quote…</p>
      </div>
    );
  }

  if (!quote) {
    return (
      <div className="flex-1 py-20 px-4 text-center space-y-4 max-w-md mx-auto text-slate-500">
        <AlertTriangle className="w-12 h-12 text-amber-500 mx-auto" />
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Quote Not Found</h2>
        <p className="text-xs text-slate-500">We could not locate this quote in the CRM database.</p>
        <Link href="/seller/quotes" className="inline-block px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold">
          Return to CRM
        </Link>
      </div>
    );
  }

  const item = quote.items[0];

  // ── Shared panel class ─────────────────────────────────────────────────────
  const panel = `rounded-2xl p-6 shadow-sm border transition-colors ${
    isDark
      ? "bg-[#0D1526] border-[#1E2943]"
      : "bg-white border-slate-200"
  }`;

  const fieldBg = isDark
    ? "bg-slate-900/60 border-[#1E2943] text-white"
    : "bg-slate-50 border-slate-200 text-slate-900";

  const inputCls = `w-full rounded-xl border focus:outline-none focus:ring-2 text-xs font-semibold transition-colors ${
    isDark
      ? "border-slate-700 focus:ring-brand-teal-500/20 focus:border-brand-teal-500 bg-[#0A1224] text-white placeholder:text-slate-600"
      : "border-slate-300 focus:ring-indigo-500/20 focus:border-indigo-500 bg-slate-50 text-slate-800 placeholder:text-slate-400"
  }`;

  return (
    <div className="space-y-8 animate-fade-in max-w-6xl mx-auto transition-colors">

      {/* Back */}
      <Link
        href="/seller/quotes"
        className={`inline-flex items-center gap-1.5 text-xs font-bold transition-colors ${
          isDark ? "text-slate-500 hover:text-slate-300" : "text-slate-400 hover:text-slate-700"
        }`}
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Quote CRM
      </Link>

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className={`text-[10px] uppercase font-bold tracking-widest block ${
            isDark ? "text-brand-teal-500" : "text-indigo-600"
          }`}>
            Pricing Workspace
          </span>
          <h1 className={`text-2xl font-black mt-1 ${isDark ? "text-white" : "text-slate-900"}`}>
            Evaluate Quote <span className={isDark ? "text-brand-teal-400" : "text-indigo-600"}>{quote.quote_number}</span>
          </h1>
          <p className={`text-xs mt-1 ${isDark ? "text-slate-400" : "text-slate-500"}`}>
            Status:{" "}
            <span className={`font-semibold capitalize ${
              quote.status === "pending" ? "text-amber-500"
              : quote.status === "sent" ? "text-indigo-500 dark:text-brand-teal-400"
              : quote.status === "accepted" ? "text-emerald-500"
              : isDark ? "text-slate-300" : "text-slate-600"
            }`}>
              {quote.status}
            </span>
          </p>
        </div>

        {success && (
          <div className="px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 font-bold text-xs flex items-center gap-2 shadow-sm">
            <CheckCircle2 className="w-4 h-4" />
            Pricing published to customer dashboard!
          </div>
        )}
      </div>

      <div className="grid lg:grid-cols-3 gap-8 items-start">

        {/* ── LEFT: Specifications ──────────────────────────────────────── */}
        <div className="lg:col-span-2 space-y-6">

          {/* 1. Customer Profile */}
          <div className={panel}>
            <h3 className={`text-[10px] font-bold uppercase tracking-widest border-b pb-3 mb-5 ${
              isDark ? "text-slate-500 border-slate-800" : "text-slate-400 border-slate-100"
            }`}>
              1. Customer Profile
            </h3>
            <div className="grid sm:grid-cols-3 gap-4 text-xs">
              {[
                { icon: User,  label: "Name",  value: quote.customer_name },
                { icon: Mail,  label: "Email", value: quote.customer_email },
                { icon: Phone, label: "Phone", value: quote.customer_phone || "Not provided" },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className={`flex items-center gap-3 p-3 rounded-xl border ${fieldBg}`}>
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                    isDark ? "bg-brand-teal-500/10 text-brand-teal-400" : "bg-indigo-50 text-indigo-600"
                  }`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className={`text-[9px] uppercase font-bold block mb-0.5 ${isDark ? "text-slate-500" : "text-slate-400"}`}>{label}</span>
                    <span className={`font-bold truncate block ${isDark ? "text-white" : "text-slate-900"}`}>{value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 2. Vehicle Specs */}
          {quote.vehicle && (
            <div className={panel}>
              <h3 className={`text-[10px] font-bold uppercase tracking-widest border-b pb-3 mb-5 ${
                isDark ? "text-slate-500 border-slate-800" : "text-slate-400 border-slate-100"
              }`}>
                2. Vehicle Specifications
              </h3>
              <div className={`grid sm:grid-cols-2 gap-y-3 gap-x-8 text-xs font-semibold p-4 rounded-xl border ${fieldBg}`}>
                {[
                  { label: "Make / Model", value: `${quote.vehicle.make} ${quote.vehicle.model}` },
                  { label: "Year",         value: quote.vehicle.year ?? "N/A" },
                  { label: "Engine",       value: quote.vehicle.engine || "N/A" },
                  { label: "Transmission", value: quote.vehicle.transmission || "N/A" },
                  { label: "Body Type",    value: quote.vehicle.body_type || "N/A" },
                  { label: "Variant/Trim", value: quote.vehicle.variant || "N/A" },
                ].map((spec) => (
                  <div key={spec.label} className={`flex items-center justify-between border-b pb-2 ${
                    isDark ? "border-slate-800/60" : "border-slate-200/60"
                  }`}>
                    <span className={isDark ? "text-slate-500" : "text-slate-400"}>{spec.label}</span>
                    <span className={`font-extrabold ${isDark ? "text-white" : "text-slate-900"}`}>{spec.value}</span>
                  </div>
                ))}
                <div className="sm:col-span-2 flex items-center justify-between pt-1">
                  <span className={isDark ? "text-slate-500" : "text-slate-400"}>VIN</span>
                  <span className={`font-mono text-[10px] font-bold tracking-wider ${
                    isDark ? "text-brand-teal-400" : "text-indigo-600"
                  }`}>{quote.vehicle.vin || "N/A"}</span>
                </div>
              </div>
            </div>
          )}

          {/* 3. Part Detail */}
          <div className={panel}>
            <h3 className={`text-[10px] font-bold uppercase tracking-widest border-b pb-3 mb-5 ${
              isDark ? "text-slate-500 border-slate-800" : "text-slate-400 border-slate-100"
            }`}>
              3. Part Detail Review
            </h3>
            <div className={`flex gap-4 p-4 rounded-xl border text-xs ${fieldBg}`}>
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                isDark ? "bg-brand-teal-500/10 border border-brand-teal-500/20 text-brand-teal-400" : "bg-indigo-50 border border-indigo-100 text-indigo-600"
              }`}>
                <FileText className="w-5 h-5" />
              </div>
              <div className="space-y-2 flex-1">
                <h4 className={`font-bold ${isDark ? "text-white" : "text-slate-900"}`}>
                  {item?.part_name ?? "—"}
                </h4>
                <div className={`grid grid-cols-2 gap-2 text-[11px] font-bold ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                  <span>Part #: {item?.part_number || "Review Needed"}</span>
                  <span>Qty: {item?.quantity || 1}</span>
                </div>
                {item?.status && (
                  <span className={`inline-block text-[9px] px-2 py-0.5 rounded border uppercase tracking-wider font-extrabold ${
                    item.status === "compatible"
                      ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/25"
                      : item.status === "incompatible"
                      ? "bg-rose-500/10 text-rose-500 border-rose-500/25"
                      : "bg-amber-500/10 text-amber-500 border-amber-500/25"
                  }`}>
                    {item.status.replace("_", " ")}
                  </span>
                )}
              </div>
            </div>
            {item?.image_url && (
              <div className="mt-4 space-y-2">
                <span className={`text-[10px] uppercase font-bold tracking-widest block ${isDark ? "text-slate-500" : "text-slate-400"}`}>
                  Customer Photo Attachment
                </span>
                <div className={`w-full sm:max-w-lg aspect-video rounded-xl border overflow-hidden flex items-center justify-center bg-black ${
                  isDark ? "border-slate-800" : "border-slate-200"
                }`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image_url} alt="Customer attachment" className="w-full h-full object-contain" />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ── RIGHT: AI Console + Publish Form ─────────────────────────── */}
        <div className="space-y-4">
          <div className={`${panel} space-y-5 relative overflow-hidden`}>

            {/* Ambient glow */}
            <div className={`absolute right-0 top-0 w-28 h-28 blur-3xl pointer-events-none rounded-full ${
              isDark ? "bg-brand-teal-500/8" : "bg-indigo-400/8"
            }`} />

            {/* Console header */}
            <div className={`flex items-center justify-between border-b pb-4 ${isDark ? "border-slate-800" : "border-slate-100"}`}>
              <div className="flex items-center gap-2">
                <Cpu className={`w-5 h-5 animate-pulse ${isDark ? "text-brand-teal-500" : "text-indigo-600"}`} />
                <div>
                  <h3 className={`font-extrabold text-sm ${isDark ? "text-white" : "text-slate-900"}`}>AI Pricing Engine</h3>
                  <p className={`text-[9px] uppercase tracking-wider font-bold ${isDark ? "text-slate-500" : "text-slate-400"}`}>Internal Quoting Console</p>
                </div>
              </div>
              {/* Run / Re-run button */}
              <button
                type="button"
                onClick={handleRunAiPricing}
                disabled={runningAi}
                className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[10px] font-bold border transition-all cursor-pointer disabled:opacity-50 ${
                  isDark
                    ? "bg-brand-teal-500/10 border-brand-teal-500/30 text-brand-teal-400 hover:bg-brand-teal-500/20"
                    : "bg-indigo-50 border-indigo-200 text-indigo-600 hover:bg-indigo-100"
                }`}
              >
                {runningAi
                  ? <Loader2 className="w-3 h-3 animate-spin" />
                  : <Zap className="w-3 h-3" />
                }
                {aiPricing ? "Re-run" : "Run AI"}
              </button>
            </div>

            {/* AI Results */}
            {!aiPricing && !runningAi && (
              <div className="text-center py-8 space-y-3">
                <div className={`w-12 h-12 rounded-2xl mx-auto flex items-center justify-center ${
                  isDark ? "bg-slate-800 text-slate-600" : "bg-slate-100 text-slate-400"
                }`}>
                  <HelpCircle className="w-6 h-6" />
                </div>
                <div>
                  <p className={`text-xs font-bold ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                    No pricing recommendations yet.
                  </p>
                  <p className={`text-[10px] mt-1 ${isDark ? "text-slate-600" : "text-slate-400"}`}>
                    Click <span className="font-bold">Run AI</span> to generate price tiers for this part.
                  </p>
                </div>
              </div>
            )}

            {runningAi && (
              <div className="py-8 flex flex-col items-center gap-3">
                <Sparkles className={`w-7 h-7 animate-pulse ${isDark ? "text-brand-teal-500" : "text-indigo-500"}`} />
                <p className={`text-xs font-bold ${isDark ? "text-slate-400" : "text-slate-500"}`}>Generating pricing tiers…</p>
              </div>
            )}

            {aiPricing && !runningAi && (
              <div className="space-y-4">
                {/* Confidence badge */}
                <div className={`flex items-center justify-between p-3 rounded-xl border text-xs ${fieldBg}`}>
                  <span className={isDark ? "text-slate-400" : "text-slate-500"}>Confidence Score</span>
                  <span className={`font-black font-mono text-base ${isDark ? "text-brand-teal-400" : "text-indigo-600"}`}>
                    {Math.round(aiPricing.confidence_score)}%
                  </span>
                </div>

                {/* Tier buttons */}
                <div className="space-y-2">
                  <span className={`text-[9px] font-bold uppercase tracking-wider block ${isDark ? "text-slate-500" : "text-slate-400"}`}>
                    Click a tier to set the quoted price
                  </span>
                  {[
                    { label: "Fast Sale",            sub: "Low margin · quick close",        val: aiPricing.fast_sale_price,      highlight: false },
                    { label: "Market Average",        sub: "Benchmark baseline",               val: aiPricing.market_average_price, highlight: false },
                    { label: "Recommended Price",     sub: "Target margin · best balance",     val: aiPricing.recommended_price,    highlight: true  },
                    { label: "Premium Price",         sub: "Scarcity margin · high ticket",    val: aiPricing.premium_price,        highlight: false },
                  ].map((tier) => {
                    const active = quotedPrice === String(tier.val);
                    return (
                      <button
                        key={tier.label}
                        type="button"
                        onClick={() => setQuotedPrice(String(tier.val))}
                        className={`w-full p-3 rounded-xl border text-left flex justify-between items-center transition-all cursor-pointer group ${
                          active
                            ? isDark
                              ? "border-brand-teal-500/50 bg-brand-teal-500/10 ring-1 ring-brand-teal-500/30"
                              : "border-indigo-500/40 bg-indigo-50 ring-1 ring-indigo-500/25"
                            : tier.highlight
                            ? isDark
                              ? "border-brand-teal-500/25 bg-brand-teal-500/5 hover:bg-brand-teal-500/10"
                              : "border-indigo-300/50 bg-indigo-50/50 hover:bg-indigo-50"
                            : isDark
                              ? "border-slate-800 hover:border-slate-700 hover:bg-white/2"
                              : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                        }`}
                      >
                        <div>
                          <span className={`text-[11px] font-bold block ${
                            active
                              ? isDark ? "text-brand-teal-400" : "text-indigo-600"
                              : tier.highlight
                              ? isDark ? "text-brand-teal-400" : "text-indigo-600"
                              : isDark ? "text-slate-300" : "text-slate-700"
                          }`}>{tier.label}</span>
                          <span className={`text-[9px] ${isDark ? "text-slate-600" : "text-slate-400"}`}>{tier.sub}</span>
                        </div>
                        <span className={`text-sm font-black font-mono ${
                          active
                            ? isDark ? "text-brand-teal-300" : "text-indigo-700"
                            : isDark ? "text-white" : "text-slate-900"
                        }`}>
                          ${tier.val.toFixed(2)}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Justification */}
                {aiPricing.justification && (
                  <div className={`p-3 rounded-xl border text-[10px] leading-relaxed flex gap-2 ${
                    isDark ? "bg-slate-900/60 border-slate-800 text-slate-400" : "bg-slate-50 border-slate-200 text-slate-500"
                  }`}>
                    <Cpu className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${isDark ? "text-brand-teal-500" : "text-indigo-500"}`} />
                    <p>{aiPricing.justification}</p>
                  </div>
                )}
              </div>
            )}

            {/* ── Publish form ── */}
            <form onSubmit={handlePublish} className={`border-t pt-5 space-y-4 ${isDark ? "border-slate-800" : "border-slate-100"}`}>
              <div className="space-y-2">
                <label className={`text-[9px] font-bold uppercase tracking-wider block ${isDark ? "text-slate-500" : "text-slate-400"}`}>
                  Active Price Quoted to Customer ($)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    required
                    placeholder="0.00"
                    value={quotedPrice}
                    onChange={(e) => setQuotedPrice(e.target.value)}
                    className={`${inputCls} pl-9 pr-3 py-2.5 text-sm font-extrabold font-mono`}
                  />
                  <DollarSign className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                </div>
              </div>

              <div className="space-y-2">
                <label className={`text-[9px] font-bold uppercase tracking-wider block ${isDark ? "text-slate-500" : "text-slate-400"}`}>
                  Staff Notes to Customer
                </label>
                <textarea
                  rows={3}
                  placeholder="Notes shown in tracking portal (e.g. availability details, lead time)"
                  value={sellerNotes}
                  onChange={(e) => setSellerNotes(e.target.value)}
                  className={`${inputCls} px-3 py-2.5`}
                />
              </div>

              <button
                type="submit"
                disabled={submitting || success || !quotedPrice.trim()}
                className={`w-full py-3 rounded-xl font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 ${
                  success
                    ? "bg-emerald-500 text-white"
                    : isDark
                    ? "bg-brand-teal-500 hover:bg-brand-teal-600 text-[#050813]"
                    : "bg-indigo-600 hover:bg-indigo-700 text-white"
                }`}
              >
                {submitting
                  ? <Loader2 className="w-4 h-4 animate-spin" />
                  : success
                  ? <CheckCircle2 className="w-4 h-4" />
                  : <CheckCircle2 className="w-4 h-4" />
                }
                {success ? "Published!" : "Publish Quoted Pricing"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
