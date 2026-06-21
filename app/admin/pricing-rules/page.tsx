"use client";

import { useState, useEffect } from "react";
import { authFetch } from "@/lib/authFetch";
import { API_ENDPOINTS } from "@/lib/api";
import {
  Sliders, Cpu, Loader2, CheckCircle2, Save,
  Info, Layers, Settings, Plus, X, Trash2
} from "lucide-react";
import { useTheme } from "@/lib/ThemeContext";

type PricingRule = {
  id: string | number;
  name: string;
  part_category: string;
  target_margin_percent: number;
  fast_sale_discount_percent: number;
  premium_margin_percent: number;
  min_margin_percent: number;
  is_active: boolean;
};

const EMPTY_FORM = {
  name: "",
  part_category: "",
  min_margin_percent: 10,
  target_margin_percent: 20,
  premium_margin_percent: 45,
  fast_sale_discount_percent: 10,
};

export default function AdminPricingRules() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const [rules, setRules]           = useState<PricingRule[]>([]);
  const [loading, setLoading]       = useState(true);
  const [activeTab, setActiveTab]   = useState("margins");
  const [saving, setSaving]         = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [showModal, setShowModal]   = useState(false);
  const [creating, setCreating]     = useState(false);
  const [form, setForm]             = useState({ ...EMPTY_FORM });
  const [error, setError]           = useState<string | null>(null);

  const [gateways, setGateways] = useState({
    vinDecoder:    true,
    yoloOCR:       true,
    priceScraper:  true,
    emailDispatch: false,
  });

  const fetchRules = () => {
    setLoading(true);
    authFetch(API_ENDPOINTS.admin.pricingRules)
      .then((r) => r.json())
      .then((d) => {
        const rows = d.data ?? [];
        setRules(rows.map((r: PricingRule) => ({
          ...r,
          target_margin_percent:      Number(r.target_margin_percent),
          fast_sale_discount_percent: Number(r.fast_sale_discount_percent),
          premium_margin_percent:     Number(r.premium_margin_percent),
          min_margin_percent:         Number(r.min_margin_percent),
        })));
        setError(null);
      })
      .catch(() => setError("Failed to load pricing rules. Check your permissions."))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchRules(); }, []);

  const handleMarginChange = (id: string | number, field: keyof PricingRule, value: number) => {
    setRules((prev) => prev.map((rule) => rule.id === id ? { ...rule, [field]: value } : rule));
  };

  const handleSaveMargins = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaveSuccess(false);
    try {
      await Promise.all(
        rules.map((rule) =>
          authFetch(API_ENDPOINTS.admin.pricingRule(rule.id), {
            method: "PATCH",
            body: JSON.stringify({
              target_margin_percent:      rule.target_margin_percent,
              fast_sale_discount_percent: rule.fast_sale_discount_percent,
              premium_margin_percent:     rule.premium_margin_percent,
            }),
          })
        )
      );
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 2500);
    } catch {
      alert("Failed to save rules.");
    } finally {
      setSaving(false);
    }
  };

  const handleCreateRule = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    try {
      const res = await authFetch(API_ENDPOINTS.admin.pricingRules, {
        method: "POST",
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setShowModal(false);
        setForm({ ...EMPTY_FORM });
        fetchRules();
      } else {
        const d = await res.json();
        alert(d.message || "Failed to create rule.");
      }
    } catch {
      alert("Could not reach server.");
    } finally {
      setCreating(false);
    }
  };

  const handleDeleteRule = async (id: string | number) => {
    if (!confirm("Delete this pricing rule?")) return;
    await authFetch(API_ENDPOINTS.admin.pricingRule(id), { method: "DELETE" });
    fetchRules();
  };

  const toggleGateway = (key: keyof typeof gateways) => {
    setGateways((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // ── Style tokens ──────────────────────────────────────────────────────────
  const panel  = `rounded-2xl border shadow-sm transition-colors ${isDark ? "bg-[#0D1526] border-[#1E2943]" : "bg-white border-slate-200"}`;
  const head   = isDark ? "text-white"     : "text-slate-900";
  const sub    = isDark ? "text-slate-400" : "text-slate-500";
  const muted  = isDark ? "text-slate-500" : "text-slate-400";
  const div_   = isDark ? "border-[#1E2943]" : "border-slate-100";
  const fieldBg= isDark ? "bg-[#0A1224] border-slate-700 text-white placeholder:text-slate-600 focus:border-brand-teal-500 focus:ring-brand-teal-500/20"
                        : "bg-slate-50 border-slate-300 text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-indigo-500/20";
  const accent = isDark ? "text-brand-teal-400" : "text-indigo-600";
  const btnPrimary = isDark
    ? "bg-brand-teal-500 hover:bg-brand-teal-600 text-[#050813]"
    : "bg-indigo-600 hover:bg-indigo-700 text-white";

  return (
    <div className="space-y-8 animate-fade-in max-w-5xl mx-auto transition-colors">

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className={`text-2xl font-black ${head}`}>System Configurations</h1>
          <p className={`text-xs mt-1 ${sub}`}>
            Manage global margin thresholds, catalog categories, and third-party database connectors.
          </p>
        </div>
        <div className="flex items-center gap-3">
          {saveSuccess && (
            <div className="px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 font-bold text-xs flex items-center gap-1.5 shadow-sm">
              <CheckCircle2 className="w-4 h-4" />
              Rules saved successfully!
            </div>
          )}
          {activeTab === "margins" && (
            <button
              onClick={() => setShowModal(true)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl font-bold text-xs border transition-all cursor-pointer ${
                isDark
                  ? "border-brand-teal-500/30 text-brand-teal-400 hover:bg-brand-teal-500/10"
                  : "border-indigo-200 text-indigo-600 hover:bg-indigo-50"
              }`}
            >
              <Plus className="w-3.5 h-3.5" />
              Add New Rule
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className={`flex gap-2 border-b pb-px ${div_}`}>
        {[
          { key: "margins",  label: "Category Margins Strategy",   icon: Sliders },
          { key: "gateways", label: "API Gateways & Integrations", icon: Cpu },
        ].map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            className={`pb-3 px-2 text-xs font-bold uppercase tracking-wider transition-all border-b-2 cursor-pointer flex items-center gap-2 ${
              activeTab === key
                ? isDark ? "border-brand-teal-500 text-white" : "border-indigo-600 text-indigo-600"
                : `border-transparent ${muted} hover:${sub}`
            }`}
          >
            <Icon className="w-4 h-4" />
            {label}
          </button>
        ))}
      </div>

      {/* ── Margins Tab ───────────────────────────────────────────────────── */}
      {activeTab === "margins" && (
        <form onSubmit={handleSaveMargins} className="space-y-4">
          <div className={`${panel} p-6 space-y-6`}>
            <div className={`flex items-center gap-2 border-b pb-3 ${div_}`}>
              <Layers className={`w-5 h-5 ${accent}`} />
              <h3 className={`font-extrabold text-sm ${head}`}>Target Margin Presets by Category</h3>
            </div>

            {/* Loading */}
            {loading && (
              <div className="py-10 flex flex-col items-center gap-3">
                <Loader2 className={`w-7 h-7 animate-spin ${accent}`} />
                <p className={`text-xs font-bold ${sub}`}>Loading pricing rules…</p>
              </div>
            )}

            {/* Error / empty */}
            {!loading && error && (
              <div className="py-8 text-center space-y-2">
                <p className="text-rose-500 text-xs font-bold">{error}</p>
                <button type="button" onClick={fetchRules} className={`text-xs font-bold ${accent}`}>Retry</button>
              </div>
            )}

            {!loading && !error && rules.length === 0 && (
              <div className="py-10 text-center space-y-3">
                <p className={`text-xs font-bold ${sub}`}>No pricing rules found.</p>
                <button
                  type="button"
                  onClick={() => setShowModal(true)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl font-bold text-xs ${btnPrimary}`}
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add First Rule
                </button>
              </div>
            )}

            {/* Rule cards */}
            <div className="space-y-8">
              {rules.map((rule) => (
                <div key={rule.id} className={`space-y-4 border-b pb-6 last:border-0 last:pb-0 ${div_}`}>
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className={`text-sm font-bold ${head}`}>{rule.part_category}</h4>
                      <p className={`text-[10px] mt-0.5 ${muted}`}>{rule.name}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold border uppercase tracking-wider ${
                        isDark
                          ? "bg-brand-teal-500/10 text-brand-teal-400 border-brand-teal-500/20"
                          : "bg-indigo-50 text-indigo-700 border-indigo-200"
                      }`}>
                        ID #{rule.id}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleDeleteRule(rule.id)}
                        className="p-1.5 rounded-lg text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
                        title="Delete rule"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-6">
                    {[
                      { label: "Fast Sale Discount", field: "fast_sale_discount_percent" as const, min: 5,  max: 30, color: sub },
                      { label: "Target Margin",      field: "target_margin_percent"      as const, min: 5,  max: 60, color: accent },
                      { label: "Premium Margin",     field: "premium_margin_percent"     as const, min: 20, max: 80, color: sub },
                    ].map(({ label, field, min, max, color }) => (
                      <div key={field} className="space-y-2">
                        <div className={`flex justify-between text-[11px] font-semibold ${color}`}>
                          <span>{label}</span>
                          <span className={`font-mono font-bold ${head}`}>{rule[field]}%</span>
                        </div>
                        <input
                          type="range"
                          min={min}
                          max={max}
                          value={rule[field]}
                          onChange={(e) => handleMarginChange(rule.id, field, Number(e.target.value))}
                          className={`w-full cursor-pointer h-1.5 rounded-lg appearance-none ${
                            isDark ? "accent-brand-teal-500 bg-slate-800" : "accent-indigo-600 bg-slate-200"
                          }`}
                        />
                        <div className={`flex justify-between text-[9px] ${muted}`}>
                          <span>{min}%</span><span>{max}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {!loading && rules.length > 0 && (
              <div className={`border-t pt-5 flex justify-end ${div_}`}>
                <button
                  type="submit"
                  disabled={saving || saveSuccess}
                  className={`px-5 py-2.5 rounded-xl font-bold text-xs shadow-md transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50 ${btnPrimary}`}
                >
                  {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                  Save Margin Rules
                </button>
              </div>
            )}
          </div>
        </form>
      )}

      {/* ── Gateways Tab ─────────────────────────────────────────────────── */}
      {activeTab === "gateways" && (
        <div className={`${panel} p-6 space-y-6`}>
          <div className={`flex items-center gap-2 border-b pb-3 ${div_}`}>
            <Settings className={`w-5 h-5 ${accent}`} />
            <h3 className={`font-extrabold text-sm ${head}`}>Third-Party Integration Status</h3>
          </div>

          <div className="space-y-3">
            {[
              { key: "vinDecoder",    title: "National Vehicle DB API (Redbook/NEVDIS)", desc: "Enables real-time VIN decoding and license plate registration lookup." },
              { key: "yoloOCR",       title: "YOLO Computer Vision API Gateway",         desc: "Automates object detection and classification for uploaded images." },
              { key: "priceScraper",  title: "Marketplace Competitor Scraper Service",   desc: "Silently compiles average market prices across national distributors." },
              { key: "emailDispatch", title: "Email & SMS Quoting Notification Gateway", desc: "Dispatches updates to client portals when quoting offers are published." },
            ].map((gw) => {
              const active = gateways[gw.key as keyof typeof gateways];
              return (
                <div key={gw.key} className={`p-4 rounded-xl border flex items-center justify-between gap-6 transition-colors ${
                  isDark ? "bg-slate-900/40 border-[#1E2943] hover:border-slate-700" : "bg-slate-50 border-slate-200 hover:bg-slate-100/60"
                }`}>
                  <div className="space-y-1">
                    <h4 className={`text-xs font-bold ${head}`}>{gw.title}</h4>
                    <p className={`text-[10px] leading-normal ${muted}`}>{gw.desc}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleGateway(gw.key as keyof typeof gateways)}
                    className={`w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer shrink-0 ${
                      active
                        ? isDark ? "bg-brand-teal-500" : "bg-indigo-600"
                        : isDark ? "bg-slate-700" : "bg-slate-300"
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${active ? "translate-x-5" : "translate-x-0"}`} />
                  </button>
                </div>
              );
            })}
          </div>

          <div className={`p-4 rounded-xl border text-[10px] leading-relaxed flex gap-2 ${
            isDark ? "bg-slate-950/40 border-[#1E2943] text-slate-400" : "bg-slate-50 border-slate-200 text-slate-500"
          }`}>
            <Info className={`w-4 h-4 shrink-0 mt-0.5 ${accent}`} />
            <p>Toggling these services simulates server-side microservice connectivity. If offline, the backend routes requests to local static backups or logs placeholder exceptions.</p>
          </div>
        </div>
      )}

      {/* ── Create Rule Modal ─────────────────────────────────────────────── */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowModal(false)}
          />

          {/* Modal */}
          <div className={`relative w-full max-w-lg rounded-2xl border shadow-2xl p-6 space-y-5 ${
            isDark ? "bg-[#0D1526] border-[#1E2943]" : "bg-white border-slate-200"
          }`}>
            {/* Header */}
            <div className={`flex items-center justify-between border-b pb-4 ${div_}`}>
              <div className="flex items-center gap-2">
                <Plus className={`w-5 h-5 ${accent}`} />
                <h3 className={`font-extrabold text-sm ${head}`}>Add New Pricing Rule</h3>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                  isDark ? "hover:bg-white/10 text-slate-400" : "hover:bg-slate-100 text-slate-500"
                }`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateRule} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 space-y-1.5">
                  <label className={`text-[10px] font-bold uppercase tracking-wider ${muted}`}>Rule Name *</label>
                  <input
                    required
                    placeholder="e.g. Cooling System Rule"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={`w-full px-3 py-2.5 rounded-xl border text-xs font-semibold focus:outline-none focus:ring-2 transition-colors ${fieldBg}`}
                  />
                </div>
                <div className="col-span-2 space-y-1.5">
                  <label className={`text-[10px] font-bold uppercase tracking-wider ${muted}`}>Part Category *</label>
                  <input
                    required
                    placeholder="e.g. Cooling System"
                    value={form.part_category}
                    onChange={(e) => setForm({ ...form, part_category: e.target.value })}
                    className={`w-full px-3 py-2.5 rounded-xl border text-xs font-semibold focus:outline-none focus:ring-2 transition-colors ${fieldBg}`}
                  />
                </div>
              </div>

              {/* Sliders in modal */}
              <div className="space-y-4">
                {[
                  { label: "Fast Sale Discount %", field: "fast_sale_discount_percent" as const, min: 5,  max: 30 },
                  { label: "Target Margin %",       field: "target_margin_percent"      as const, min: 5,  max: 60 },
                  { label: "Premium Margin %",      field: "premium_margin_percent"     as const, min: 20, max: 80 },
                  { label: "Min Margin %",           field: "min_margin_percent"         as const, min: 1,  max: 30 },
                ].map(({ label, field, min, max }) => (
                  <div key={field} className="space-y-1.5">
                    <div className={`flex justify-between text-[11px] font-semibold ${sub}`}>
                      <span>{label}</span>
                      <span className={`font-mono font-bold ${head}`}>{form[field]}%</span>
                    </div>
                    <input
                      type="range"
                      min={min}
                      max={max}
                      value={form[field]}
                      onChange={(e) => setForm({ ...form, [field]: Number(e.target.value) })}
                      className={`w-full cursor-pointer h-1.5 rounded-lg appearance-none ${
                        isDark ? "accent-brand-teal-500 bg-slate-800" : "accent-indigo-600 bg-slate-200"
                      }`}
                    />
                  </div>
                ))}
              </div>

              <div className={`flex gap-3 border-t pt-4 ${div_}`}>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className={`flex-1 py-2.5 rounded-xl font-bold text-xs border transition-colors cursor-pointer ${
                    isDark ? "border-[#1E2943] text-slate-400 hover:bg-white/5" : "border-slate-200 text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={creating}
                  className={`flex-1 py-2.5 rounded-xl font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50 ${btnPrimary}`}
                >
                  {creating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
                  Create Rule
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
