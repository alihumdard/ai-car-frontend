"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { authFetch } from "@/lib/authFetch";
import { API_ENDPOINTS } from "@/lib/api";
import { useTheme } from "@/lib/ThemeContext";
import {
  FileText, Car, Calendar, ArrowLeft, CheckCircle2,
  Clock, AlertTriangle, CreditCard, Check, X, XCircle, Loader2
} from "lucide-react";

type QuoteItem = {
  id: number;
  part_name: string;
  part_number?: string;
  quantity: number;
  final_price?: number;
  seller_price?: number;
  customer_price?: number;
  status?: string;
  image_url?: string;
};

type Quote = {
  id: number;
  quote_number: string;
  status: string;
  customer_name: string;
  customer_email: string;
  vehicle?: {
    make: string; model: string; year: number | null;
    variant?: string; body_type?: string; vin?: string;
  };
  items: QuoteItem[];
  created_at: string;
  seller_notes?: string;
};

export default function QuoteTrackingDetail({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = React.use(params);
  const quoteId = Number(resolvedParams.id);
  const { theme } = useTheme();

  const [quote, setQuote]       = useState<Quote | null>(null);
  const [loading, setLoading]   = useState(true);
  const [updated, setUpdated]   = useState(false);

  const isDark = theme === "dark";

  useEffect(() => {
    setLoading(true);
    authFetch(API_ENDPOINTS.customer.quote(quoteId))
      .then((r) => r.json())
      .then((d) => {
        const q = d.data ?? d;
        if (q?.items) {
          q.items = q.items.map((item: QuoteItem) => ({
            ...item,
            final_price:    item.final_price    != null ? Number(item.final_price)    : undefined,
            seller_price:   item.seller_price   != null ? Number(item.seller_price)   : undefined,
            customer_price: item.customer_price != null ? Number(item.customer_price) : undefined,
          }));
        }
        setQuote(q ?? null);
      })
      .catch(() => setQuote(null))
      .finally(() => setLoading(false));
  }, [quoteId, updated]);

  const handleAccept = async () => {
    await authFetch(API_ENDPOINTS.customer.acceptQuote(quoteId), { method: "POST" });
    setUpdated((v) => !v);
  };

  const handleDecline = async () => {
    await authFetch(API_ENDPOINTS.customer.rejectQuote(quoteId), { method: "POST" });
    setUpdated((v) => !v);
  };

  // ── Shared style tokens ───────────────────────────────────────────────────
  const pageBg   = isDark ? "bg-[#060C1A]"   : "bg-slate-50";
  const cardBg   = isDark ? "bg-[#0D1526] border-[#1E2943]" : "bg-white border-slate-200";
  const headText = isDark ? "text-white"      : "text-slate-900";
  const subText  = isDark ? "text-slate-400"  : "text-slate-500";
  const mutedText= isDark ? "text-slate-500"  : "text-slate-400";
  const divider  = isDark ? "border-[#1E2943]": "border-slate-100";
  const fieldBg  = isDark ? "bg-slate-900/60 border-[#1E2943]" : "bg-slate-50 border-slate-200";

  // ── Loading ───────────────────────────────────────────────────────────────
  if (loading) {
    return (
      <div className={`flex-1 ${pageBg} min-h-screen flex flex-col items-center justify-center gap-4`}>
        <Loader2 className="w-10 h-10 animate-spin text-indigo-500" />
        <p className={`text-xs font-bold uppercase tracking-wider ${subText}`}>Loading Quote…</p>
      </div>
    );
  }

  // ── Not found ─────────────────────────────────────────────────────────────
  if (!quote) {
    return (
      <div className={`flex-1 ${pageBg} min-h-screen py-20 px-4 text-center`}>
        <div className={`max-w-sm mx-auto rounded-2xl border p-10 shadow-sm space-y-4 ${cardBg}`}>
          <AlertTriangle className="w-12 h-12 text-amber-500 mx-auto" />
          <h2 className={`text-xl font-bold ${headText}`}>Quote Not Found</h2>
          <p className={`text-xs ${subText}`}>
            We could not locate a quote request with reference ID <strong>#{quoteId}</strong>.
          </p>
          <Link href="/quotes" className="inline-block px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors">
            Return to History
          </Link>
        </div>
      </div>
    );
  }

  const isPending   = quote.status === "pending" || quote.status === "in_review";
  const isPriced    = quote.status === "priced"  || quote.status === "sent";
  const isCompleted = quote.status === "accepted" || quote.status === "rejected";
  const showPricing = quote.status === "sent" || isCompleted;

  const steps = [
    { label: "Submitted",        sub: "Logged",          done: true,                        error: false },
    { label: "Technical Review", sub: "Fitment checked", done: !isPending,                  error: false },
    { label: "Pricing Analysis", sub: "AI pricing run",  done: isPriced || isCompleted,     error: false },
    { label: "Offer Published",  sub: "Published",       done: quote.status === "sent" || isCompleted, error: false },
    { label: "Completed",        sub: "Finished",        done: isCompleted,                 error: quote.status === "rejected" },
  ];

  const item = quote.items[0];

  return (
    <div className={`flex-1 ${pageBg} min-h-screen py-10 px-4 sm:px-6 lg:px-8 transition-colors`}>
      <div className="max-w-5xl mx-auto space-y-6">

        {/* Back */}
        <Link
          href="/quotes"
          className={`inline-flex items-center gap-1.5 text-xs font-bold transition-colors ${
            isDark ? "text-slate-500 hover:text-slate-300" : "text-slate-400 hover:text-slate-700"
          }`}
        >
          <ArrowLeft className="w-4 h-4" />
          Back to My Quotes
        </Link>

        {/* Header card */}
        <div className={`rounded-2xl border p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 ${cardBg}`}>
          <div className="space-y-1">
            <span className={`text-[10px] uppercase font-bold tracking-widest block ${mutedText}`}>
              Customer Tracking Portal
            </span>
            <h1 className={`text-2xl font-extrabold ${headText}`}>
              Quote Reference: <span className={isDark ? "text-brand-teal-400" : "text-indigo-600"}>{quote.quote_number}</span>
            </h1>
            <div className={`flex items-center gap-1 text-[11px] font-semibold ${subText}`}>
              <Calendar className="w-3.5 h-3.5" />
              <span>Requested on {new Date(quote.created_at).toLocaleString()}</span>
            </div>
          </div>

          <div className="flex flex-col items-end gap-1.5 self-start md:self-center">
            <span className={`text-xs font-medium ${subText}`}>Current Status</span>
            <span className={`px-3 py-1 rounded-full text-xs font-bold border capitalize tracking-wide ${
              quote.status === "pending"
                ? "bg-amber-500/10 text-amber-500 border-amber-500/30"
                : quote.status === "in_review"
                ? "bg-indigo-500/10 text-indigo-500 border-indigo-500/30"
                : quote.status === "sent"
                ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/30 animate-pulse"
                : quote.status === "accepted"
                ? "bg-emerald-500/15 text-emerald-500 border-emerald-500/25"
                : "bg-rose-500/10 text-rose-500 border-rose-500/30"
            }`}>
              {quote.status === "sent" ? "Offer Published" : quote.status.replace("_", " ")}
            </span>
          </div>
        </div>

        {/* Timeline */}
        <div className={`rounded-2xl border p-6 shadow-sm ${cardBg}`}>
          <h3 className={`text-[10px] font-bold uppercase tracking-widest mb-6 ${mutedText}`}>
            Quote Verification &amp; Quoting Pipeline
          </h3>
          <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center gap-6 md:gap-2">
            <div className={`absolute left-[15px] top-[15px] bottom-[15px] md:left-4 md:right-4 md:top-[15px] md:bottom-auto h-[calc(100%-30px)] md:h-0.5 -z-0 ${
              isDark ? "bg-[#1E2943]" : "bg-slate-100"
            }`} />
            {steps.map((step, idx) => (
              <div key={idx} className="flex md:flex-col items-center gap-4 md:gap-2 relative z-10 flex-1 w-full text-left md:text-center">
                <div className={`w-8 h-8 rounded-full border flex items-center justify-center font-bold text-xs shrink-0 transition-all ${
                  step.error
                    ? "bg-rose-500 border-rose-600 text-white shadow-[0_0_10px_rgba(239,68,68,0.4)]"
                    : step.done
                    ? isDark
                      ? "bg-brand-teal-500 border-brand-teal-600 text-[#060C1A] shadow-[0_0_10px_rgba(6,182,212,0.3)]"
                      : "bg-indigo-600 border-indigo-700 text-white shadow-[0_0_10px_rgba(79,70,229,0.3)]"
                    : isDark
                    ? "bg-[#0D1526] border-[#1E2943] text-slate-500"
                    : "bg-white border-slate-200 text-slate-400"
                }`}>
                  {step.error ? <X className="w-4 h-4" /> : step.done ? <Check className="w-4 h-4" /> : idx + 1}
                </div>
                <div>
                  <span className={`text-xs font-bold block ${step.done ? headText : subText}`}>{step.label}</span>
                  <span className={`text-[10px] block mt-0.5 ${mutedText}`}>{step.sub}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Main content */}
        <div className="grid md:grid-cols-3 gap-6 items-start">

          {/* Left: Request specs */}
          <div className={`md:col-span-2 rounded-2xl border p-6 shadow-sm space-y-5 ${cardBg}`}>
            <h3 className={`text-[10px] font-bold uppercase tracking-widest border-b pb-3 ${mutedText} ${divider}`}>
              Request Specifications
            </h3>

            {quote.vehicle && (
              <div className={`flex gap-4 p-4 rounded-xl border text-xs ${fieldBg}`}>
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                  isDark ? "bg-brand-teal-500/10 border border-brand-teal-500/20 text-brand-teal-400" : "bg-indigo-50 border border-indigo-100 text-indigo-600"
                }`}>
                  <Car className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className={`font-bold ${headText}`}>
                    Linked Vehicle: {quote.vehicle.make} {quote.vehicle.model}
                    {quote.vehicle.year ? ` (${quote.vehicle.year})` : ""}
                  </h4>
                  <p className={subText}>
                    Variant: {quote.vehicle.variant || "N/A"} | Body: {quote.vehicle.body_type || "N/A"}
                  </p>
                  {quote.vehicle.vin && (
                    <p className={`text-[10px] font-mono ${isDark ? "text-brand-teal-400" : "text-indigo-600"}`}>
                      VIN: {quote.vehicle.vin}
                    </p>
                  )}
                </div>
              </div>
            )}

            <div className={`flex gap-4 p-4 rounded-xl border text-xs ${fieldBg}`}>
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                isDark ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400" : "bg-emerald-50 border border-emerald-100 text-emerald-600"
              }`}>
                <FileText className="w-5 h-5" />
              </div>
              <div className="space-y-1.5 flex-1">
                <h4 className={`font-bold ${headText}`}>Requested Part: {item?.part_name}</h4>
                <div className={`grid grid-cols-2 gap-2 pt-1 font-medium ${subText}`}>
                  <span>Part Number: {item?.part_number || "Under Review"}</span>
                  <span>Quantity Requested: {item?.quantity || 1}</span>
                </div>
                {item?.status && (
                  <span className={`inline-block text-[9px] px-2 py-0.5 rounded border capitalize font-bold ${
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
              <div className="space-y-2">
                <span className={`text-[10px] uppercase font-bold tracking-widest block ${mutedText}`}>
                  Customer Uploaded Photo
                </span>
                <div className={`w-full sm:max-w-md aspect-video rounded-xl border overflow-hidden bg-black flex items-center justify-center ${
                  isDark ? "border-[#1E2943]" : "border-slate-200"
                }`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image_url} alt="Uploaded parts visual" className="w-full h-full object-contain" />
                </div>
              </div>
            )}
          </div>

          {/* Right: Pricing panel */}
          <div>
            {showPricing ? (
              <div className={`rounded-2xl border-2 p-6 shadow-sm space-y-5 ${
                isDark
                  ? "bg-[#0D1526] border-emerald-500/20"
                  : "bg-white border-emerald-500/20"
              }`}>
                <div className={`flex items-center gap-2.5 border-b pb-4 ${divider}`}>
                  <CreditCard className={`w-5 h-5 ${isDark ? "text-emerald-400" : "text-emerald-600"}`} />
                  <h3 className={`font-extrabold text-sm ${headText}`}>Quote Offer Summary</h3>
                </div>

                <div className="space-y-3 text-xs">
                  {[
                    { label: `Unit Cost (${item?.part_name ?? "Part"})`, value: `$${(item?.final_price ?? 0).toFixed(2)}` },
                    { label: "Quantity",   value: `x ${item?.quantity ?? 1}` },
                    { label: "Taxes (GST 10%)", value: "Included" },
                  ].map(({ label, value }) => (
                    <div key={label} className={`flex justify-between items-center ${subText}`}>
                      <span>{label}</span>
                      <span className={`font-bold ${headText}`}>{value}</span>
                    </div>
                  ))}
                  <div className={`border-t pt-3 flex justify-between items-center font-black ${divider}`}>
                    <span className={`text-sm ${headText}`}>Total Quoted Price</span>
                    <span className={`text-lg font-mono ${isDark ? "text-emerald-400" : "text-emerald-600"}`}>
                      ${((item?.final_price ?? 0) * (item?.quantity ?? 1)).toFixed(2)}
                    </span>
                  </div>
                </div>

                {quote.seller_notes && (
                  <div className={`p-3 rounded-xl border text-[11px] leading-normal ${
                    isDark ? "bg-slate-900/60 border-[#1E2943] text-slate-400" : "bg-slate-50 border-slate-100 text-slate-600"
                  }`}>
                    <strong className={headText}>Specialist Notes:</strong> {quote.seller_notes}
                  </div>
                )}

                {quote.status === "sent" && (
                  <div className="flex flex-col gap-2 pt-1">
                    <button
                      onClick={handleAccept}
                      className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      Accept Pricing Offer
                    </button>
                    <button
                      onClick={handleDecline}
                      className={`w-full py-2.5 rounded-xl border font-bold text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
                        isDark
                          ? "border-[#1E2943] hover:bg-white/5 text-slate-400 hover:text-slate-200"
                          : "border-slate-300 hover:bg-slate-50 text-slate-600"
                      }`}
                    >
                      <XCircle className="w-4 h-4 text-rose-500" />
                      Decline Offer
                    </button>
                  </div>
                )}

                {quote.status === "accepted" && (
                  <div className="bg-emerald-500/10 border border-emerald-500/25 text-emerald-500 text-[11px] font-bold rounded-xl p-4 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    Offer Accepted! A representative will call you for payment.
                  </div>
                )}

                {quote.status === "rejected" && (
                  <div className="bg-rose-500/10 border border-rose-500/25 text-rose-500 text-[11px] font-bold rounded-xl p-4 flex items-center gap-2">
                    <XCircle className="w-4 h-4 shrink-0" />
                    Offer Declined. You can submit another quote anytime.
                  </div>
                )}
              </div>
            ) : (
              <div className={`rounded-2xl border p-6 shadow-sm text-center space-y-4 ${cardBg}`}>
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto ${
                  isDark ? "bg-slate-800 text-slate-600" : "bg-slate-100 text-slate-400"
                }`}>
                  <Clock className="w-6 h-6 animate-pulse" />
                </div>
                <div className="space-y-1">
                  <h4 className={`font-extrabold text-sm ${headText}`}>Pricing in Progress</h4>
                  <p className={`text-[10px] uppercase tracking-widest font-bold ${mutedText}`}>
                    Isolated Backend Engine
                  </p>
                </div>
                <p className={`text-[11px] leading-normal ${subText}`}>
                  Pricing is confidentially calculated server-side and becomes visible here once published by a staff member.
                </p>
                <div className={`p-3 rounded-lg border text-[10px] leading-normal ${
                  isDark
                    ? "bg-brand-teal-500/5 border-brand-teal-500/20 text-brand-teal-400"
                    : "bg-indigo-50 border-indigo-100 text-indigo-700"
                }`}>
                  <strong>Demo:</strong> Switch to the <strong>Seller Workspace</strong>, open this quote, apply a price, and click "Publish".
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
