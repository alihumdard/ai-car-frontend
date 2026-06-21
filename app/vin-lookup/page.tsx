"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search, Compass, ArrowRight, Info, CheckCircle2,
  AlertTriangle, Loader2, Wrench, FileText,
} from "lucide-react";
import { authFetch } from "@/lib/authFetch";
import { API_ENDPOINTS } from "@/lib/api";
import { MOCK_VEHICLES } from "@/lib/mockDatabase";

const CIRCUIT = `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z' fill='%232DE0F4' fill-opacity='0.4'/%3E%3C/g%3E%3C/svg%3E")`;

type Vehicle = {
  id: number;
  vin?: string;
  rego_number?: string;
  make: string;
  model: string;
  year: number | null;
  engine?: string;
  transmission?: string;
  body_type?: string;
  variant?: string;
};

export default function VinLookup() {
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingSteps, setLoadingSteps] = useState<string[]>([]);
  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (queryStr: string) => {
    const target = (queryStr || searchQuery).trim();
    if (!target) return;

    setLoading(true);
    setSearched(false);
    setVehicle(null);
    setError("");
    setLoadingSteps([]);

    const steps = [
      "Contacting national database API...",
      "Analyzing security checksum...",
      "Decoding variant codes & chassis model...",
      "Compiling specification manifest...",
    ];
    steps.forEach((step, idx) => {
      setTimeout(() => setLoadingSteps((prev) => [...prev, step]), (idx + 1) * 450);
    });

    try {
      const isVin = target.length === 17 && /^[A-HJ-NPR-Z0-9]{17}$/i.test(target);
      const body = isVin ? { vin: target } : { rego_number: target };

      const res = await authFetch(API_ENDPOINTS.customer.vinLookup, {
        method: "POST",
        body: JSON.stringify(body),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Vehicle lookup failed.");
        setSearched(true);
      } else {
        setVehicle(data.vehicle);
        setSearched(true);
      }
    } catch {
      setError("Could not reach the server. Please check your connection.");
      setSearched(true);
    } finally {
      setTimeout(() => setLoading(false), 2200);
    }
  };

  const selectDemo = (item: { rego_number?: string; vin?: string; make: string; model: string }) => {
    const val = item.rego_number || item.vin || "";
    setSearchQuery(val);
    handleSearch(val);
  };

  return (
    <div className="flex-1 flex flex-col">
      <div className="bg-[#050813] border-b border-[#151D30] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: CIRCUIT }} />
        <div className="absolute inset-0 bg-gradient-to-br from-[#00E5FF]/[0.03] to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10">
          <div className="flex items-center gap-4">
            <div className="w-[46px] h-[46px] rounded-[12px] bg-[#0A1224] border border-[#00E5FF]/50 flex items-center justify-center text-[#00E5FF] shadow-[0_0_14px_rgba(0,229,255,0.25)]">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-[24px] font-bold text-white tracking-tight">VIN &amp; Rego Decoder</h1>
              <p className="text-[13px] text-[#8690A6] mt-0.5 font-medium">
                Instantly retrieve detailed vehicle specs from an Australian registration plate or 17-digit VIN.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="public-shell flex-1">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">

          <div className="public-panel rounded-[16px] p-7 space-y-6">
            <div className="space-y-2">
              <label className="public-label block">Vehicle Identifier</label>
              <div className="flex flex-col md:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-[#718096]" strokeWidth={2} />
                  <input
                    type="text"
                    placeholder="Enter VIN (e.g. MHR123456...) or Rego (e.g. TXL999)"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSearch("")}
                    className="public-field w-full pl-11 pr-4 py-3.5 rounded-xl text-[14px] font-medium uppercase tracking-wider placeholder:normal-case placeholder:font-normal placeholder:tracking-normal"
                  />
                </div>
                <button
                  onClick={() => handleSearch("")}
                  disabled={loading || !searchQuery.trim()}
                  className="public-primary-btn px-7 py-3.5 rounded-xl text-white font-bold text-[14px] flex items-center justify-center gap-2 disabled:opacity-50 transition-all relative overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#3B76F6_0%,_transparent_60%)] opacity-40 group-hover:opacity-70 transition-opacity" />
                  {loading && <Loader2 className="w-4 h-4 animate-spin relative z-10" />}
                  <span className="relative z-10">Decode Vehicle</span>
                </button>
              </div>
            </div>

            <div className="space-y-2 pt-1">
              <span className="public-label block">Click a demo vehicle to try:</span>
              <div className="flex flex-wrap gap-2">
                {MOCK_VEHICLES.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => selectDemo(v)}
                    className="px-3 py-1.5 rounded-lg border public-secondary-btn text-[12px] font-semibold transition-all hover:border-[#00E5FF]/40 hover:text-[#00A8CC] cursor-pointer"
                  >
                    <strong>{v.make} {v.model}</strong> ({v.rego_number})
                  </button>
                ))}
              </div>
            </div>
          </div>

          {loading && (
            <div className="bg-[#050813] text-[#00A8CC] font-mono text-xs rounded-[16px] p-6 border border-[#1E2943] shadow-inner space-y-2">
              <div className="flex items-center gap-2 mb-3 border-b border-[#1E2943] pb-3">
                <Loader2 className="w-4 h-4 animate-spin text-[#00E5FF]" />
                <span className="text-white font-semibold text-[13px]">Apex Decoding Engine running...</span>
              </div>
              {loadingSteps.map((step, i) => (
                <div key={i} className="flex items-center gap-2 animate-fade-in">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>{step}</span>
                </div>
              ))}
            </div>
          )}

          {searched && vehicle && (
            <div className="public-panel rounded-[16px] overflow-hidden shadow-md animate-fade-in border-[1.5px] border-[#00E5FF]/10">
              <div className="bg-[#050813] text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: CIRCUIT }} />
                <div className="relative z-10">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#00A8CC] block mb-1">
                    Decoded Vehicle Spec Sheet
                  </span>
                  <h2 className="text-[22px] font-bold">
                    {vehicle.year} {vehicle.make} {vehicle.model}
                  </h2>
                  <p className="text-[11px] text-[#8690A6] mt-1 font-mono tracking-wider">
                    VIN: {vehicle.vin || "N/A"} &nbsp;|&nbsp; Rego: {vehicle.rego_number || "N/A"}
                  </p>
                </div>
                <span className="relative z-10 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 self-start sm:self-center">
                  Active Match
                </span>
              </div>

              <div className="p-6 grid sm:grid-cols-2 gap-4 border-b border-[var(--dashboard-border)]">
                {[
                  { label: "Manufacturer Make", value: vehicle.make },
                  { label: "Model Family", value: vehicle.model },
                  { label: "Year of Manufacture", value: vehicle.year ?? "Unknown" },
                  { label: "Engine Code & Configuration", value: vehicle.engine || "Unknown" },
                  { label: "Transmission Type", value: vehicle.transmission || "Unknown" },
                  { label: "Body Type", value: vehicle.body_type || "Unknown" },
                  { label: "Trim Variant", value: vehicle.variant || "Unknown" },
                ].map((spec) => (
                  <div key={spec.label} className="flex items-center justify-between border-b border-[var(--dashboard-border)] pb-2">
                    <span className="text-[12px] font-medium public-copy">{spec.label}</span>
                    <span className="text-[13px] font-bold public-title text-right">{spec.value}</span>
                  </div>
                ))}
              </div>

              <div className="p-5 flex flex-col sm:flex-row items-center justify-end gap-3">
                <Link
                  href={`/compatibility?vehicle_id=${vehicle.id}`}
                  className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl border public-secondary-btn text-[13px] font-bold shadow-sm transition-all"
                >
                  <Wrench className="w-4 h-4 text-[#00A8CC]" />
                  Check Part Compatibility
                </Link>
                <Link
                  href={`/request-quote?vehicle_id=${vehicle.id}`}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl text-white font-bold text-[13px] relative overflow-hidden group shadow-[0_4px_16px_rgba(0,0,0,0.2)] border border-[#1A3673]"
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#1F4299_0%,_#050814_100%)]" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#3B76F6_0%,_transparent_60%)] opacity-40 group-hover:opacity-70 transition-opacity" />
                  <FileText className="w-4 h-4 text-[#00E5FF] relative z-10" />
                  <span className="relative z-10">Request Parts Quotation</span>
                  <ArrowRight className="w-3.5 h-3.5 relative z-10" />
                </Link>
              </div>
            </div>
          )}

          {searched && !vehicle && (
            <div className="public-panel rounded-[16px] p-5 flex items-start gap-3 border border-amber-500/20">
              <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="font-bold text-sm public-title">Vehicle Identification Failed</h4>
                <p className="text-[12px] public-copy leading-normal">
                  {error || `We could not locate records for "${searchQuery}" in our databases. Please verify the registration number or VIN code and try again.`}
                </p>
              </div>
            </div>
          )}

          <div className="public-muted-panel rounded-xl p-4 flex items-start gap-2.5">
            <Info className="w-4 h-4 text-[#718096] shrink-0 mt-0.5" />
            <p className="text-[11px] public-copy leading-normal">
              Australia VIN code requirements specify a standard 17-digit format containing letters and numbers
              (excluding I, O, Q). Vehicle lookup connects with the central vehicle databases for precise variant
              classification.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
