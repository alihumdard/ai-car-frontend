"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  getQuoteById, 
  updateQuoteStatus, 
  Quote 
} from "@/lib/mockDatabase";
import { 
  FileText, 
  Car, 
  Calendar, 
  ArrowLeft, 
  CheckCircle2, 
  Clock, 
  AlertTriangle,
  CreditCard,
  Check,
  X,
  XCircle
} from "lucide-react";

export default function QuoteTrackingDetail({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = React.use(params);
  const quoteId = Number(resolvedParams.id);

  const [quote, setQuote] = useState<Quote | null>(null);
  const [updated, setUpdated] = useState(false);

  useEffect(() => {
    setQuote(getQuoteById(quoteId));
  }, [quoteId, updated]);

  if (!quote) {
    return (
      <div className="flex-1 bg-slate-50 py-20 px-4 text-center space-y-4 max-w-md mx-auto">
        <AlertTriangle className="w-12 h-12 text-amber-500 mx-auto" />
        <h2 className="text-xl font-bold text-slate-900">Quote Not Found</h2>
        <p className="text-xs text-slate-500">
          We could not locate a quote request with reference ID <strong>#{quoteId}</strong>.
        </p>
        <Link
          href="/quotes"
          className="inline-block px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800"
        >
          Return to History
        </Link>
      </div>
    );
  }

  const handleAccept = () => {
    updateQuoteStatus(quoteId, "accepted");
    setUpdated(!updated);
  };

  const handleDecline = () => {
    updateQuoteStatus(quoteId, "rejected");
    setUpdated(!updated);
  };

  const isPending = quote.status === "pending" || quote.status === "in_review";
  const isPriced = quote.status === "priced" || quote.status === "sent";
  const isCompleted = quote.status === "accepted" || quote.status === "rejected";

  // Timeline Step Statuses
  const steps = [
    { label: "Submitted", active: true, done: true },
    { label: "Technical Review", active: true, done: !isPending },
    { label: "Pricing Analysis", active: isPriced || isCompleted, done: isPriced || isCompleted },
    { label: "Offer Published", active: quote.status === "sent" || isCompleted, done: quote.status === "sent" || isCompleted },
    { label: "Completed", active: isCompleted, done: isCompleted, error: quote.status === "rejected" }
  ];

  return (
    <div className="flex-1 bg-slate-50 py-10 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full space-y-8 animate-fade-in">
      {/* Back button */}
      <div>
        <Link
          href="/quotes"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-700 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to My Quotes
        </Link>
      </div>

      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 block">
            Customer Tracking Portal
          </span>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Quote Reference: {quote.quote_number}
          </h1>
          <div className="flex items-center gap-1 text-[11px] font-semibold text-slate-500">
            <Calendar className="w-3.5 h-3.5" />
            <span>Requested on {new Date(quote.created_at).toLocaleString()}</span>
          </div>
        </div>

        <div className="flex flex-col items-end gap-1.5 self-start md:self-center">
          <span className="text-xs text-slate-400 font-medium">Current Status</span>
          <span
            className={`px-3 py-1 rounded-full text-xs font-bold border capitalize tracking-wide ${
              quote.status === "pending"
                ? "bg-amber-50 text-amber-600 border-amber-200"
                : quote.status === "in_review"
                ? "bg-indigo-50 text-indigo-600 border-indigo-200"
                : quote.status === "sent" || quote.status === "priced"
                ? "bg-emerald-50 text-emerald-600 border-emerald-200 animate-pulse"
                : quote.status === "accepted"
                ? "bg-emerald-500/15 text-emerald-600 border-emerald-500/25"
                : "bg-rose-50 text-rose-600 border-rose-200"
            }`}
          >
            {quote.status === "sent" ? "Offer Published" : quote.status.replace("_", " ")}
          </span>
        </div>
      </div>

      {/* Timeline Steps Layout */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-6">
          Quote Verification & Quoting Pipeline
        </h3>
        <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center gap-6 md:gap-2">
          {/* Horizontal line connector */}
          <div className="absolute left-[15px] top-[15px] bottom-[15px] md:left-4 md:right-4 md:top-[15px] md:bottom-auto h-[calc(100%-30px)] md:h-0.5 bg-slate-100 -z-0"></div>
          {steps.map((step, idx) => (
            <div key={idx} className="flex md:flex-col items-center gap-4 md:gap-2 relative z-10 flex-1 w-full text-left md:text-center">
              <div
                className={`w-8 h-8 rounded-full border flex items-center justify-center font-bold text-xs shrink-0 transition-all ${
                  step.error
                    ? "bg-rose-500 border-rose-600 text-white shadow-[0_0_10px_rgba(239,68,68,0.4)]"
                    : step.done
                    ? "bg-indigo-600 border-indigo-700 text-white shadow-[0_0_10px_rgba(79,70,229,0.3)]"
                    : step.active
                    ? "bg-indigo-50 border-indigo-400 text-indigo-600 font-bold"
                    : "bg-white border-slate-200 text-slate-400"
                }`}
              >
                {step.error ? <X className="w-4 h-4" /> : step.done ? <Check className="w-4 h-4" /> : idx + 1}
              </div>
              <div>
                <span
                  className={`text-xs font-bold block ${
                    step.active ? "text-slate-800" : "text-slate-400"
                  }`}
                >
                  {step.label}
                </span>
                <span className="text-[10px] text-slate-400 block mt-0.5">
                  {idx === 0 ? "Logged" : idx === 1 ? "Fitment checked" : idx === 2 ? "AI pricing run" : idx === 3 ? "Published" : "Finished"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8 items-start">
        {/* Left column: Request Details */}
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-5">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 pb-3">
              Request Specifications
            </h3>

            {/* Vehicle Card */}
            {quote.vehicle && (
              <div className="flex gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                <div className="w-10 h-10 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shrink-0">
                  <Car className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">
                    Linked Vehicle: {quote.vehicle.make} {quote.vehicle.model} ({quote.vehicle.year})
                  </h4>
                  <p className="text-slate-500 mt-0.5">Variant: {quote.vehicle.variant} | Body: {quote.vehicle.body_type}</p>
                  <p className="text-[10px] text-slate-400 font-mono mt-1">VIN: {quote.vehicle.vin}</p>
                </div>
              </div>
            )}

            {/* Parts request info */}
            <div className="flex gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
                <FileText className="w-5 h-5" />
              </div>
              <div className="space-y-1 flex-1">
                <h4 className="font-bold text-slate-900">
                  Requested Part: {quote.items[0]?.part_name}
                </h4>
                <div className="text-slate-500 grid grid-cols-2 gap-2 pt-1 font-medium">
                  <span>Part Number: {quote.items[0]?.part_number || "Under Review"}</span>
                  <span>Quantity Requested: {quote.items[0]?.quantity || 1}</span>
                </div>
                {quote.items[0]?.status && (
                  <div className="pt-2 flex items-center gap-1.5 font-bold">
                    <span className="text-[10px] text-slate-400">Database Fitment:</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded border capitalize ${
                        quote.items[0].status === "compatible"
                          ? "bg-emerald-50 text-emerald-600 border-emerald-200"
                          : quote.items[0].status === "incompatible"
                          ? "bg-rose-50 text-rose-600 border-rose-200"
                          : "bg-amber-50 text-amber-600 border-amber-200"
                      }`}
                    >
                      {quote.items[0].status.replace("_", " ")}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Uploaded photo */}
            {quote.items[0]?.image_url && (
              <div className="space-y-2">
                <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 block">
                  Customer Uploaded Photo
                </span>
                <div className="w-full sm:max-w-md aspect-video rounded-xl border border-slate-200 overflow-hidden bg-black flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={quote.items[0].image_url}
                    alt="Uploaded parts visual file"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right column: Pricing Details / Action Area */}
        <div className="space-y-6">
          {/* If the quote is published (sent status) or accepted/rejected */}
          {quote.status === "sent" || isCompleted ? (
            <div className="bg-white rounded-2xl border-2 border-emerald-500/20 p-6 shadow-sm space-y-6">
              <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
                <CreditCard className="w-5 h-5 text-emerald-600" />
                <h3 className="font-extrabold text-slate-900 text-sm">Quote Offer Summary</h3>
              </div>

              <div className="space-y-3.5 text-xs">
                <div className="flex justify-between items-center text-slate-500">
                  <span>Unit Cost ({quote.items[0]?.part_name})</span>
                  <span className="font-bold text-slate-950">${quote.items[0]?.final_price?.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center text-slate-500">
                  <span>Quantity</span>
                  <span className="font-bold text-slate-950">x {quote.items[0]?.quantity}</span>
                </div>
                <div className="flex justify-between items-center text-slate-500 border-b border-slate-100 pb-3">
                  <span>Taxes (GST 10%)</span>
                  <span className="font-bold text-slate-950">Included</span>
                </div>
                <div className="flex justify-between items-center text-sm font-black text-slate-900 pt-1">
                  <span>Total Quoted Price</span>
                  <span className="text-lg text-emerald-600 font-mono">
                    ${((quote.items[0]?.final_price || 0) * (quote.items[0]?.quantity || 1)).toFixed(2)}
                  </span>
                </div>
              </div>

              {quote.seller_notes && (
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-[11px] text-slate-600 leading-normal">
                  <strong className="text-slate-800">Specialist Notes:</strong> {quote.seller_notes}
                </div>
              )}

              {/* Action Buttons if awaiting client review */}
              {quote.status === "sent" && (
                <div className="flex flex-col gap-2 pt-2">
                  <button
                    onClick={handleAccept}
                    className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Accept Pricing Offer</span>
                  </button>
                  <button
                    onClick={handleDecline}
                    className="w-full py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-600 font-bold text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <XCircle className="w-4 h-4 text-rose-500" />
                    <span>Decline Offer</span>
                  </button>
                </div>
              )}

              {/* Status completed feedback */}
              {quote.status === "accepted" && (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-950 text-[11px] font-bold rounded-xl p-4 flex items-center gap-2">
                  <CheckCircle2 className="w-4.5 h-4.5 text-emerald-600 shrink-0" />
                  <span>Offer Accepted! A representative will call you for payment.</span>
                </div>
              )}

              {quote.status === "rejected" && (
                <div className="bg-rose-50 border border-rose-200 text-rose-950 text-[11px] font-bold rounded-xl p-4 flex items-center gap-2">
                  <XCircle className="w-4.5 h-4.5 text-rose-600 shrink-0" />
                  <span>Offer Declined. You can submit another quote anytime.</span>
                </div>
              )}
            </div>
          ) : (
            /* Pricing Hidden/Isolated View */
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mx-auto">
                <Clock className="w-6 h-6 animate-pulse" />
              </div>
              <div className="space-y-1">
                <h4 className="font-extrabold text-slate-900 text-sm">Pricing in Progress</h4>
                <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">
                  Isolated Backend Engine
                </p>
              </div>
              <p className="text-[11px] text-slate-500 leading-normal">
                To prevent pricing guessing and maintain confidentiality, margin rates and pricing engines are fully isolated on the server. Pricing becomes visible here as soon as published by a staff member.
              </p>
              <div className="p-3 rounded-lg bg-indigo-50 border border-indigo-100/50 text-[10px] text-indigo-700 leading-normal">
                <strong>Demo Hint:</strong> Switch to the <strong>Seller Workspace</strong> at the top right, go to the Quote CRM, find this quote, apply a price, and click "Send".
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
