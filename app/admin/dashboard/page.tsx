"use client";

import { useState, useEffect } from "react";
import { authFetch } from "@/lib/authFetch";
import { API_ENDPOINTS } from "@/lib/api";
import { useTheme } from "@/lib/ThemeContext";
import Link from "next/link";
import {
  Users, ShieldCheck, FileText, TrendingUp,
  DollarSign, Clock, ArrowRight, Cpu, Settings,
} from "lucide-react";

type Stats = {
  total_quotes: number;
  pending_quotes: number;
  accepted_quotes: number;
  total_revenue: number;
  conversion_rate: number;
  total_staff?: number;
};

export default function AdminDashboard() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  const card = isDark
    ? "bg-gray-800 border border-gray-700"
    : "bg-white border border-gray-200";
  const text = isDark ? "text-gray-100" : "text-gray-900";
  const sub = isDark ? "text-gray-400" : "text-gray-500";
  const page = isDark ? "bg-gray-900 min-h-screen" : "bg-gray-50 min-h-screen";

  useEffect(() => {
    authFetch(API_ENDPOINTS.SELLER_DASHBOARD)
      .then((r) => r.json())
      .then((d) => setStats(d.data ?? d))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const statCards = [
    {
      label: "Total Quotes",
      value: stats?.total_quotes ?? "—",
      icon: <FileText className="w-6 h-6" />,
      color: "text-blue-400",
      bg: isDark ? "bg-blue-900/30" : "bg-blue-50",
    },
    {
      label: "Pending Review",
      value: stats?.pending_quotes ?? "—",
      icon: <Clock className="w-6 h-6" />,
      color: "text-yellow-400",
      bg: isDark ? "bg-yellow-900/30" : "bg-yellow-50",
    },
    {
      label: "Accepted Quotes",
      value: stats?.accepted_quotes ?? "—",
      icon: <TrendingUp className="w-6 h-6" />,
      color: "text-green-400",
      bg: isDark ? "bg-green-900/30" : "bg-green-50",
    },
    {
      label: "Total Revenue",
      value: stats ? `$${Number(stats.total_revenue).toLocaleString()}` : "—",
      icon: <DollarSign className="w-6 h-6" />,
      color: "text-purple-400",
      bg: isDark ? "bg-purple-900/30" : "bg-purple-50",
    },
    {
      label: "Conversion Rate",
      value: stats ? `${stats.conversion_rate}%` : "—",
      icon: <TrendingUp className="w-6 h-6" />,
      color: "text-cyan-400",
      bg: isDark ? "bg-cyan-900/30" : "bg-cyan-50",
    },
  ];

  const quickLinks = [
    { label: "Manage Staff", href: "/admin/staff", icon: <Users className="w-5 h-5" />, desc: "Add, edit, deactivate team members" },
    { label: "Pricing Rules", href: "/admin/pricing-rules", icon: <Settings className="w-5 h-5" />, desc: "Configure margin & discount rules" },
    { label: "Seller Quotes", href: "/seller/quotes", icon: <FileText className="w-5 h-5" />, desc: "Review and manage all quotes" },
    { label: "Reports", href: "/seller/reports", icon: <TrendingUp className="w-5 h-5" />, desc: "Revenue and performance reports" },
  ];

  return (
    <div className={page}>
      <div className="max-w-6xl mx-auto px-6 py-10">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className={`p-3 rounded-xl ${isDark ? "bg-purple-900/40" : "bg-purple-100"}`}>
            <ShieldCheck className="w-7 h-7 text-purple-400" />
          </div>
          <div>
            <h1 className={`text-2xl font-bold ${text}`}>Admin Dashboard</h1>
            <p className={`text-sm ${sub}`}>System overview & management</p>
          </div>
        </div>

        {/* Stat Cards */}
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className={`${card} rounded-xl p-5 animate-pulse h-24`} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
            {statCards.map((s) => (
              <div key={s.label} className={`${card} rounded-xl p-5`}>
                <div className={`inline-flex p-2 rounded-lg mb-3 ${s.bg}`}>
                  <span className={s.color}>{s.icon}</span>
                </div>
                <div className={`text-2xl font-bold ${text}`}>{s.value}</div>
                <div className={`text-xs mt-1 ${sub}`}>{s.label}</div>
              </div>
            ))}
          </div>
        )}

        {/* Quick Links */}
        <h2 className={`text-lg font-semibold mb-4 ${text}`}>Quick Access</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {quickLinks.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className={`${card} rounded-xl p-5 flex items-center gap-4 hover:border-purple-500 transition-colors group`}
            >
              <div className={`p-3 rounded-lg ${isDark ? "bg-purple-900/40" : "bg-purple-50"} group-hover:bg-purple-500/20 transition-colors`}>
                <span className="text-purple-400">{l.icon}</span>
              </div>
              <div className="flex-1">
                <div className={`font-semibold ${text}`}>{l.label}</div>
                <div className={`text-sm ${sub}`}>{l.desc}</div>
              </div>
              <ArrowRight className={`w-4 h-4 ${sub} group-hover:text-purple-400 transition-colors`} />
            </Link>
          ))}
        </div>

        {/* System Info */}
        <div className={`mt-8 ${card} rounded-xl p-6`}>
          <div className="flex items-center gap-2 mb-4">
            <Cpu className="w-5 h-5 text-cyan-400" />
            <h2 className={`font-semibold ${text}`}>System Info</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "API", value: "Laravel 13", color: "text-orange-400" },
              { label: "Frontend", value: "Next.js 15", color: "text-blue-400" },
              { label: "Database", value: "PostgreSQL", color: "text-green-400" },
              { label: "Auth", value: "Sanctum Bearer", color: "text-purple-400" },
            ].map((i) => (
              <div key={i.label} className={`${isDark ? "bg-gray-700/50" : "bg-gray-100"} rounded-lg p-3`}>
                <div className={`text-xs ${sub} mb-1`}>{i.label}</div>
                <div className={`font-semibold text-sm ${i.color}`}>{i.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
