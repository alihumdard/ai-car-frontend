"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  FileText, Search, ArrowRight, Clock, CheckCircle2,
  XCircle, AlertCircle, Calendar, Car, Loader2,
} from "lucide-react";
import { authFetch } from "@/lib/authFetch";
import { API_ENDPOINTS } from "@/lib/api";

const CIRCUIT = `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z' fill='%232DE0F4' fill-opacity='0.4'/%3E%3C/g%3E%3C/svg%3E")`;

const STATUS_CONFIG: Record<string, { label: string; color: string; border: string; icon: React.ElementType }> = {
  pending:   { label: "Pending Review",    color: "text-amber-400",   border: "border-amber-500/30",               icon: Clock },
  in_review: { label: "In Progress",       color: "text-[#00A8CC]",   border: "border-[#00E5FF]/25",               icon: AlertCircle },
  priced:    { label: "Quote Generated",   color: "text-emerald-400", border: "border-emerald-500/30",             icon: CheckCircle2 },
  sent:      { label: "Awaiting Approval", color: "text-emerald-400", border: "border-emerald-500/30",             icon: CheckCircle2 },
  accepted:  { label: "Accepted",          color: "text-emerald-400", border: "border-emerald-500/25",             icon: CheckCircle2 },
  rejected:  { label: "Declined",          color: "text-rose-400",    border: "border-rose-500/30",                icon: XCircle },
  expired:   { label: "Expired",           color: "text-[#718096]",   border: "border-[var(--dashboard-border)]", icon: Clock },
};

type QuoteItem = { id: number; part_name: string; part_number?: string; quantity: number; final_price?: number };
type Vehicle   = { id: number; make: string; model: string; year: number | null; variant?: string };
type Quote     = { id: number; quote_number: string; status: string; vehicle?: Vehicle; items: QuoteItem[]; created_at: string };

export default function CustomerQuotes() {
  const [quotes, setQuotes]           = useState<Quote[]>([]);
  const [loading, setLoading]         = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    authFetch(API_ENDPOINTS.customer.quotes)
      .then((r) => r.json())
      .then((data) => setQuotes(data.data ?? []))
      .catch(() => setQuotes([]))
      .finally(() => setLoading(false));
  }, []);

  const filtered = quotes.filter((q) => {
    const matchSearch =
      q.quote_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (q.vehicle && `${q.vehicle.make} ${q.vehicle.model}`.toLowerCase().includes(searchQuery.toLowerCase())) ||
      q.items.some((i) => i.part_name.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchStatus =
      statusFilter === "all" ||
      (statusFilter === "pending"   && ["pending", "in_review"].includes(q.status)) ||
      (statusFilter === "active"    && ["priced", "sent"].includes(q.status)) ||
      (statusFilter === "completed" && ["accepted", "rejected"].includes(q.status));

    return matchSearch && matchStatus;
  });

  return (
    <div className="flex-1 flex flex-col">
      <div className="bg-[#050813] border-b border-[#151D30] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: CIRCUIT }} />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10">
          <div className="flex items-center gap-4">
            <div className="w-[46px] h-[46px] rounded-[12px] bg-[#0A1224] border border-[#00E5FF]/50 flex items-center justify-center text-[#00E5FF] shadow-[0_0_14px_rgba(0,229,255,0.25)]">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-[24px] font-bold text-white tracking-tight">My Quotes History</h1>
              <p className="text-[13px] text-[#8690A6] mt-0.5 font-medium">
                Track the real-time processing status of your submitted part quotes.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="public-shell flex-1">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fade-in">

          <div className="public-panel rounded-[16px] p-4 flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="relative w-full sm:max-w-xs">
              <Search className="w-[18px] h-[18px] text-[#718096] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" strokeWidth={2} />
              <input
                type="text"
                placeholder="Search by quote #, part, vehicle..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="public-field w-full pl-11 pr-4 py-3 rounded-xl text-[13px] font-medium"
              />
            </div>
            <div className="flex gap-1.5 overflow-x-auto pb-1 sm:pb-0 shrink-0">
              {[
                { id: "all",       label: "All Quotes" },
                { id: "pending",   label: "Pending" },
                { id: "active",    label: "Awaiting Action" },
                { id: "completed", label: "Completed" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setStatusFilter(tab.id)}
                  className={`px-3.5 py-2 rounded-xl text-[12px] font-bold transition-all cursor-pointer whitespace-nowrap border ${
                    statusFilter === tab.id
                      ? "bg-[#050813] text-white border-[#1A3673] shadow-[inset_0_0_12px_rgba(31,66,153,0.4)]"
                      : "public-secondary-btn"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="flex justify-center py-16">
              <Loader2 className="w-8 h-8 animate-spin text-[#00A8CC]" />
            </div>
          ) : filtered.length > 0 ? (
            <div className="grid sm:grid-cols-2 gap-5">
              {filtered.map((q) => {
                const cfg = STATUS_CONFIG[q.status] ?? STATUS_CONFIG.pending;
                const StatusIcon = cfg.icon;
                return (
                  <div key={q.id} className={`public-panel rounded-[16px] p-5 flex flex-col justify-between hover:shadow-xl transition-all group border ${cfg.border}`}>
                    <div className="space-y-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-extrabold public-title text-[14px] tracking-tight">{q.quote_number}</h3>
                          <div className="flex items-center gap-1.5 public-copy text-[11px] font-semibold mt-1">
                            <Calendar className="w-3.5 h-3.5" />
                            <span>{new Date(q.created_at).toLocaleDateString()}</span>
                          </div>
                        </div>
                        <span className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold border ${cfg.color} ${cfg.border} bg-transparent`}>
                          <StatusIcon className="w-3.5 h-3.5" />
                          {cfg.label}
                        </span>
                      </div>
                      <div className="border-t border-[var(--dashboard-border)] pt-3 space-y-2.5">
                        {q.vehicle && (
                          <div className="flex items-start gap-2 text-[12px]">
                            <Car className="w-4 h-4 public-copy shrink-0 mt-0.5" />
                            <div>
                              <div className="font-bold public-title">{q.vehicle.make} {q.vehicle.model}</div>
                              <div className="text-[10px] public-copy">{q.vehicle.year}</div>
                            </div>
                          </div>
                        )}
                        <div className="flex items-start gap-2 text-[12px]">
                          <FileText className="w-4 h-4 public-copy shrink-0 mt-0.5" />
                          <div>
                            <div className="font-bold public-title">{q.items[0]?.part_name}</div>
                            <div className="text-[10px] public-copy">
                              Qty: {q.items[0]?.quantity} • Code: {q.items[0]?.part_number || "Awaiting Review"}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="border-t border-[var(--dashboard-border)] pt-3 mt-4 flex items-center justify-between">
                      <div className="text-[12px] font-bold">
                        {q.status === "sent" && q.items[0]?.final_price ? (
                          <span className="text-emerald-400">Offer: ${q.items[0].final_price}</span>
                        ) : (
                          <span className="public-copy">Pricing Awaiting Review</span>
                        )}
                      </div>
                      <Link href={`/quotes/${q.id}`} className="flex items-center gap-1 text-[12px] font-bold text-[#00A8CC] hover:text-[#00E5FF] transition-colors group-hover:gap-1.5">
                        Track Status <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="public-panel rounded-[16px] p-14 text-center space-y-5">
              <div className="w-14 h-14 rounded-full bg-[#0A1224]/40 border border-[#1E2943] flex items-center justify-center mx-auto">
                <Clock className="w-7 h-7 text-[#718096]" />
              </div>
              <div className="space-y-1">
                <h3 className="font-bold public-title text-[15px]">No Quotes Found</h3>
                <p className="text-[12px] public-copy max-w-xs mx-auto">Submit a new quote request to get started.</p>
              </div>
              <Link href="/request-quote" className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-white text-[13px] font-bold relative overflow-hidden group border border-[#1A3673]">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#1F4299_0%,_#050814_100%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#3B76F6_0%,_transparent_60%)] opacity-40 group-hover:opacity-70 transition-opacity" />
                <span className="relative z-10">Submit Quote Request</span>
                <ArrowRight className="w-3.5 h-3.5 relative z-10" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
