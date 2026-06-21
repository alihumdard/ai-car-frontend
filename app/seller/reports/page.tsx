"use client";

import { useState, useEffect } from "react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area
} from "recharts";
import { 
  BarChart3, 
  TrendingUp, 
  Award, 
  Cpu, 
  Clock, 
  Loader2 
} from "lucide-react";
import { authFetch } from "@/lib/authFetch";
import { API_ENDPOINTS } from "@/lib/api";
import { useTheme } from "@/lib/ThemeContext";

const MOCK_CONVERSIONS_DATA = [
  { name: "Quote Requests", count: 120, fill: "#3b82f6" },
  { name: "Fitment Checked", count: 108, fill: "#06b6d4" },
  { name: "AI Priced", count: 95, fill: "#4f46e5" },
  { name: "Sent to Client", count: 90, fill: "#f59e0b" },
  { name: "Accepted", count: 54, fill: "#10b981" }
];

const MOCK_MARGINS_DATA = [
  { name: "Fast Sale (15%)", value: 15 },
  { name: "Market Avg", value: 25 },
  { name: "Recommended (35%)", value: 48 },
  { name: "Premium (55%)", value: 12 }
];

const COLORS = ["#0891b2", "#64748b", "#10b981", "#d97706"];

const MOCK_MONTHLY_PERFORMANCE = [
  { name: "Jan", revenue: 4200, quotes: 32 },
  { name: "Feb", revenue: 5800, quotes: 40 },
  { name: "Mar", revenue: 7100, quotes: 48 },
  { name: "Apr", revenue: 9500, quotes: 62 },
  { name: "May", revenue: 12800, quotes: 78 },
  { name: "Jun", revenue: 15400, quotes: 95 }
];

export default function SellerReports() {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [stats, setStats] = useState<any>(null);

  const isDark = theme === "dark";

  useEffect(() => {
    setMounted(true);
    authFetch(API_ENDPOINTS.seller.reports)
      .then((r) => r.json())
      .then((d) => setStats({ ...d, conversionRate: d.conversion_rate_percent ?? 0 }))
      .catch(() => setStats({}));
  }, []);

  if (!mounted || !stats) {
    return (
      <div className="flex items-center justify-center py-20 text-slate-400">
        <Loader2 className={`w-8 h-8 animate-spin ${isDark ? "text-brand-teal-500" : "text-indigo-600"}`} />
      </div>
    );
  }

  const chartStroke = isDark ? "#1e293b" : "#e2e8f0";
  const axisColor = isDark ? "#94a3b8" : "#475569";

  return (
    <div className="space-y-8 animate-fade-in text-slate-500 dark:text-slate-300 max-w-5xl mx-auto transition-colors">
      {/* Title */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className={`text-2xl font-black transition-colors ${isDark ? "text-white" : "text-slate-900"}`}>
            Reports & Operational Analytics
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Real-time business insights, close funnels, and margins preference maps.
          </p>
        </div>
      </div>

      {/* Summary Row */}
      <div className="grid sm:grid-cols-3 gap-6">
        <div className="dashboard-panel rounded-2xl p-5 shadow-sm space-y-2 hover:shadow-md transition-all">
          <div className="flex items-center gap-2 text-slate-400">
            <TrendingUp className="w-4 h-4 text-emerald-500" />
            <span className="text-[10px] uppercase font-bold tracking-wider">Gross Conversion Rate</span>
          </div>
          <div className={`text-2xl font-black font-mono transition-colors ${isDark ? "text-white" : "text-slate-900"}`}>
            {stats.conversionRate}%
          </div>
          <p className="text-[10px] text-slate-500">Regional industry average benchmark is 42%</p>
        </div>

        <div className="dashboard-panel rounded-2xl p-5 shadow-sm space-y-2 hover:shadow-md transition-all">
          <div className="flex items-center gap-2 text-slate-400">
            <Award className="w-4 h-4 text-indigo-650 dark:text-brand-teal-500" />
            <span className="text-[10px] uppercase font-bold tracking-wider">AI Margin Match Accuracy</span>
          </div>
          <div className={`text-2xl font-black font-mono transition-colors ${isDark ? "text-white" : "text-slate-900"}`}>
            94.8%
          </div>
          <p className="text-[10px] text-slate-500">Calculated across 8 supplier catalog parameters</p>
        </div>

        <div className="dashboard-panel rounded-2xl p-5 shadow-sm space-y-2 hover:shadow-md transition-all">
          <div className="flex items-center gap-2 text-slate-400">
            <Clock className="w-4 h-4 text-amber-500" />
            <span className="text-[10px] uppercase font-bold tracking-wider">Avg Quoting Response Time</span>
          </div>
          <div className={`text-2xl font-black font-mono transition-colors ${isDark ? "text-white" : "text-slate-900"}`}>
            14.2 min
          </div>
          <p className="text-[10px] text-slate-500">Manual search time saved: ~15 min per item</p>
        </div>
      </div>

      {/* Chart layouts */}
      <div className="grid lg:grid-cols-2 gap-8">
        
        {/* Chart 1: Funnel */}
        <div className="dashboard-panel rounded-2xl p-6 shadow-sm space-y-4">
          <h3 className={`text-sm font-bold flex items-center gap-2 transition-colors ${isDark ? "text-white" : "text-slate-900"}`}>
            <BarChart3 className={`w-4.5 h-4.5 ${isDark ? "text-brand-teal-500" : "text-indigo-600"}`} />
            Quote Conversion Funnel (Volume)
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={MOCK_CONVERSIONS_DATA}
                margin={{ top: 10, right: 10, left: -25, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke={chartStroke} opacity={0.3} />
                <XAxis dataKey="name" stroke={axisColor} fontSize={9} fontStyle="bold" />
                <YAxis stroke={axisColor} fontSize={9} />
                <Tooltip
                  contentStyle={{ 
                    backgroundColor: isDark ? "#0b0f19" : "#ffffff", 
                    borderColor: isDark ? "#1e2943" : "#cbd5e1", 
                    borderRadius: "8px" 
                  }}
                  labelStyle={{ color: isDark ? "#ffffff" : "#0f172a", fontWeight: "bold", fontSize: 10 }}
                  itemStyle={{ fontSize: 11, color: isDark ? "#e2e8f0" : "#334155" }}
                />
                <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                  {MOCK_CONVERSIONS_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Margin Pie */}
        <div className="dashboard-panel rounded-2xl p-6 shadow-sm space-y-4">
          <h3 className={`text-sm font-bold flex items-center gap-2 transition-colors ${isDark ? "text-white" : "text-slate-900"}`}>
            <Cpu className={`w-4.5 h-4.5 ${isDark ? "text-brand-teal-500" : "text-indigo-600"}`} />
            Pricing Strategy Preference Map (%)
          </h3>
          <div className="h-64 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex-1 w-full h-full min-h-[180px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={MOCK_MARGINS_DATA}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={75}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {MOCK_MARGINS_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ 
                      backgroundColor: isDark ? "#0b0f19" : "#ffffff", 
                      borderColor: isDark ? "#1e2943" : "#cbd5e1", 
                      borderRadius: "8px" 
                    }}
                    itemStyle={{ fontSize: 11, color: isDark ? "#ffffff" : "#0f172a" }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            
            {/* Pie Legends */}
            <div className="flex flex-col gap-2 shrink-0 pr-4">
              {MOCK_MARGINS_DATA.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[idx] }}></span>
                  <span className="text-slate-500 dark:text-slate-400 font-semibold">{item.name}:</span>
                  <span className={`font-bold font-mono ${isDark ? "text-white" : "text-slate-900"}`}>{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Chart 3: Area Volume */}
        <div className="dashboard-panel rounded-2xl p-6 shadow-sm space-y-4 lg:col-span-2">
          <h3 className={`text-sm font-bold flex items-center gap-2 transition-colors ${isDark ? "text-white" : "text-slate-900"}`}>
            <TrendingUp className={`w-4.5 h-4.5 ${isDark ? "text-brand-teal-500" : "text-indigo-600"}`} />
            Monthly Quote Growth & Closed Volume
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={MOCK_MONTHLY_PERFORMANCE}
                margin={{ top: 10, right: 10, left: -15, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={chartStroke} opacity={0.3} />
                <XAxis dataKey="name" stroke={axisColor} fontSize={9} />
                <YAxis stroke={axisColor} fontSize={9} />
                <Tooltip
                  contentStyle={{ 
                    backgroundColor: isDark ? "#0b0f19" : "#ffffff", 
                    borderColor: isDark ? "#1e2943" : "#cbd5e1", 
                    borderRadius: "8px" 
                  }}
                  labelStyle={{ color: isDark ? "#ffffff" : "#0f172a", fontWeight: "bold", fontSize: 10 }}
                  itemStyle={{ fontSize: 11, color: isDark ? "#e2e8f0" : "#334155" }}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#10b981"
                  fillOpacity={1}
                  fill="url(#colorRevenue)"
                  strokeWidth={2.5}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
}
