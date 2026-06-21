"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { authFetch } from "@/lib/authFetch";
import { API_ENDPOINTS } from "@/lib/api";
type Quote = { id: number; quote_number: string; status: string; customer_name: string; created_at: string; vehicle?: { make: string; model: string; year: number | null } | null; part_name?: string; items?: { part_name: string; quantity: number }[] };
import {
  FileText,
  CheckCircle2,
  Calendar,
  TrendingUp,
  Clock,
  ArrowRight,
  Car,
  AlertCircle,
  Cpu,
  UserCheck,
} from "lucide-react";
import { useTheme } from "@/lib/ThemeContext";

export default function SellerDashboard() {
  const { theme } = useTheme();
  const [stats, setStats] = useState<any>(null);
  const [pendingQuotes, setPendingQuotes] = useState<Quote[]>([]);

  const isDark = theme === "dark";

  useEffect(() => {
    const load = async () => {
      try {
        const [dashRes, quotesRes] = await Promise.all([
          authFetch(API_ENDPOINTS.seller.dashboard),
          authFetch(`${API_ENDPOINTS.seller.quotes}?status=pending&per_page=3`),
        ]);
        const dashData = await dashRes.json();
        const quotesData = await quotesRes.json();
        const raw = dashData.stats ?? {};
        setStats({
          pending:        raw.pending_quotes   ?? 0,
          in_review:      raw.in_review_quotes ?? 0,
          priced:         raw.priced_quotes    ?? 0,
          new_today:      raw.new_today        ?? 0,
          revenue:        raw.revenue          ?? 0,
          conversionRate: raw.conversion_rate  ?? 0,
        });
        setPendingQuotes(quotesData.data ?? []);
      } catch {
        setStats({});
      }
    };
    load();
  }, []);

  if (!stats) return null;

  return (
    <div className="space-y-8 animate-fade-in transition-colors">
      {/* Welcome header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className={`text-2xl font-black transition-colors ${isDark ? "text-white" : "text-slate-900"}`}>
            Seller Dashboard
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Welcome back, staff member. Here is your operational pricing summary.
          </p>
        </div>
        <div className={`px-3.5 py-1.5 rounded-xl border flex items-center gap-2 text-xs transition-all ${
          isDark 
            ? "bg-slate-900 border-brand-dark-border" 
            : "bg-white border-slate-200 shadow-sm"
        }`}>
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
          <span className={`font-semibold ${isDark ? "text-slate-400" : "text-slate-600"}`}>Live Quoting Desk Active</span>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Metric 1: Pending */}
        <div className="dashboard-panel rounded-2xl p-5 flex items-center justify-between shadow-sm relative overflow-hidden group transition-all hover:shadow-md">
          <div className="space-y-2">
            <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 block">
              Urgent Pricing
            </span>
            <div className={`text-3xl font-black font-mono transition-colors ${isDark ? "text-white" : "text-slate-900"}`}>
              {stats.pending ?? 0}
            </div>
            <span className="text-[10px] text-brand-teal-600 dark:text-brand-teal-500 font-bold block">
              Quotes Awaiting Price
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-brand-teal-500/10 border border-brand-teal-500/20 flex items-center justify-center text-brand-teal-600 dark:text-brand-teal-500 shadow-sm">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        {/* Metric 2: Revenue */}
        <div className="dashboard-panel rounded-2xl p-5 flex items-center justify-between shadow-sm relative overflow-hidden group transition-all hover:shadow-md">
          <div className="space-y-2">
            <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 block">
              New Today
            </span>
            <div className={`text-3xl font-black font-mono transition-colors ${isDark ? "text-white" : "text-slate-900"}`}>
              {stats.new_today ?? 0} new
            </div>
            <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold block">
              Quotes submitted today
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shadow-sm">
            <Calendar className="w-6 h-6" />
          </div>
        </div>

        {/* Metric 3: Conversion */}
        <div className="dashboard-panel rounded-2xl p-5 flex items-center justify-between shadow-sm relative overflow-hidden group transition-all hover:shadow-md">
          <div className="space-y-2">
            <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 block">
              Conversion Rate
            </span>
            <div className={`text-3xl font-black font-mono transition-colors ${isDark ? "text-white" : "text-slate-900"}`}>
              {stats.conversionRate}%
            </div>
            <span className="text-[10px] text-amber-600 dark:text-amber-500 font-bold block">
              Offer Acceptance Speed
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-600 dark:text-amber-400 shadow-sm">
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>

        {/* Metric 4: Processed */}
        <div className="dashboard-panel rounded-2xl p-5 flex items-center justify-between shadow-sm relative overflow-hidden group transition-all hover:shadow-md">
          <div className="space-y-2">
            <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 block">
              Priced Offers
            </span>
            <div className={`text-3xl font-black font-mono transition-colors ${isDark ? "text-white" : "text-slate-900"}`}>
              {stats.priced}
            </div>
            <span className="text-[10px] text-slate-500 font-bold block">Generated catalogues</span>
          </div>
          <div className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-colors ${
            isDark ? "bg-slate-800 border-slate-700 text-slate-400" : "bg-slate-100 border-slate-200 text-slate-500"
          }`}>
            <FileText className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Main Dashboard section */}
      <div className="grid lg:grid-cols-3 gap-8 items-start">
        {/* Left column: Urgent Action Items */}
        <div className="lg:col-span-2 space-y-6">
          <div className="dashboard-panel rounded-2xl p-6 shadow-sm space-y-5">
            <div className="flex justify-between items-center border-b border-dashboard-border pb-3">
              <h2 className={`text-sm font-bold flex items-center gap-2 transition-colors ${isDark ? "text-white" : "text-slate-900"}`}>
                <AlertCircle className={`w-4.5 h-4.5 ${isDark ? "text-brand-teal-500" : "text-indigo-600"}`} />
                Urgent Action Required (Pending Price)
              </h2>
              <Link
                href="/seller/quotes"
                className="text-[11px] font-bold text-indigo-600 dark:text-brand-teal-500 hover:opacity-85 transition-colors flex items-center gap-1"
              >
                View CRM Index
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {pendingQuotes.length > 0 ? (
              <div className="space-y-4">
                {pendingQuotes.map((q) => (
                  <div
                    key={q.id}
                    className={`p-4 rounded-xl border transition-all flex flex-col sm:flex-row justify-between sm:items-center gap-4 group ${
                      isDark 
                        ? "bg-slate-900/40 border-brand-dark-border hover:border-slate-700" 
                        : "bg-slate-50 border-slate-200 hover:bg-slate-100/60"
                    }`}
                  >
                    <div className="space-y-2 text-xs">
                      <div className="flex items-center gap-2">
                        <strong className={isDark ? "text-white" : "text-slate-900"}>{q.quote_number}</strong>
                        <span className="text-slate-500 font-semibold">• {q.customer_name}</span>
                        <span className={`px-1.5 py-0.2 rounded text-[9px] font-bold border uppercase tracking-wider ${
                          isDark 
                            ? "bg-amber-500/10 text-amber-400 border-amber-500/20" 
                            : "bg-amber-50 text-amber-700 border-amber-200"
                        }`}>
                          {q.status}
                        </span>
                      </div>
                      {q.vehicle && (
                        <div className="flex items-center gap-1.5 text-slate-500 font-semibold">
                          <Car className="w-3.5 h-3.5" />
                          <span>{q.vehicle.year} {q.vehicle.make} {q.vehicle.model}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-1.5 text-slate-500 font-semibold">
                        <FileText className="w-3.5 h-3.5" />
                        <span>Part: {q.items?.[0]?.part_name ?? q.part_name ?? "—"} (Qty: {q.items?.[0]?.quantity ?? 1})</span>
                      </div>
                    </div>

                    <Link
                      href={`/seller/quotes/${q.id}`}
                      className={`px-3.5 py-2 rounded-lg font-bold text-[11px] transition-colors self-start sm:self-center cursor-pointer shadow-sm flex items-center gap-1 ${
                        isDark 
                          ? "bg-brand-teal-500 hover:bg-brand-teal-600 text-brand-dark" 
                          : "bg-indigo-600 hover:bg-indigo-700 text-white"
                      }`}
                    >
                      <span>Apply AI Pricing</span>
                      <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                ))}
              </div>
            ) : (
              <div className={`p-8 rounded-xl border border-dashed text-center text-xs text-slate-500 space-y-2 ${
                isDark ? "bg-slate-900/30 border-brand-dark-border" : "bg-slate-50 border-slate-200"
              }`}>
                <CheckCircle2 className="w-10 h-10 text-emerald-500/30 mx-auto" />
                <p>Outstanding queue clean! All quote requests have been priced.</p>
              </div>
            )}
          </div>
        </div>

        {/* Right column: Activity Audit feed */}
        <div className="space-y-6">
          <div className="dashboard-panel rounded-2xl p-6 shadow-sm space-y-4">
            <h2 className={`text-sm font-bold flex items-center gap-2 border-b border-dashboard-border pb-3 transition-colors ${
              isDark ? "text-white" : "text-slate-900"
            }`}>
              <Cpu className={`w-4.5 h-4.5 ${isDark ? "text-brand-teal-500" : "text-indigo-600"}`} />
              Automotive AI Activity Feed
            </h2>

            <div className="space-y-4 text-[11px] leading-normal font-mono">
              {[
                { time: "Just now", icon: Cpu, log: "AI pricing engine matched Brakes ruleset. Updated margins.", type: "system" },
                { time: "2 min ago", icon: FileText, log: "Sarah Jenkins uploaded a photo file. Running OCR classification scan...", type: "system" },
                { time: "12 min ago", icon: Car, log: "VIN lookup decoded Hilux 'TXL999' from AU catalog database.", type: "lookup" },
                { time: "1 hour ago", icon: UserCheck, log: "Staff member completed QT-2026-002. Published Recommended price $31.42.", type: "staff" },
                { time: "4 hours ago", icon: CheckCircle2, log: "Customer John Carter accepted pricing on QT-2026-003.", type: "customer" }
              ].map((activity, idx) => {
                const Icon = activity.icon;
                return (
                  <div key={idx} className="flex gap-2.5 border-b border-dashboard-border/30 pb-3 last:border-0 last:pb-0">
                    <div className={`w-6.5 h-6.5 rounded border flex items-center justify-center shrink-0 transition-colors ${
                      isDark ? "bg-slate-900 border-brand-dark-border text-slate-400" : "bg-slate-50 border-slate-200 text-slate-500"
                    }`}>
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <div className="space-y-1">
                      <div className={`font-sans font-semibold text-[10px] transition-colors ${isDark ? "text-slate-300" : "text-slate-700"}`}>
                        {activity.log}
                      </div>
                      <div className="text-slate-500 text-[9px]">{activity.time}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
