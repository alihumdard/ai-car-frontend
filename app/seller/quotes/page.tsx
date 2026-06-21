"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { authFetch } from "@/lib/authFetch";
import { API_ENDPOINTS } from "@/lib/api";
type QuoteItem = { id: number; part_name: string; part_number?: string; quantity: number };
type Quote = { id: number; quote_number: string; status: string; customer_name: string; customer_email: string; created_at: string; items: QuoteItem[]; vehicle?: { make: string; model: string; year?: number | null } | null };
import { 
  Search, 
  Car, 
  Calendar, 
  FileText, 
  ArrowRight,
  Inbox,
  User
} from "lucide-react";
import { useTheme } from "@/lib/ThemeContext";

export default function SellerQuotesCRM() {
  const { theme } = useTheme();
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const isDark = theme === "dark";

  useEffect(() => {
    const params = new URLSearchParams();
    if (statusFilter !== "all") params.set("status", statusFilter);
    if (searchQuery) params.set("search", searchQuery);
    authFetch(`${API_ENDPOINTS.seller.quotes}?${params.toString()}`)
      .then((r) => r.json())
      .then((d) => setQuotes(d.data ?? []))
      .catch(() => setQuotes([]));
  }, [statusFilter, searchQuery]);

  const getStatusBadge = (status: Quote["status"]) => {
    switch (status) {
      case "pending":
        return isDark 
          ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
          : "bg-amber-50 text-amber-700 border border-amber-200";
      case "in_review":
        return isDark
          ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
          : "bg-indigo-50 text-indigo-700 border border-indigo-200";
      case "priced":
      case "sent":
        return isDark
          ? "bg-brand-teal-500/10 text-brand-teal-400 border border-brand-teal-500/20"
          : "bg-cyan-50 text-cyan-700 border border-cyan-200";
      case "accepted":
        return isDark
          ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
          : "bg-emerald-50 text-emerald-700 border border-emerald-200";
      case "rejected":
        return isDark
          ? "bg-rose-500/10 text-rose-400 border border-rose-500/20"
          : "bg-rose-50 text-rose-700 border border-rose-200";
      default:
        return "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700";
    }
  };

  const filteredQuotes = quotes.filter((q) => {
    const matchesSearch =
      q.quote_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.customer_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.customer_email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (q.vehicle &&
        `${q.vehicle.make} ${q.vehicle.model}`.toLowerCase().includes(searchQuery.toLowerCase())) ||
      q.items[0]?.part_name.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      statusFilter === "all" ||
      q.status === statusFilter ||
      (statusFilter === "pending" && q.status === "in_review") ||
      (statusFilter === "active" && (q.status === "priced" || q.status === "sent"));

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-8 animate-fade-in transition-colors">
      {/* Title */}
      <div>
        <h1 className={`text-2xl font-black transition-colors ${isDark ? "text-white" : "text-slate-900"}`}>
          Quote CRM Database
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Review, assign, and process pricing catalog requests submitted by users.
        </p>
      </div>

      {/* Filters Card */}
      <div className="dashboard-panel rounded-2xl p-4 shadow-sm flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative w-full sm:max-w-xs">
          <input
            type="text"
            placeholder="Search CRM..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full pl-9 pr-3 py-2.5 rounded-xl border focus:outline-none focus:ring-2 text-xs font-semibold transition-all ${
              isDark 
                ? "border-slate-700 focus:ring-brand-teal-500/20 focus:border-brand-teal-500 bg-slate-900 text-white" 
                : "border-slate-300 focus:ring-indigo-500/25 focus:border-indigo-600 bg-slate-50 text-slate-800"
            }`}
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        <div className="flex gap-1.5 self-stretch sm:self-center overflow-x-auto pb-1 sm:pb-0">
          {[
            { id: "all", label: "All Quotes" },
            { id: "pending", label: "Pending Review" },
            { id: "active", label: "Awaiting Customer" },
            { id: "accepted", label: "Accepted" },
            { id: "rejected", label: "Declined" }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setStatusFilter(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                statusFilter === tab.id
                  ? isDark
                    ? "bg-brand-teal-500 text-brand-dark shadow-md"
                    : "bg-indigo-600 text-white shadow-sm"
                  : isDark
                  ? "bg-slate-900 text-slate-400 hover:text-white border border-brand-dark-border"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200 border border-slate-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Quotes Table/Grid */}
      {filteredQuotes.length > 0 ? (
        <div className="dashboard-panel rounded-2xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className={`border-b font-bold uppercase tracking-wider transition-colors ${
                  isDark ? "border-brand-dark-border bg-slate-900/50 text-slate-400" : "border-slate-200 bg-slate-50 text-slate-500"
                }`}>
                  <th className="py-4 px-6">Quote ID</th>
                  <th className="py-4 px-6">Customer</th>
                  <th className="py-4 px-6">Vehicle</th>
                  <th className="py-4 px-6">Requested Part</th>
                  <th className="py-4 px-6">Date</th>
                  <th className="py-4 px-6">Status</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className={`divide-y font-semibold transition-colors ${
                isDark ? "divide-brand-dark-border/40 text-slate-300" : "divide-slate-200/60 text-slate-700"
              }`}>
                {filteredQuotes.map((q) => (
                  <tr key={q.id} className="hover:bg-slate-400/2 dark:hover:bg-white/2 transition-colors">
                    {/* ID */}
                    <td className={`py-4.5 px-6 font-mono font-bold transition-colors ${isDark ? "text-white" : "text-slate-900"}`}>
                      {q.quote_number}
                    </td>
                    {/* Customer */}
                    <td className="py-4.5 px-6">
                      <div className="flex items-center gap-2">
                        <div className={`w-6.5 h-6.5 rounded-full flex items-center justify-center shrink-0 font-bold text-[10px] border transition-colors ${
                          isDark ? "bg-slate-800 border-slate-700 text-slate-300" : "bg-slate-100 border-slate-200 text-slate-600"
                        }`}>
                          {q.customer_name[0]}
                        </div>
                        <div>
                          <div className={isDark ? "text-slate-200" : "text-slate-800"}>{q.customer_name}</div>
                          <div className="text-[10px] text-slate-500">{q.customer_email}</div>
                        </div>
                      </div>
                    </td>
                    {/* Vehicle */}
                    <td className="py-4.5 px-6">
                      {q.vehicle ? (
                        <div className="flex items-start gap-1.5">
                          <Car className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                          <div>
                            <div className={isDark ? "text-slate-200" : "text-slate-800"}>{q.vehicle.make} {q.vehicle.model}</div>
                            <div className="text-[10px] text-slate-500">{q.vehicle.year}</div>
                          </div>
                        </div>
                      ) : (
                        <span className="text-slate-400 font-sans">No vehicle linked</span>
                      )}
                    </td>
                    {/* Requested Part */}
                    <td className="py-4.5 px-6">
                      <div className="flex items-start gap-1.5">
                        <FileText className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                        <div>
                          <div className={isDark ? "text-slate-200" : "text-slate-800"}>{q.items[0]?.part_name}</div>
                          <div className="text-[10px] text-slate-500">
                            Qty: {q.items[0]?.quantity} • Part #: {q.items[0]?.part_number || "Review Needed"}
                          </div>
                        </div>
                      </div>
                    </td>
                    {/* Date */}
                    <td className="py-4.5 px-6 font-mono text-[10px] text-slate-500">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{new Date(q.created_at).toLocaleDateString()}</span>
                      </div>
                    </td>
                    {/* Status */}
                    <td className="py-4.5 px-6">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold border capitalize tracking-wider ${getStatusBadge(q.status)}`}>
                        {q.status === "sent" ? "sent" : q.status.replace("_", " ")}
                      </span>
                    </td>
                    {/* Actions */}
                    <td className="py-4.5 px-6 text-right">
                      <Link
                        href={`/seller/quotes/${q.id}`}
                        className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                          q.status === "pending" || q.status === "in_review"
                            ? isDark
                              ? "bg-brand-teal-500 hover:bg-brand-teal-600 text-brand-dark shadow-sm"
                              : "bg-indigo-600 hover:bg-indigo-700 text-white"
                            : isDark
                            ? "bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700"
                            : "bg-slate-100 hover:bg-slate-200 text-slate-600 border border-slate-300"
                        }`}
                      >
                        <span>
                          {q.status === "pending" || q.status === "in_review" ? "Price Quote" : "Manage"}
                        </span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="dashboard-panel rounded-2xl p-12 text-center shadow-sm space-y-4">
          <Inbox className="w-12 h-12 text-slate-400 mx-auto" />
          <div className="space-y-1">
            <h3 className={`font-bold text-sm ${isDark ? "text-white" : "text-slate-900"}`}>No Quotes Found</h3>
            <p className="text-xs text-slate-500 max-w-xs mx-auto">
              We couldn't find any quotes matching your query. Check the active status filters.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
