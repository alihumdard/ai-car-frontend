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
  CheckCircle2,
} from "lucide-react";

const CIRCUIT = `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z' fill='%232DE0F4' fill-opacity='0.4'/%3E%3C/g%3E%3C/svg%3E")`;

export default function Home() {
  return (
    <div className="flex-1 flex flex-col">

      {/* ── Hero ── */}
      <section className="bg-[#050813] relative overflow-hidden border-b border-[#151D30]">
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: CIRCUIT }} />
        <div className="absolute inset-0 bg-gradient-to-br from-[#00E5FF]/[0.04] via-transparent to-[#1F4299]/[0.06] pointer-events-none" />
        <div className="absolute top-0 left-1/3 w-[700px] h-[700px] bg-[#00E5FF]/[0.03] blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#1F4299]/[0.07] blur-[80px] rounded-full pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 relative z-10 text-center space-y-8">

          {/* Logo box */}
          <div className="flex justify-center">
            <div className="w-[56px] h-[56px] rounded-[14px] bg-[#0A1224] border-[1.5px] border-[#00E5FF] flex items-center justify-center text-[#00E5FF] text-[26px] font-bold shadow-[0_0_24px_rgba(0,229,255,0.35),inset_0_0_16px_rgba(0,229,255,0.15)]">
              Ω
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-[#00E5FF]/[0.08] text-[#00E5FF] border border-[#00E5FF]/20">
            <Cpu className="w-3.5 h-3.5" />
            Next-Gen Auto Parts Intelligence Platform
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-[60px] font-extrabold tracking-tight text-white leading-[1.12]">
            Stop Guessing. Find &amp; Price Parts
            <br className="hidden sm:inline" /> with{" "}
            <span className="gradient-text-teal-indigo">Absolute Precision</span>.
          </h1>

          <p className="max-w-2xl mx-auto text-[15px] text-[#8690A6] leading-relaxed font-medium">
            Apex Parts bridges vehicle identification, fitment compatibility, and AI pricing engines
            to eliminate wrong-part orders and accelerate customer quotation.
          </p>

          {/* Stats row */}
          <div className="flex flex-wrap items-center justify-center gap-8 pt-2">
            {[
              { value: "2.5M+", label: "OEM Parts" },
              { value: "99.7%", label: "Fitment Accuracy" },
              { value: "< 3s", label: "Quote Turnaround" },
            ].map((s) => (
              <div key={s.label} className="flex items-baseline gap-2">
                <span className="text-[26px] font-extrabold text-white">{s.value}</span>
                <span className="text-[12px] text-[#8690A6] font-medium">{s.label}</span>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/vin-lookup"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-xl text-white font-bold text-[14.5px] relative overflow-hidden group shadow-[0_8px_24px_rgba(0,0,0,0.3)] border border-[#1A3673]"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#1F4299_0%,_#050814_100%)]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#3B76F6_0%,_transparent_60%)] opacity-40 group-hover:opacity-70 transition-opacity" />
              <Compass className="w-4 h-4 text-[#00E5FF] relative z-10 drop-shadow-[0_0_5px_rgba(0,229,255,0.5)]" strokeWidth={2.5} />
              <span className="relative z-10">Start VIN Lookup</span>
              <ArrowRight className="w-4 h-4 relative z-10" />
            </Link>
            <Link
              href="/request-quote"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-xl border border-[#1E2943] bg-[#0A1224]/80 text-[#8690A6] hover:text-white hover:border-[#00E5FF]/30 font-semibold text-[14px] transition-all"
            >
              Request a Quote
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Feature Cards ── */}
      <section className="public-shell py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto w-full space-y-12">
          <div className="text-center space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#06B6D4]/10 text-[#06B6D4] border border-[#06B6D4]/20">
              Customer Fitment Suite
            </span>
            <h2 className="text-[30px] sm:text-[34px] font-extrabold public-title tracking-tight">
              Self-Service Tools
            </h2>
            <p className="public-copy max-w-xl mx-auto text-sm">
              Guarantee vehicle compatibility and streamline parts quotes.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {([
              {
                icon: Compass,
                color: "#00E5FF",
                bg: "rgba(0,229,255,0.08)",
                border: "rgba(0,229,255,0.2)",
                step: "01",
                title: "VIN & Rego Decoder",
                desc: "Decode registration plates or VIN strings instantly. Retrieve exact make, model, year, body variants, and engine specifications.",
                href: "/vin-lookup",
                cta: "Analyze Vehicle",
              },
              {
                icon: Wrench,
                color: "#06B6D4",
                bg: "rgba(6,182,212,0.08)",
                border: "rgba(6,182,212,0.2)",
                step: "02",
                title: "Fitment Compatibility",
                desc: "Enter your vehicle and part numbers. Our fitment matrix provides immediate compatible / incompatible validation instantly.",
                href: "/compatibility",
                cta: "Verify Fitment",
              },
              {
                icon: FileText,
                color: "#10B981",
                bg: "rgba(16,185,129,0.08)",
                border: "rgba(16,185,129,0.2)",
                step: "03",
                title: "Rapid Quote Request",
                desc: "Submit a request, upload part photos, and let our staff return pricing options with AI-powered photo classification.",
                href: "/request-quote",
                cta: "Create Request",
              },
            ] as const).map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className="public-panel rounded-[16px] p-6 flex flex-col justify-between hover:shadow-xl transition-all group"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div
                      className="w-12 h-12 rounded-[12px] flex items-center justify-center"
                      style={{ background: card.bg, border: `1px solid ${card.border}`, color: card.color }}
                    >
                      <card.icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-black tracking-widest" style={{ color: card.color }}>
                      {card.step}
                    </span>
                  </div>
                  <h3 className="text-[17px] font-bold public-title">{card.title}</h3>
                  <p className="public-copy text-sm leading-relaxed">{card.desc}</p>
                </div>
                <div
                  className="mt-6 flex items-center gap-2 text-sm font-bold group-hover:gap-3 transition-all"
                  style={{ color: card.color }}
                >
                  {card.cta}
                  <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Staff Section ── */}
      <section className="bg-[#050813] py-20 px-4 sm:px-6 lg:px-8 border-t border-[#151D30] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: CIRCUIT }} />
        <div className="absolute inset-0 bg-gradient-to-br from-[#00E5FF]/[0.03] to-transparent pointer-events-none" />

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#00E5FF]/[0.08] text-[#00E5FF] border border-[#00E5FF]/20">
              Internal Seller Hub
            </span>
            <h2 className="text-[32px] sm:text-[38px] font-extrabold text-white tracking-tight leading-[1.2]">
              Intelligent Pricing Engine{" "}
              <br />
              <span className="gradient-text-teal-indigo">For Parts Sellers &amp; Staff</span>
            </h2>
            <p className="text-[#8690A6] text-[15px] leading-relaxed font-medium max-w-xl">
              Equip your quoting desk with pricing intelligence. Analyze supplier costs, check real-time market
              averages, and calculate recommended margins automatically.
            </p>

            <ul className="grid sm:grid-cols-2 gap-4">
              {[
                { icon: ShieldCheck, text: "Hidden pricing structures (isolated from public)" },
                { icon: TrendingUp, text: "Multi-tiered models: Fast Sale to Premium" },
                { icon: CheckCircle2, text: "Full quote CRM status tracker" },
                { icon: Cpu, text: "Admin config rules for custom margins" },
              ].map((item) => (
                <li key={item.text} className="flex items-start gap-2.5 text-[#8690A6] text-[13px] font-medium">
                  <item.icon className="w-4 h-4 text-[#00E5FF] shrink-0 mt-0.5" />
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4">
              <Link
                href="/seller/dashboard"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-white font-bold text-[14px] relative overflow-hidden group shadow-[0_8px_24px_rgba(0,0,0,0.3)] border border-[#1A3673]"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#1F4299_0%,_#050814_100%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#3B76F6_0%,_transparent_60%)] opacity-40 group-hover:opacity-70 transition-opacity" />
                <span className="relative z-10">Enter Seller Workspace</span>
                <ArrowRight className="w-4 h-4 relative z-10" />
              </Link>
            </div>
          </div>

          {/* Preview card */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#00E5FF]/10 to-[#1F4299]/10 blur-3xl pointer-events-none rounded-full" />
            <div className="relative glass-panel-dark rounded-[16px] p-6 border border-[#1E2943] shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-[#1E2943] pb-4">
                <div>
                  <h4 className="text-sm font-bold text-white">AI Margin Strategy Console</h4>
                  <p className="text-[10px] text-[#8690A6] mt-0.5">Live supplier market signal feed</p>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  Active Rule: Brakes (35%)
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Fast Sale (15%)", price: "$74.75", sub: "High volume, quick turn", accent: false },
                  { label: "Recommended (35%)", price: "$100.00", sub: "Target margin profile", accent: true },
                  { label: "Market Avg", price: "$95.00", sub: "Regional benchmark", accent: false },
                  { label: "Premium (55%)", price: "$144.44", sub: "Low stock scarcity pricing", accent: false },
                ].map((tier) => (
                  <div
                    key={tier.label}
                    className={`p-4 rounded-xl space-y-1 bg-[#050813] border ${
                      tier.accent ? "border-[#00E5FF]/25 ring-1 ring-[#00E5FF]/20" : "border-[#1E2943]"
                    }`}
                  >
                    <span className={`text-[10px] font-semibold ${tier.accent ? "text-[#00E5FF]" : "text-[#8690A6]"}`}>
                      {tier.label}
                    </span>
                    <div className="text-lg font-bold text-white">{tier.price}</div>
                    <div className={`text-[9px] ${tier.accent ? "text-[#00A8CC]" : "text-[#8690A6]"}`}>{tier.sub}</div>
                  </div>
                ))}
              </div>

              <div className="rounded-xl p-3.5 bg-[#050813] border border-[#1E2943] flex items-start gap-2">
                <Cpu className="w-4 h-4 text-[#00E5FF] shrink-0 mt-0.5 animate-pulse" />
                <p className="text-[10px] text-[#8690A6] leading-normal">
                  <strong className="text-white">AI Suggestion:</strong> OEM spec match with 8 local supplier data
                  signals. Price stability high. Scarcity indicator: Low. Recommended action: Hold at $100.00.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
