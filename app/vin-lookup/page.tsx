"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Search, 
  Compass, 
  ArrowRight, 
  Info,
  CheckCircle2,
  AlertTriangle,
  Loader2,
  Wrench,
  FileText
} from "lucide-react";
import { vinLookup, MOCK_VEHICLES, Vehicle } from "@/lib/mockDatabase";

export default function VinLookup() {
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingSteps, setLoadingSteps] = useState<string[]>([]);
  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [searched, setSearched] = useState(false);

  const handleSearch = (queryStr: string) => {
    const targetQuery = queryStr || searchQuery;
    if (!targetQuery.trim()) return;

    setLoading(true);
    setSearched(false);
    setVehicle(null);
    setLoadingSteps([]);

    const steps = [
      "Contacting national database API...",
      "Analyzing security check sum...",
      "Decoding variant codes & chassis model...",
      "Compiling specification manifest..."
    ];

    // Simulate animated decoding process
    steps.forEach((step, idx) => {
      setTimeout(() => {
        setLoadingSteps(prev => [...prev, step]);
      }, (idx + 1) * 450);
    });

    setTimeout(() => {
      const result = vinLookup(targetQuery);
      setVehicle(result);
      setLoading(false);
      setSearched(true);
    }, 2200);
  };

  const selectDemoVehicle = (item: Vehicle) => {
    const val = item.rego_number || item.vin || "";
    setSearchQuery(val);
    handleSearch(val);
  };

  return (
    <div className="flex-1 bg-slate-50 py-10 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full space-y-8">
      {/* Title */}
      <div className="space-y-2 text-center md:text-left">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 flex items-center justify-center md:justify-start gap-2">
          <Compass className="w-8 h-8 text-indigo-600" />
          VIN & Rego Decoder
        </h1>
        <p className="text-slate-500 text-sm max-w-xl">
          Instantly retrieve detailed vehicle specs from an Australian registration plate or 17-digit VIN.
        </p>
      </div>

      {/* Lookup Card */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Enter VIN (e.g. MHR123456...) or Rego (e.g. TXL999)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch("")}
              className="w-full pl-4 pr-10 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 bg-slate-50/50 text-sm font-semibold uppercase tracking-wider placeholder:normal-case placeholder:font-normal placeholder:tracking-normal"
            />
            <Search className="w-5 h-5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
          <button
            onClick={() => handleSearch("")}
            disabled={loading || !searchQuery.trim()}
            className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm transition-all disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>Decode Vehicle</span>
          </button>
        </div>

        {/* Demo Fast Clicks */}
        <div className="space-y-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
            Click a demo vehicle to try:
          </span>
          <div className="flex flex-wrap gap-2">
            {MOCK_VEHICLES.map((v) => (
              <button
                key={v.id}
                onClick={() => selectDemoVehicle(v)}
                className="px-3 py-1.5 rounded-lg border border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/20 text-slate-700 hover:text-indigo-600 font-medium text-xs transition-all cursor-pointer text-left"
              >
                <strong>{v.make} {v.model}</strong> ({v.rego_number})
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Loading State Animation */}
      {loading && (
        <div className="bg-slate-900 text-indigo-400 font-mono text-xs rounded-xl p-5 border border-slate-800 shadow-inner space-y-2">
          <div className="flex items-center gap-2 mb-3">
            <Loader2 className="w-4 h-4 animate-spin text-indigo-500" />
            <span className="text-white font-semibold">Apex Decoding Engine running...</span>
          </div>
          {loadingSteps.map((step, i) => (
            <div key={i} className="flex items-center gap-2 animate-fade-in">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
              <span>{step}</span>
            </div>
          ))}
        </div>
      )}

      {/* Decoded Spec sheet */}
      {searched && vehicle && (
        <div className="bg-white rounded-2xl border-2 border-indigo-600/20 overflow-hidden shadow-md animate-fade-in">
          {/* Header */}
          <div className="bg-indigo-900 text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-indigo-300">
                Decoded Vehicle Spec Sheet
              </span>
              <h2 className="text-2xl font-bold mt-1">
                {vehicle.year} {vehicle.make} {vehicle.model}
              </h2>
              <p className="text-xs text-indigo-200 mt-1 font-mono tracking-wider">
                VIN: {vehicle.vin || "N/A"} | Rego: {vehicle.rego_number || "N/A"}
              </p>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 self-start sm:self-center">
              Active Match
            </span>
          </div>

          {/* Grid Details */}
          <div className="p-6 grid sm:grid-cols-2 gap-y-4 gap-x-8 border-b border-slate-100 bg-slate-50/30">
            {[
              { label: "Manufacturer Make", value: vehicle.make },
              { label: "Model Family", value: vehicle.model },
              { label: "Year of Manufacture", value: vehicle.year },
              { label: "Engine Code & Configuration", value: vehicle.engine || "Unknown" },
              { label: "Transmission Type", value: vehicle.transmission || "Unknown" },
              { label: "Body Type", value: vehicle.body_type || "Unknown" },
              { label: "Trim Variant", value: vehicle.variant || "Unknown" },
            ].map((spec, i) => (
              <div key={i} className="flex items-center justify-between border-b border-slate-100 pb-2 text-xs">
                <span className="font-medium text-slate-500">{spec.label}</span>
                <span className="font-bold text-slate-900 text-right">{spec.value}</span>
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="p-4 bg-slate-50 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-end gap-3">
            <Link
              href={`/compatibility?vehicle_id=${vehicle.id}`}
              className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs shadow-sm transition-all"
            >
              <Wrench className="w-4 h-4 text-indigo-600" />
              Check Part Compatibility
            </Link>
            <Link
              href={`/request-quote?vehicle_id=${vehicle.id}`}
              className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-sm transition-all"
            >
              <FileText className="w-4 h-4 text-emerald-400" />
              Request Parts Quotation
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      )}

      {/* No results */}
      {searched && !vehicle && (
        <div className="bg-amber-50 border border-amber-200 text-amber-900 rounded-xl p-5 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="font-bold text-sm">Vehicle Identification Failed</h4>
            <p className="text-xs text-amber-700 leading-normal">
              We could not locate records for <strong className="uppercase font-mono">"{searchQuery}"</strong> in our databases. Please verify the registration number or VIN code and try again.
            </p>
          </div>
        </div>
      )}

      {/* Info helper */}
      <div className="bg-slate-100 rounded-xl p-4 flex items-start gap-2.5 border border-slate-200/50">
        <Info className="w-4.5 h-4.5 text-slate-400 shrink-0 mt-0.5" />
        <p className="text-[11px] text-slate-500 leading-normal">
          Australia VIN code requirements specify a standard 17-digit format containing letters and numbers (excluding I, O, Q). Vehicle lookup connects with the central vehicle databases for precise variant classification.
        </p>
      </div>
    </div>
  );
}
