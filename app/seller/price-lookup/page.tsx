"use client";

import { useState } from "react";
import { calculateAiPricing } from "@/lib/mockDatabase";
import { 
  DollarSign, 
  Search, 
  Cpu, 
  Loader2, 
  Info,
  CheckCircle2,
  Sliders,
  Sparkles,
  RefreshCw
} from "lucide-react";
import { useTheme } from "@/lib/ThemeContext";

export default function ManualPriceLookup() {
  const { theme } = useTheme();
  const [partName, setPartName] = useState("");
  const [costPrice, setCostPrice] = useState("");
  const [vinNumber, setVinNumber] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const isDark = theme === "dark";

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!partName || !costPrice) return;

    setLoading(true);
    setResult(null);

    // Simulate database lookup delay
    setTimeout(() => {
      const res = calculateAiPricing(partName, Number(costPrice));
      setResult(res);
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="space-y-8 animate-fade-in text-slate-500 dark:text-slate-300 max-w-5xl mx-auto transition-colors">
      {/* Title */}
      <div>
        <h1 className={`text-2xl font-black transition-colors ${isDark ? "text-white" : "text-slate-900"}`}>
          Manual Pricing Lookup
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Perform a silent, real-time market query and run margin strategies to generate pricing cards.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 items-start">
        {/* Left column: Parameters Input */}
        <form onSubmit={handleLookup} className="dashboard-panel rounded-2xl p-6 shadow-sm space-y-6">
          <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-4">
            <Sliders className="w-5 h-5 text-indigo-600 dark:text-brand-teal-500" />
            <h3 className={`font-extrabold text-sm ${isDark ? "text-white" : "text-slate-900"}`}>Query Parameters</h3>
          </div>

          <div className="space-y-4 text-xs font-semibold">
            {/* Part Name */}
            <div className="space-y-2">
              <label className="text-slate-400 block">Part Name or Descriptor *</label>
              <input
                type="text"
                placeholder="e.g. Front Brake Pads, Fuel Filter"
                required
                value={partName}
                onChange={(e) => setPartName(e.target.value)}
                className={`w-full px-3 py-2.5 rounded-xl border focus:outline-none focus:ring-2 text-xs font-semibold transition-colors ${
                  isDark
                    ? "border-slate-700 focus:ring-brand-teal-500/20 focus:border-brand-teal-500 bg-slate-900 text-white font-semibold"
                    : "border-slate-300 focus:ring-indigo-500/25 focus:border-indigo-600 bg-slate-50 text-slate-800"
                }`}
              />
            </div>

            {/* Base Supplier Cost */}
            <div className="space-y-2">
              <label className="text-slate-400 block">Supplier Cost Price ($) *</label>
              <div className="relative">
                <input
                  type="number"
                  step="0.01"
                  min="0.01"
                  placeholder="0.00"
                  required
                  value={costPrice}
                  onChange={(e) => setCostPrice(e.target.value)}
                  className={`w-full pl-9 pr-3 py-2.5 rounded-xl border focus:outline-none focus:ring-2 text-xs font-bold font-mono transition-colors ${
                    isDark
                      ? "border-slate-700 focus:ring-brand-teal-500/20 focus:border-brand-teal-500 bg-slate-900 text-white"
                      : "border-slate-300 focus:ring-indigo-500/25 focus:border-indigo-600 bg-slate-50 text-slate-900"
                  }`}
                />
                <DollarSign className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
              </div>
            </div>

            {/* Vin code */}
            <div className="space-y-2">
              <label className="text-slate-400 block">Vehicle VIN (Optional)</label>
              <input
                type="text"
                placeholder="Limit analysis to specific variant"
                value={vinNumber}
                onChange={(e) => setVinNumber(e.target.value)}
                className={`w-full px-3 py-2.5 rounded-xl border focus:outline-none focus:ring-2 text-xs font-bold font-mono transition-colors uppercase placeholder:normal-case placeholder:font-sans ${
                  isDark
                    ? "border-slate-700 focus:ring-brand-teal-500/20 focus:border-brand-teal-500 bg-slate-900 text-white"
                    : "border-slate-300 focus:ring-indigo-500/25 focus:border-indigo-600 bg-slate-50 text-slate-800"
                }`}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || !partName || !costPrice}
            className={`w-full py-3 rounded-xl font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50 ${
              isDark
                ? "bg-brand-teal-500 hover:bg-brand-teal-600 text-brand-dark shadow-brand-teal-500/10"
                : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-600/10"
            }`}
          >
            {loading ? (
              <Loader2 className={`w-4 h-4 animate-spin ${isDark ? "text-brand-dark" : "text-white"}`} />
            ) : (
              <Cpu className="w-4.5 h-4.5" />
            )}
            <span>Calculate Pricing</span>
          </button>
        </form>

        {/* Right column: Pricing result cards */}
        <div className="md:col-span-2 space-y-6">
          {loading && (
            <div className="dashboard-panel rounded-2xl p-12 text-center shadow-sm space-y-4 flex flex-col items-center justify-center min-h-[300px] transition-colors">
              <Loader2 className={`w-8 h-8 animate-spin ${isDark ? "text-brand-teal-500" : "text-indigo-600"}`} />
              <div className="space-y-1">
                <h4 className={`font-bold text-sm ${isDark ? "text-white" : "text-slate-800"}`}>Querying Supplier APIs...</h4>
                <p className="text-[10px] text-slate-400">Matching market pricing and filtering noise</p>
              </div>
            </div>
          )}

          {!loading && !result && (
            <div className="dashboard-panel rounded-2xl p-12 text-center shadow-sm space-y-4 flex flex-col items-center justify-center min-h-[300px] border-dashed border-2 border-slate-350 dark:border-slate-800 transition-colors">
              <Sparkles className="w-10 h-10 text-slate-300 dark:text-slate-700" />
              <div className="space-y-1">
                <h4 className="font-bold text-slate-400 text-sm">Awaiting Parameters Input</h4>
                <p className="text-[10px] text-slate-500 max-w-xs mx-auto leading-normal">
                  Enter the part descriptor and cost price on the left side panel to run margin recommendations.
                </p>
              </div>
            </div>
          )}

          {!loading && result && (
            <div className="space-y-6 animate-fade-in">
              {/* Heading */}
              <div className={`flex justify-between items-center border p-4 rounded-xl transition-colors ${
                isDark ? "bg-slate-900 border-brand-dark-border" : "bg-slate-50 border-slate-200"
              }`}>
                <div>
                  <h4 className="text-xs uppercase font-bold text-slate-450 tracking-wider">Analysis complete</h4>
                  <div className={`text-sm font-bold mt-0.5 ${isDark ? "text-white" : "text-slate-800"}`}>
                    Calculated Strategy Preset: {partName}
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[9px] uppercase font-bold tracking-widest text-slate-400 block">Confidence Score</span>
                  <span className={`text-sm font-black font-mono ${isDark ? "text-brand-teal-500" : "text-indigo-600"}`}>
                    {result.confidence_score}%
                  </span>
                </div>
              </div>

              {/* Pricing Cards Grid */}
              <div className="grid sm:grid-cols-2 gap-4">
                {/* Fast Sale */}
                <div className="dashboard-panel rounded-2xl p-5 shadow-sm relative overflow-hidden group hover:shadow-md transition-all">
                  <span className="text-[9px] uppercase font-bold tracking-widest text-slate-400 block">
                    Fast Sale Price
                  </span>
                  <div className={`text-2xl font-black font-mono mt-1.5 transition-colors ${isDark ? "text-white" : "text-slate-900"}`}>
                    ${result.fast_sale_price.toFixed(2)}
                  </div>
                  <p className="text-[10px] text-slate-400 mt-2 leading-relaxed">
                    Designed to match quick-sell margin targets. Preferred for bulk transactions.
                  </p>
                </div>

                {/* Market Avg */}
                <div className="dashboard-panel rounded-2xl p-5 shadow-sm relative overflow-hidden group hover:shadow-md transition-all">
                  <span className="text-[9px] uppercase font-bold tracking-widest text-slate-400 block">
                    Market Average
                  </span>
                  <div className={`text-2xl font-black font-mono mt-1.5 transition-colors ${isDark ? "text-white" : "text-slate-900"}`}>
                    ${result.market_average_price.toFixed(2)}
                  </div>
                  <p className="text-[10px] text-slate-400 mt-2 leading-relaxed">
                    Calculated average baseline across regional suppliers and competitor feeds.
                  </p>
                </div>

                {/* Recommended */}
                <div className={`dashboard-panel rounded-2xl p-5 shadow-sm relative overflow-hidden group hover:shadow-md transition-all border-solid ring-1 ${
                  isDark
                    ? "border-brand-teal-500/35 bg-brand-teal-500/5 ring-brand-teal-500/20"
                    : "border-indigo-500/30 bg-indigo-50/40 ring-indigo-500/25"
                }`}>
                  <div className={`absolute top-3 right-3 flex h-4 items-center justify-center rounded text-[8px] font-black uppercase px-1.5 tracking-wider shadow ${
                    isDark ? "bg-brand-teal-500 text-brand-dark" : "bg-indigo-600 text-white"
                  }`}>
                    Target
                  </div>
                  <span className={`text-[9px] uppercase font-bold tracking-widest block ${
                    isDark ? "text-brand-teal-400" : "text-indigo-600"
                  }`}>
                    Recommended Sell Price
                  </span>
                  <div className={`text-2xl font-black font-mono mt-1.5 transition-colors ${isDark ? "text-white" : "text-slate-900"}`}>
                    ${result.recommended_price.toFixed(2)}
                  </div>
                  <p className={`text-[10px] mt-2 leading-relaxed ${
                    isDark ? "text-brand-teal-400/80" : "text-indigo-600/80"
                  }`}>
                    Optimized target margin. Maximizes revenue return without sacrificing close rate.
                  </p>
                </div>

                {/* Premium */}
                <div className="dashboard-panel rounded-2xl p-5 shadow-sm relative overflow-hidden group hover:shadow-md transition-all">
                  <span className="text-[9px] uppercase font-bold tracking-widest text-slate-400 block">
                    Premium Price
                  </span>
                  <div className={`text-2xl font-black font-mono mt-1.5 transition-colors ${isDark ? "text-white" : "text-slate-900"}`}>
                    ${result.premium_price.toFixed(2)}
                  </div>
                  <p className="text-[10px] text-slate-400 mt-2 leading-relaxed">
                    High-end scarcity margin pricing. Best suited for immediate stock or low competition.
                  </p>
                </div>
              </div>

              {/* Engine Log */}
              <div className={`p-4 rounded-xl border text-[10px] leading-relaxed flex gap-3.5 transition-colors ${
                isDark ? "bg-slate-900 border-brand-dark-border" : "bg-slate-50 border-slate-200"
              }`}>
                <Cpu className={`w-5 h-5 shrink-0 mt-0.5 animate-pulse ${isDark ? "text-brand-teal-500" : "text-indigo-500"}`} />
                <div className="space-y-1">
                  <strong className={`block ${isDark ? "text-white" : "text-slate-900"}`}>AI Pricing Strategy Justification:</strong>
                  <p>{result.justification}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
