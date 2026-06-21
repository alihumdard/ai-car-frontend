"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  GitMerge,
  Search,
  ArrowRight,
  Info,
  Loader2,
  AlertTriangle,
  CheckCircle2,
  Tag,
  RefreshCw,
  FileText,
} from "lucide-react";
import { authFetch } from "@/lib/authFetch";
import { API_ENDPOINTS } from "@/lib/api";

const CIRCUIT = `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z' fill='%232DE0F4' fill-opacity='0.4'/%3E%3C/g%3E%3C/svg%3E")`;

type Interchange = {
  id: number;
  type: string;
  brand: string | null;
  old_part_number: string | null;
  new_part_number: string | null;
  interchange_part_number: string | null;
  notes: string | null;
};

const TYPE_CONFIG: Record<string, { label: string; color: string; border: string; bg: string }> = {
  replacement:  { label: "Direct Replacement", color: "text-emerald-400",  border: "border-emerald-500/30", bg: "bg-emerald-900/20" },
  supersession: { label: "Superseded Part",    color: "text-amber-400",    border: "border-amber-500/30",   bg: "bg-amber-900/20"   },
  interchange:  { label: "Interchange",         color: "text-[#00A8CC]",    border: "border-[#00E5FF]/25",   bg: "bg-[#050813]"      },
  alternative:  { label: "Alternative Part",    color: "text-indigo-400",   border: "border-indigo-500/30",  bg: "bg-indigo-900/20"  },
};

const SAMPLE_PARTS = ["DB1482", "WA1234", "GFE101", "ADM512"];

function InterchangeContent() {
  const searchParams = useSearchParams();
  const [partNumber, setPartNumber] = useState(searchParams?.get("part_number") ?? "");
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [found, setFound] = useState(false);
  const [interchanges, setInterchanges] = useState<Interchange[]>([]);
  const [queriedPart, setQueriedPart] = useState("");
  const [error, setError] = useState("");

  const handleLookup = async (pn?: string) => {
    const target = (pn ?? partNumber).trim().toUpperCase();
    if (!target) return;

    setPartNumber(target);
    setLoading(true);
    setSearched(false);
    setError("");
    setInterchanges([]);

    try {
      const res = await authFetch(`${API_ENDPOINTS.customer.interchange}?part_number=${encodeURIComponent(target)}`);
      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Lookup failed. Please try again.");
      } else {
        setFound(data.found);
        setInterchanges(data.interchanges ?? []);
        setQueriedPart(data.part_number ?? target);
      }
      setSearched(true);
    } catch {
      setError("Could not reach the server.");
      setSearched(true);
    } finally {
      setLoading(false);
    }
  };

  const getAlternativeNumber = (item: Interchange, queried: string): string => {
    // Return the part number that is NOT the one we searched for
    const candidates = [
      item.old_part_number,
      item.new_part_number,
      item.interchange_part_number,
    ].filter(Boolean) as string[];

    const alt = candidates.find((c) => c !== queried);
    return alt ?? candidates[0] ?? "N/A";
  };

  return (
    <div className="flex-1 flex flex-col">
      {/* Dark header */}
      <div className="bg-[#050813] border-b border-[#151D30] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: CIRCUIT }} />
        <div className="absolute inset-0 bg-gradient-to-br from-[#00E5FF]/[0.03] to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10">
          <div className="flex items-center gap-4">
            <div className="w-[46px] h-[46px] rounded-[12px] bg-[#0A1224] border border-[#00E5FF]/50 flex items-center justify-center text-[#00E5FF] shadow-[0_0_14px_rgba(0,229,255,0.25)]">
              <GitMerge className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-[24px] font-bold text-white tracking-tight">Part Interchange Lookup</h1>
              <p className="text-[13px] text-[#8690A6] mt-0.5 font-medium">
                Find replacement, superseded, and cross-reference part numbers from OEM and aftermarket catalogs.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="public-shell flex-1">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">

          {/* Search panel */}
          <div className="public-panel rounded-[16px] p-7 space-y-6">
            <div className="space-y-2">
              <label className="public-label block">Part Number / OEM Code</label>
              <div className="flex flex-col md:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-[#718096]" strokeWidth={2} />
                  <input
                    type="text"
                    placeholder="Enter part number (e.g. DB1482)"
                    value={partNumber}
                    onChange={(e) => setPartNumber(e.target.value.toUpperCase())}
                    onKeyDown={(e) => e.key === "Enter" && handleLookup()}
                    className="public-field w-full pl-11 pr-4 py-3.5 rounded-xl text-[14px] font-bold font-mono tracking-wider uppercase placeholder:normal-case placeholder:font-normal placeholder:tracking-normal"
                  />
                </div>
                <button
                  onClick={() => handleLookup()}
                  disabled={loading || !partNumber.trim()}
                  className="public-primary-btn px-7 py-3.5 rounded-xl text-white font-bold text-[14px] flex items-center justify-center gap-2 disabled:opacity-50 transition-all relative overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#3B76F6_0%,_transparent_60%)] opacity-40 group-hover:opacity-70 transition-opacity" />
                  {loading ? (
                    <Loader2 className="w-4 h-4 animate-spin relative z-10" />
                  ) : (
                    <GitMerge className="w-4 h-4 relative z-10" />
                  )}
                  <span className="relative z-10">Find Interchanges</span>
                </button>
              </div>
            </div>

            <div className="space-y-2 pt-1">
              <span className="public-label block">Sample part numbers to try:</span>
              <div className="flex flex-wrap gap-2">
                {SAMPLE_PARTS.map((p) => (
                  <button
                    key={p}
                    onClick={() => handleLookup(p)}
                    className="px-3 py-1.5 rounded-lg border public-secondary-btn text-[12px] font-bold font-mono transition-all hover:border-[#00E5FF]/40 hover:text-[#00A8CC] cursor-pointer"
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Loading animation */}
          {loading && (
            <div className="bg-[#050813] text-[#00A8CC] font-mono text-xs rounded-[16px] p-6 border border-[#1E2943] shadow-inner space-y-2">
              <div className="flex items-center gap-2 mb-3 border-b border-[#1E2943] pb-3">
                <Loader2 className="w-4 h-4 animate-spin text-[#00E5FF]" />
                <span className="text-white font-semibold text-[13px]">Querying interchange catalog...</span>
              </div>
              <div className="flex items-center gap-2 animate-fade-in">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>Scanning OEM part number index...</span>
              </div>
              <div className="flex items-center gap-2 animate-fade-in">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>Cross-referencing supersession chains...</span>
              </div>
            </div>
          )}

          {/* Error */}
          {searched && error && (
            <div className="public-panel rounded-[16px] p-5 flex items-start gap-3 border border-rose-500/20">
              <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
              <p className="text-[13px] public-copy">{error}</p>
            </div>
          )}

          {/* No results */}
          {searched && !error && !found && (
            <div className="public-panel rounded-[16px] p-8 flex flex-col items-center text-center gap-4 border border-amber-500/20">
              <div className="w-14 h-14 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                <AlertTriangle className="w-7 h-7 text-amber-400" />
              </div>
              <div className="space-y-1">
                <h3 className="font-bold public-title text-[15px]">No Interchange Records Found</h3>
                <p className="text-[12px] public-copy max-w-sm">
                  Part number <strong className="font-mono text-[#00A8CC]">{queriedPart}</strong> is not listed in our current interchange catalog.
                  This may be a brand-new part with no known alternatives, or it may not yet be in our database.
                </p>
              </div>
              <Link
                href={`/request-quote?part_number=${queriedPart}`}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-white text-[12px] font-bold relative overflow-hidden group border border-[#1A3673]"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#1F4299_0%,_#050814_100%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#3B76F6_0%,_transparent_60%)] opacity-40 group-hover:opacity-70 transition-opacity" />
                <FileText className="w-3.5 h-3.5 relative z-10 text-[#00E5FF]" />
                <span className="relative z-10">Request Manual Research</span>
              </Link>
            </div>
          )}

          {/* Results */}
          {searched && !error && found && interchanges.length > 0 && (
            <div className="space-y-5 animate-fade-in">
              {/* Result header */}
              <div className="public-panel rounded-[16px] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-[1.5px] border-[#00E5FF]/10">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#00A8CC] block">
                    Interchange Analysis Complete
                  </span>
                  <h2 className="text-[18px] font-bold public-title mt-1">
                    Part: <span className="font-mono text-[#00E5FF]">{queriedPart}</span>
                  </h2>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] public-copy font-semibold">
                    {interchanges.length} interchange{interchanges.length !== 1 ? "s" : ""} found
                  </span>
                  <button
                    onClick={() => handleLookup()}
                    className="p-2 rounded-lg border public-secondary-btn text-[#718096] hover:text-[#00A8CC] transition-colors cursor-pointer"
                    title="Re-run lookup"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Interchange cards */}
              <div className="grid sm:grid-cols-2 gap-4">
                {interchanges.map((item) => {
                  const cfg = TYPE_CONFIG[item.type] ?? TYPE_CONFIG.interchange;
                  const altNumber = getAlternativeNumber(item, queriedPart);
                  return (
                    <div
                      key={item.id}
                      className={`public-panel rounded-[16px] overflow-hidden border-[1.5px] ${cfg.border} hover:shadow-xl transition-all`}
                    >
                      <div className={`${cfg.bg} border-b border-current/10 px-5 py-3.5 flex items-center justify-between`} style={{ borderColor: "rgba(255,255,255,0.06)" }}>
                        <div className="flex items-center gap-2">
                          <Tag className={`w-4 h-4 ${cfg.color}`} />
                          <span className={`text-[11px] font-extrabold uppercase tracking-wider ${cfg.color}`}>
                            {cfg.label}
                          </span>
                        </div>
                        {item.brand && (
                          <span className="text-[10px] public-copy font-semibold uppercase tracking-wider">
                            {item.brand}
                          </span>
                        )}
                      </div>

                      <div className="p-5 space-y-4">
                        {/* Part numbers */}
                        <div className="grid grid-cols-2 gap-3">
                          {item.old_part_number && (
                            <div className="space-y-1">
                              <span className="text-[9px] text-[#718096] uppercase font-bold tracking-wider block">Old Number</span>
                              <span className={`text-[14px] font-black font-mono ${item.old_part_number === queriedPart ? "text-[#00E5FF]" : "public-title"}`}>
                                {item.old_part_number}
                              </span>
                            </div>
                          )}
                          {item.new_part_number && (
                            <div className="space-y-1">
                              <span className="text-[9px] text-[#718096] uppercase font-bold tracking-wider block">Replacement</span>
                              <span className={`text-[14px] font-black font-mono ${item.new_part_number === queriedPart ? "text-[#00E5FF]" : "public-title"}`}>
                                {item.new_part_number}
                              </span>
                            </div>
                          )}
                          {item.interchange_part_number && (
                            <div className="space-y-1">
                              <span className="text-[9px] text-[#718096] uppercase font-bold tracking-wider block">Interchange #</span>
                              <span className={`text-[14px] font-black font-mono ${item.interchange_part_number === queriedPart ? "text-[#00E5FF]" : "public-title"}`}>
                                {item.interchange_part_number}
                              </span>
                            </div>
                          )}
                        </div>

                        {item.notes && (
                          <p className="text-[11px] public-copy leading-normal border-t border-[var(--dashboard-border)] pt-3">
                            {item.notes}
                          </p>
                        )}

                        {/* Quick action */}
                        <div className="border-t border-[var(--dashboard-border)] pt-3 flex gap-2">
                          <Link
                            href={`/compatibility?part_number=${altNumber}`}
                            className="flex-1 flex items-center justify-center gap-1 py-2 rounded-xl border public-secondary-btn text-[11px] font-bold transition-all hover:border-[#00E5FF]/40 hover:text-[#00A8CC]"
                          >
                            Check Fitment
                          </Link>
                          <Link
                            href={`/request-quote?part_number=${altNumber}`}
                            className="flex-1 flex items-center justify-center gap-1 py-2 rounded-xl text-white text-[11px] font-bold relative overflow-hidden group border border-[#1A3673]"
                          >
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#1F4299_0%,_#050814_100%)]" />
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#3B76F6_0%,_transparent_60%)] opacity-40 group-hover:opacity-70 transition-opacity" />
                            <span className="relative z-10">Request Quote</span>
                            <ArrowRight className="w-3 h-3 relative z-10" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Info footer */}
          <div className="public-muted-panel rounded-xl p-4 flex items-start gap-2.5">
            <Info className="w-4 h-4 text-[#718096] shrink-0 mt-0.5" />
            <p className="text-[11px] public-copy leading-normal">
              Part interchange data is sourced from OEM supersession chains and aftermarket cross-reference catalogs.
              A <strong>Replacement</strong> is a direct fit. A <strong>Supersession</strong> means the original part has been discontinued
              and replaced with the listed number. Always verify fitment before purchasing.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PartInterchangePage() {
  return (
    <Suspense
      fallback={
        <div className="flex-1 flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-[#00A8CC]" />
        </div>
      }
    >
      <InterchangeContent />
    </Suspense>
  );
}
