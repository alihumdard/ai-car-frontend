"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { 
  FileText, 
  Search, 
  ArrowRight, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  AlertCircle,
  Calendar,
  Car
} from "lucide-react";
import { getQuotes, Quote } from "@/lib/mockDatabase";

export default function CustomerQuotes() {
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    setQuotes(getQuotes());
  }, []);

  const getStatusStyle = (status: Quote["status"]) => {
    switch (status) {
      case "pending":
        return "bg-amber-50 text-amber-600 border-amber-200/60";
      case "in_review":
        return "bg-indigo-50 text-indigo-600 border-indigo-200/60";
      case "priced":
      case "sent":
        return "bg-emerald-50 text-emerald-600 border-emerald-200/60";
      case "accepted":
        return "bg-emerald-500/10 text-emerald-500 border-emerald-500/20";
      case "rejected":
        return "bg-rose-50 text-rose-600 border-rose-200/60";
      default:
        return "bg-slate-50 text-slate-600 border-slate-200/60";
    }
  };

  const getStatusLabel = (status: Quote["status"]) => {
    switch (status) {
      case "pending":
        return "Pending Review";
      case "in_review":
        return "In Progress";
      case "priced":
        return "Quote Generated";
      case "sent":
        return "Awaiting Approval";
      case "accepted":
        return "Accepted";
      case "rejected":
        return "Declined";
      default:
        return status;
    }
  };

  const filteredQuotes = quotes.filter((q) => {
    const matchesSearch =
      q.quote_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.customer_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (q.vehicle &&
        `${q.vehicle.make} ${q.vehicle.model}`.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "pending" && (q.status === "pending" || q.status === "in_review")) ||
      (statusFilter === "active" && (q.status === "priced" || q.status === "sent")) ||
      (statusFilter === "completed" && (q.status === "accepted" || q.status === "rejected"));

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="flex-1 bg-slate-50 py-10 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full space-y-8 animate-fade-in">
      <div className="space-y-2 text-center md:text-left">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 flex items-center justify-center md:justify-start gap-2">
          <FileText className="w-8 h-8 text-indigo-600" />
          My Quotes History
        </h1>
        <p className="text-slate-500 text-sm max-w-xl">
          Track the real-time processing status of your submitted part quotes.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white rounded-xl border border-slate-200/80 p-4 shadow-sm">
        <div className="relative w-full sm:max-w-xs">
          <input
            type="text"
            placeholder="Search by quote #, part, vehicle..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 bg-slate-50/50 text-xs font-semibold"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        <div className="flex gap-1.5 self-stretch sm:self-center overflow-x-auto pb-1 sm:pb-0">
          {[
            { id: "all", label: "All Quotes" },
            { id: "pending", label: "Pending" },
            { id: "active", label: "Awaiting Action" },
            { id: "completed", label: "Completed" }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setStatusFilter(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                statusFilter === tab.id
                  ? "bg-slate-900 text-white shadow-sm"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Quote Grid / Cards */}
      {filteredQuotes.length > 0 ? (
        <div className="grid sm:grid-cols-2 gap-6">
          {filteredQuotes.map((q) => (
            <div
              key={q.id}
              className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm flex flex-col justify-between hover:shadow-md transition-all group"
            >
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-sm">{q.quote_number}</h3>
                    <div className="flex items-center gap-1.5 text-slate-400 text-[10px] font-semibold mt-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{new Date(q.created_at).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded text-[10px] font-bold border capitalize tracking-wide ${getStatusStyle(
                      q.status
                    )}`}
                  >
                    {getStatusLabel(q.status)}
                  </span>
                </div>

                <div className="border-t border-slate-100 pt-3 space-y-2.5">
                  {q.vehicle && (
                    <div className="flex items-start gap-2 text-xs">
                      <Car className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                      <div>
                        <div className="font-bold text-slate-800">
                          {q.vehicle.make} {q.vehicle.model}
                        </div>
                        <div className="text-[10px] text-slate-500">
                          {q.vehicle.year} • {q.vehicle.variant || "Base Specs"}
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex items-start gap-2 text-xs">
                    <FileText className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-slate-800">
                        {q.items[0]?.part_name}
                      </div>
                      <div className="text-[10px] text-slate-500">
                        Qty: {q.items[0]?.quantity} • Code: {q.items[0]?.part_number || "Awaiting Review"}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-3 mt-4 flex items-center justify-between">
                <div className="text-[11px] font-bold">
                  {q.status === "sent" && q.items[0]?.final_price ? (
                    <span className="text-emerald-600">
                      Offer: ${q.items[0].final_price * (q.items[0].quantity || 1)}
                    </span>
                  ) : (
                    <span className="text-slate-400">Pricing Awaiting Review</span>
                  )}
                </div>
                <Link
                  href={`/quotes/${q.id}`}
                  className="flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-indigo-700 transition-colors group-hover:gap-1.5"
                >
                  <span>Track Status</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200/80 p-12 text-center shadow-sm space-y-4">
          <Clock className="w-12 h-12 text-slate-300 mx-auto" />
          <div className="space-y-1">
            <h3 className="font-bold text-slate-900 text-sm">No Quotes Found</h3>
            <p className="text-xs text-slate-500 max-w-xs mx-auto">
              We couldn't find any matching quotes. Submit a new quote request to get started.
            </p>
          </div>
          <Link
            href="/request-quote"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 shadow-sm"
          >
            Submit Quote Request
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      )}
    </div>
  );
}
