"use client";

import Link from "next/link";
import { 
  Compass, 
  Wrench, 
  FileText, 
  ArrowRight, 
  Cpu, 
  TrendingUp, 
  ShieldCheck,
  CheckCircle2
} from "lucide-react";

export default function Home() {
  return (
    <div className="flex-1 bg-slate-50 flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200/60 bg-gradient-to-b from-white to-slate-50">
        <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none"></div>
        <div className="max-w-5xl mx-auto text-center relative z-10 space-y-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-600 border border-indigo-100">
            <Cpu className="w-3.5 h-3.5" />
            Next-Gen Auto Parts Intelligence
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
            Stop Guessing. <br className="hidden sm:inline" />
            Find and Price Parts with <span className="gradient-text-teal-indigo">Absolute Precision</span>.
          </h1>
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-600 leading-relaxed">
            Apex Parts bridges the gap between vehicle identification, fitment compatibility, and internal pricing engines to eliminate wrong-part orders and accelerate customer quotation.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              href="/vin-lookup"
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 text-white font-semibold text-sm hover:bg-slate-800 shadow-lg shadow-slate-900/10 transition-all hover:-translate-y-0.5"
            >
              Start VIN Lookup
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/seller/dashboard"
              className="flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-300 bg-white text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-all hover:-translate-y-0.5"
            >
              Seller Dashboard
            </Link>
          </div>
        </div>
      </section>

      {/* Main Core Customer Modules */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-12">
        <div className="text-center space-y-3">
          <h2 className="text-3xl font-bold text-slate-900">Customer Fitment Suite</h2>
          <p className="text-slate-500 max-w-xl mx-auto text-sm">
            Self-service tools designed to guarantee vehicle compatibility and streamline quotes.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Card 1: VIN Lookup */}
          <div className="glass-panel rounded-2xl p-6 flex flex-col justify-between hover:shadow-xl transition-all border-slate-200/80 group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">1. VIN & Rego Decoder</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Decode registration plates or VIN strings instantly. Retrieve exact make, model, year, body variants, and engine code specifications.
              </p>
            </div>
            <Link
              href="/vin-lookup"
              className="mt-6 flex items-center gap-2 text-indigo-600 font-bold text-sm group-hover:gap-3 transition-all"
            >
              Analyze vehicle
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Card 2: Compatibility */}
          <div className="glass-panel rounded-2xl p-6 flex flex-col justify-between hover:shadow-xl transition-all border-slate-200/80 group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-cyan-50 border border-cyan-100 flex items-center justify-center text-cyan-600">
                <Wrench className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">2. Fitment Compatibility</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Enter your decoded vehicle and part numbers. Our fitment matrix provides immediate compatible / incompatible validation.
              </p>
            </div>
            <Link
              href="/compatibility"
              className="mt-6 flex items-center gap-2 text-cyan-600 font-bold text-sm group-hover:gap-3 transition-all"
            >
              Verify part fitment
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Card 3: Image Upload & Quote */}
          <div className="glass-panel rounded-2xl p-6 flex flex-col justify-between hover:shadow-xl transition-all border-slate-200/80 group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">3. Rapid Quote Request</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Need a part pricing? Submit a request, upload part photos, and let our staff return pricing options. Includes simulated AI photo classification!
              </p>
            </div>
            <Link
              href="/request-quote"
              className="mt-6 flex items-center gap-2 text-emerald-600 font-bold text-sm group-hover:gap-3 transition-all"
            >
              Create request
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Internal Staff Feature Section */}
      <section className="bg-brand-dark py-20 px-4 sm:px-6 lg:px-8 border-t border-brand-dark-border">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-brand-teal-500/10 text-brand-teal-500 border border-brand-teal-500/20">
              Internal Seller Hub
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Intelligent Pricing Engine <br />
              <span className="text-brand-teal-500">For Parts Sellers & Staff</span>
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xl">
              Equip your quoting desk with pricing intelligence. Analyze supplier costs, check real-time market averages, filter noisy inputs, and calculate recommended margins automatically without leaving the platform.
            </p>

            <ul className="grid sm:grid-cols-2 gap-4 text-slate-300 text-xs">
              <li className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-brand-teal-500 shrink-0" />
                <span>Hidden pricing structures (isolated from public)</span>
              </li>
              <li className="flex items-start gap-2">
                <TrendingUp className="w-4 h-4 text-brand-teal-500 shrink-0" />
                <span>Multi-tiered models: Fast Sale to Premium</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-teal-500 shrink-0" />
                <span>Full quote CRM status tracker</span>
              </li>
              <li className="flex items-start gap-2">
                <Cpu className="w-4 h-4 text-brand-teal-500 shrink-0" />
                <span>Admin config rules for custom margins</span>
              </li>
            </ul>

            <div className="pt-4">
              <Link
                href="/seller/dashboard"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-teal-500 text-brand-dark hover:bg-brand-teal-600 font-bold text-sm shadow-[0_0_20px_rgba(6,182,212,0.25)] transition-all hover:-translate-y-0.5"
              >
                Enter Seller Workspace
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-teal-500/20 to-indigo-500/20 blur-3xl pointer-events-none rounded-full"></div>
            {/* Visual preview card */}
            <div className="relative glass-panel-dark rounded-2xl p-6 border-slate-700/80 shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-brand-dark-border pb-4">
                <div>
                  <h4 className="text-sm font-bold text-white">AI Margin Strategy Console</h4>
                  <p className="text-[10px] text-slate-500">Live supplier market signal feed</p>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  Active Rule: Brakes (35%)
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-900/50 border border-brand-dark-border space-y-1">
                  <span className="text-[10px] text-slate-500">Fast Sale (15%)</span>
                  <div className="text-lg font-bold text-white">$74.75</div>
                  <div className="text-[9px] text-slate-400">High volume, quick turn</div>
                </div>
                <div className="p-4 rounded-xl bg-slate-900/50 border border-brand-teal-500/20 border-solid space-y-1 ring-1 ring-brand-teal-500/30">
                  <span className="text-[10px] text-brand-teal-500 font-semibold">Recommended (35%)</span>
                  <div className="text-lg font-bold text-white">$100.00</div>
                  <div className="text-[9px] text-brand-teal-400">Target margin profile</div>
                </div>
                <div className="p-4 rounded-xl bg-slate-900/50 border border-brand-dark-border space-y-1">
                  <span className="text-[10px] text-slate-500">Market Avg</span>
                  <div className="text-lg font-bold text-white">$95.00</div>
                  <div className="text-[9px] text-slate-400">Regional benchmark</div>
                </div>
                <div className="p-4 rounded-xl bg-slate-900/50 border border-brand-dark-border space-y-1">
                  <span className="text-[10px] text-slate-500">Premium (55%)</span>
                  <div className="text-lg font-bold text-white">$144.44</div>
                  <div className="text-[9px] text-slate-400">Low stock scarcity pricing</div>
                </div>
              </div>

              <div className="rounded-xl p-3.5 bg-slate-900/80 border border-brand-dark-border flex items-start gap-2">
                <Cpu className="w-4.5 h-4.5 text-brand-teal-500 shrink-0 mt-0.5 animate-pulse" />
                <p className="text-[10px] text-slate-400 leading-normal">
                  <strong className="text-white">AI Suggestion:</strong> OEM spec match with 8 local supplier data signals. Price stability high. Scarcity indicator: Low. Recommended action: Hold at $100.00.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
