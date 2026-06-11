"use client";

import { useState, useEffect } from "react";
import { 
  getPricingRules, 
  updatePricingRules, 
  PricingRule 
} from "@/lib/mockDatabase";
import { 
  Sliders, 
  Cpu, 
  ShieldCheck, 
  Loader2, 
  CheckCircle2, 
  Save, 
  Info,
  Layers,
  Settings
} from "lucide-react";
import { useTheme } from "@/lib/ThemeContext";

export default function AdminPricingRules() {
  const { theme } = useTheme();
  const [rules, setRules] = useState<PricingRule[]>([]);
  const [activeTab, setActiveTab] = useState("margins");
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const isDark = theme === "dark";

  // API Gateways Mock States
  const [gateways, setGateways] = useState({
    vinDecoder: true,
    yoloOCR: true,
    priceScraper: true,
    emailDispatch: false
  });

  useEffect(() => {
    setRules(getPricingRules());
  }, []);

  const handleMarginChange = (id: string, field: keyof PricingRule, value: number) => {
    setRules(prev => prev.map(rule => {
      if (rule.id === id) {
        return { ...rule, [field]: value };
      }
      return rule;
    }));
  };

  const handleSaveMargins = (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaveSuccess(false);

    setTimeout(() => {
      updatePricingRules(rules);
      setSaving(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 2000);
    }, 1000);
  };

  const toggleGateway = (key: keyof typeof gateways) => {
    setGateways(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-8 animate-fade-in text-slate-500 dark:text-slate-300 max-w-5xl mx-auto transition-colors">
      {/* Welcome header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className={`text-2xl font-black transition-colors ${isDark ? "text-white" : "text-slate-900"}`}>
            System Configurations
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Manage global margin thresholds, catalog categories, and third-party database connectors.
          </p>
        </div>

        {saveSuccess && (
          <div className="px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 font-bold text-xs flex items-center gap-1.5 animate-bounce shadow-sm">
            <CheckCircle2 className="w-4 h-4" />
            <span>Rules saved successfully!</span>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-slate-200 dark:border-brand-dark-border pb-px">
        <button
          onClick={() => setActiveTab("margins")}
          className={`pb-3 px-2 text-xs font-bold uppercase tracking-wider transition-all border-b-2 cursor-pointer ${
            activeTab === "margins"
              ? isDark
                ? "border-brand-teal-500 text-white"
                : "border-indigo-650 text-indigo-650"
              : "border-transparent text-slate-400 hover:text-slate-650 dark:hover:text-slate-300"
          }`}
        >
          <span className="flex items-center gap-2">
            <Sliders className="w-4 h-4" />
            Category Margins Strategy
          </span>
        </button>
        <button
          onClick={() => setActiveTab("gateways")}
          className={`pb-3 px-2 text-xs font-bold uppercase tracking-wider transition-all border-b-2 cursor-pointer ${
            activeTab === "gateways"
              ? isDark
                ? "border-brand-teal-500 text-white"
                : "border-indigo-650 text-indigo-650"
              : "border-transparent text-slate-400 hover:text-slate-650 dark:hover:text-slate-300"
          }`}
        >
          <span className="flex items-center gap-2">
            <Cpu className="w-4 h-4" />
            API Gateways & Integrations
          </span>
        </button>
      </div>

      {/* Margins Tab Content */}
      {activeTab === "margins" && (
        <form onSubmit={handleSaveMargins} className="space-y-6">
          <div className="dashboard-panel rounded-2xl p-6 shadow-sm space-y-6">
            <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <Layers className={`w-5 h-5 ${isDark ? "text-brand-teal-500" : "text-indigo-600"}`} />
              <h3 className={`font-extrabold text-sm ${isDark ? "text-white" : "text-slate-900"}`}>
                Target Margin Presets by Category
              </h3>
            </div>

            <div className="space-y-8">
              {rules.map((rule) => (
                <div key={rule.id} className="space-y-4 border-b border-slate-100 dark:border-brand-dark-border/40 pb-6 last:border-0 last:pb-0">
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 className={`text-sm font-bold ${isDark ? "text-white" : "text-slate-800"}`}>{rule.category}</h4>
                      <p className="text-[10px] text-slate-400">Formulates Fast, Rec, and Premium pricing multipliers</p>
                    </div>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold border uppercase tracking-wider ${
                      isDark 
                        ? "bg-brand-teal-500/10 text-brand-teal-400 border-brand-teal-500/20" 
                        : "bg-indigo-50 text-indigo-700 border-indigo-150"
                    }`}>
                      Rule ID: 00{rule.id}
                    </span>
                  </div>

                  {/* Grid Sliders */}
                  <div className="grid sm:grid-cols-3 gap-6">
                    {/* Fast Sale */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                        <span>Fast Sale Margin</span>
                        <span className={`font-mono font-bold ${isDark ? "text-white" : "text-slate-900"}`}>{rule.fastSaleMargin}%</span>
                      </div>
                      <input
                        type="range"
                        min="5"
                        max="30"
                        value={rule.fastSaleMargin}
                        onChange={(e) => handleMarginChange(rule.id, "fastSaleMargin", Number(e.target.value))}
                        className={`w-full cursor-pointer h-1 rounded-lg appearance-none ${
                          isDark ? "accent-brand-teal-500 bg-slate-800" : "accent-indigo-600 bg-slate-200"
                        }`}
                      />
                    </div>

                    {/* Recommended */}
                    <div className="space-y-2">
                      <div className={`flex justify-between text-[11px] font-semibold ${isDark ? "text-brand-teal-400" : "text-indigo-600"}`}>
                        <span>Recommended Margin</span>
                        <span className={`font-mono font-bold ${isDark ? "text-white" : "text-slate-900"}`}>{rule.recommendedMargin}%</span>
                      </div>
                      <input
                        type="range"
                        min="20"
                        max="50"
                        value={rule.recommendedMargin}
                        onChange={(e) => handleMarginChange(rule.id, "recommendedMargin", Number(e.target.value))}
                        className={`w-full cursor-pointer h-1 rounded-lg appearance-none ${
                          isDark ? "accent-brand-teal-500 bg-slate-800" : "accent-indigo-600 bg-slate-200"
                        }`}
                      />
                    </div>

                    {/* Premium */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                        <span>Premium Margin</span>
                        <span className={`font-mono font-bold ${isDark ? "text-white" : "text-slate-900"}`}>{rule.premiumMargin}%</span>
                      </div>
                      <input
                        type="range"
                        min="40"
                        max="80"
                        value={rule.premiumMargin}
                        onChange={(e) => handleMarginChange(rule.id, "premiumMargin", Number(e.target.value))}
                        className={`w-full cursor-pointer h-1 rounded-lg appearance-none ${
                          isDark ? "accent-brand-teal-500 bg-slate-800" : "accent-indigo-600 bg-slate-200"
                        }`}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-100 dark:border-slate-800 pt-5 flex justify-end">
              <button
                type="submit"
                disabled={saving || saveSuccess}
                className={`px-5 py-2.5 rounded-xl font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50 ${
                  isDark
                    ? "bg-brand-teal-500 hover:bg-brand-teal-600 text-brand-dark shadow-brand-teal-500/10"
                    : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-600/10"
                }`}
              >
                {saving ? (
                  <Loader2 className={`w-4 h-4 animate-spin ${isDark ? "text-brand-dark" : "text-white"}`} />
                ) : (
                  <Save className="w-4 h-4" />
                )}
                <span>Save Margin Rules</span>
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Gateways Tab Content */}
      {activeTab === "gateways" && (
        <div className="dashboard-panel rounded-2xl p-6 shadow-sm space-y-6">
          <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
            <Settings className={`w-5 h-5 ${isDark ? "text-brand-teal-500" : "text-indigo-600"}`} />
            <h3 className={`font-extrabold text-sm ${isDark ? "text-white" : "text-slate-900"}`}>
              Third-Party Database Integration Status
            </h3>
          </div>

          <div className="space-y-4">
            {[
              { key: "vinDecoder", title: "National Vehicle DB API (Redbook/NEVDIS)", desc: "Enables real-time VIN decoding and license plate registration lookup.", active: gateways.vinDecoder },
              { key: "yoloOCR", title: "YOLO Computer Vision API Gateway", desc: "Automates object detection and descriptor classification for uploaded images.", active: gateways.yoloOCR },
              { key: "priceScraper", title: "Marketplace Competitor Scraper Service", desc: "Silently compiles average market prices across national distributors.", active: gateways.priceScraper },
              { key: "emailDispatch", title: "Email & SMS Quoting Notification Gateway", desc: "Dispatches updates to client portals when quoting offers are published.", active: gateways.emailDispatch }
            ].map((gateway) => (
              <div
                key={gateway.key}
                className={`p-4 rounded-xl border flex items-center justify-between gap-6 transition-colors ${
                  isDark 
                    ? "bg-slate-900/60 border-brand-dark-border hover:border-slate-800" 
                    : "bg-slate-50 border-slate-200 hover:bg-slate-100/60"
                }`}
              >
                <div className="space-y-1">
                  <h4 className={`text-xs font-bold ${isDark ? "text-white" : "text-slate-850"}`}>{gateway.title}</h4>
                  <p className="text-[10px] text-slate-400 leading-normal">{gateway.desc}</p>
                </div>

                {/* Toggle Button */}
                <button
                  type="button"
                  onClick={() => toggleGateway(gateway.key as any)}
                  className={`w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer shrink-0 ${
                    gateway.active 
                      ? isDark 
                        ? "bg-brand-teal-500" 
                        : "bg-indigo-600" 
                      : "bg-slate-300 dark:bg-slate-700"
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-white transition-transform ${
                      gateway.active ? "translate-x-5" : "translate-x-0"
                    }`}
                  ></div>
                </button>
              </div>
            ))}
          </div>

          {/* Info helper */}
          <div className={`p-4 rounded-xl border text-[10px] leading-relaxed flex gap-2 transition-colors ${
            isDark ? "bg-slate-950/40 border-brand-dark-border" : "bg-slate-50 border-slate-200"
          }`}>
            <Info className={`w-4.5 h-4.5 shrink-0 mt-0.5 ${isDark ? "text-brand-teal-500" : "text-indigo-650"}`} />
            <p>
              Toggling these services simulates server-side microservice connectivity switches. If a service is offline, the backend routes requests to local static backups or logs placeholder exceptions.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
