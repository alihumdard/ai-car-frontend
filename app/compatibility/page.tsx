"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

import {
  Wrench,
  Search,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Loader2,
  ArrowRight,
  Info,
  Car,
} from "lucide-react";
import {
  checkCompatibility,
  MOCK_VEHICLES,
  MOCK_PARTS_COMPATIBILITY,
} from "@/lib/mockDatabase";

const CIRCUIT = `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z' fill='%232DE0F4' fill-opacity='0.4'/%3E%3C/g%3E%3C/svg%3E")`;

function CompatibilityContent() {
  const searchParams = useSearchParams();

  const [selectedVehicleId, setSelectedVehicleId] = useState("");
  const [partQuery, setPartQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [result, setResult] = useState<{
    status: "compatible" | "incompatible" | "review_required";
    part: any;
  } | null>(null);

  useEffect(() => {
    const id = searchParams?.get("vehicle_id");
    if (id) setSelectedVehicleId(id);
  }, [searchParams]);

  const handleCheck = () => {
    if (!selectedVehicleId || !partQuery.trim()) return;
    setLoading(true);
    setSearched(false);
    setResult(null);
    setTimeout(() => {
      setResult(checkCompatibility(Number(selectedVehicleId), partQuery));
      setLoading(false);
      setSearched(true);
    }, 1200);
  };

  const activeVehicle = MOCK_VEHICLES.find((v) => v.id === Number(selectedVehicleId));

  return (
    <div className="flex-1 flex flex-col">

      {/* ── Dark header ── */}
      <div className="bg-[#050813] border-b border-[#151D30] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: CIRCUIT }} />
        <div className="absolute inset-0 bg-gradient-to-br from-[#00E5FF]/[0.03] to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10">
          <div className="flex items-center gap-4">
            <div className="w-[46px] h-[46px] rounded-[12px] bg-[#0A1224] border border-[#00E5FF]/50 flex items-center justify-center text-[#00E5FF] shadow-[0_0_14px_rgba(0,229,255,0.25)]">
              <Wrench className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-[24px] font-bold text-white tracking-tight">Part Fitment Compatibility</h1>
              <p className="text-[13px] text-[#8690A6] mt-0.5 font-medium">
                Validate fitment compatibility before purchasing to guarantee parts match your vehicle specifications.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Content ── */}
      <div className="public-shell flex-1">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">

          {/* Form card */}
          <div className="public-panel rounded-[16px] p-7 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Vehicle select */}
              <div className="space-y-2">
                <label className="public-label block">Step 1: Select Vehicle</label>
                <div className="relative">
                  <Car className="absolute left-4 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-[#718096] pointer-events-none" strokeWidth={2} />
                  <select
                    value={selectedVehicleId}
                    onChange={(e) => setSelectedVehicleId(e.target.value)}
                    className="public-field w-full pl-11 pr-10 py-3.5 rounded-xl text-[14px] font-medium appearance-none cursor-pointer"
                  >
                    <option value="">— Choose a Vehicle —</option>
                    {MOCK_VEHICLES.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.year} {v.make} {v.model} ({v.rego_number})
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-[#718096] text-xs">▼</div>
                </div>
                {activeVehicle && (
                  <div className="public-muted-panel rounded-xl p-3.5 text-xs space-y-1">
                    <div className="font-bold public-title">{activeVehicle.make} {activeVehicle.model}</div>
                    <div className="public-copy">Engine: {activeVehicle.engine}</div>
                    <div className="public-copy font-mono text-[10px]">VIN: {activeVehicle.vin}</div>
                  </div>
                )}
              </div>

              {/* Part input */}
              <div className="space-y-2">
                <label className="public-label block">Step 2: Enter Part Details</label>
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-[#718096] pointer-events-none" strokeWidth={2} />
                  <input
                    type="text"
                    placeholder="Enter Part # (e.g. DB1482) or description"
                    value={partQuery}
                    onChange={(e) => setPartQuery(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleCheck()}
                    className="public-field w-full pl-11 pr-4 py-3.5 rounded-xl text-[14px] font-medium uppercase tracking-wider placeholder:normal-case placeholder:font-normal placeholder:tracking-normal"
                  />
                </div>
                <div className="space-y-1 pt-1">
                  <span className="public-label block text-[10px]">Popular parts (click to test):</span>
                  <div className="flex flex-wrap gap-1.5">
                    {MOCK_PARTS_COMPATIBILITY.slice(0, 4).map((p) => (
                      <button
                        key={p.part_number}
                        onClick={() => setPartQuery(p.part_number)}
                        className="px-2.5 py-1 rounded-lg border public-secondary-btn text-[11px] font-bold transition-all cursor-pointer hover:border-[#00E5FF]/40 hover:text-[#00A8CC]"
                      >
                        {p.part_number} ({p.name})
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-[var(--dashboard-border)] pt-5 flex justify-end">
              <button
                onClick={handleCheck}
                disabled={loading || !selectedVehicleId || !partQuery.trim()}
                className="public-primary-btn w-full md:w-auto px-8 py-3.5 rounded-xl text-white font-bold text-[14px] flex items-center justify-center gap-2 disabled:opacity-50 relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#3B76F6_0%,_transparent_60%)] opacity-40 group-hover:opacity-70 transition-opacity" />
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin relative z-10 text-[#00E5FF]" />
                ) : (
                  <Wrench className="w-4 h-4 relative z-10 text-[#00E5FF]" />
                )}
                <span className="relative z-10">Verify Fitment Compatibility</span>
              </button>
            </div>
          </div>

          {/* Results */}
          {searched && result && activeVehicle && (
            <div className="animate-fade-in space-y-0">
              {result.status === "compatible" && (
                <div className="public-panel rounded-[16px] overflow-hidden border-[1.5px] border-emerald-500/30">
                  <div className="bg-emerald-900/30 border-b border-emerald-500/20 p-5 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-400 block">Fitment Verified</span>
                      <h3 className="text-[18px] font-bold public-title">Part DB-{result.part?.part_number} is Compatible</h3>
                    </div>
                  </div>
                  <div className="p-5 space-y-4">
                    <p className="text-[13px] public-copy leading-relaxed">
                      Fitment checks complete. This part perfectly matches the chassis specs, engine displacement, and model
                      variants of the{" "}
                      <strong className="public-title">
                        {activeVehicle.year} {activeVehicle.make} {activeVehicle.model}
                      </strong>.
                    </p>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="text-[12px] font-semibold public-copy">
                        Matched OEM Code: {result.part?.oem_number || "Direct"}
                      </span>
                      <Link
                        href={`/request-quote?vehicle_id=${activeVehicle.id}&part_name=${result.part?.name}&part_number=${result.part?.part_number}`}
                        className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-white text-[12px] font-bold relative overflow-hidden group border border-[#1A3673]"
                      >
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#1F4299_0%,_#050814_100%)]" />
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#3B76F6_0%,_transparent_60%)] opacity-40 group-hover:opacity-70 transition-opacity" />
                        <span className="relative z-10">Request Pricing</span>
                        <ArrowRight className="w-3.5 h-3.5 relative z-10" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}

              {result.status === "incompatible" && (
                <div className="public-panel rounded-[16px] overflow-hidden border-[1.5px] border-rose-500/30">
                  <div className="bg-rose-900/20 border-b border-rose-500/20 p-5 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-rose-500/20 border border-rose-500/30 flex items-center justify-center text-rose-400 shrink-0">
                      <XCircle className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-rose-400 block">Fitment Failed</span>
                      <h3 className="text-[18px] font-bold public-title">Incompatible Part Detected</h3>
                    </div>
                  </div>
                  <div className="p-5">
                    <p className="text-[13px] public-copy leading-relaxed">
                      Warning! Part{" "}
                      <strong className="uppercase font-mono">"{partQuery}"</strong> does not fit a{" "}
                      <strong className="public-title">
                        {activeVehicle.year} {activeVehicle.make} {activeVehicle.model}
                      </strong>.
                      Incorrect fitment can lead to installation failure, leakage, or product damage.
                    </p>
                  </div>
                </div>
              )}

              {result.status === "review_required" && (
                <div className="public-panel rounded-[16px] overflow-hidden border-[1.5px] border-amber-500/30">
                  <div className="bg-amber-900/20 border-b border-amber-500/20 p-5 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                      <AlertTriangle className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-amber-400 block">Specialist Review Required</span>
                      <h3 className="text-[18px] font-bold public-title">Fitment Result Uncertain</h3>
                    </div>
                  </div>
                  <div className="p-5 space-y-4">
                    <p className="text-[13px] public-copy leading-relaxed">
                      We could not locate this specific part fitment rule within our automatic database matrices.
                      This is typical for specialized components or aftermarket modifications.
                    </p>
                    <div className="flex justify-end">
                      <Link
                        href={`/request-quote?vehicle_id=${activeVehicle.id}&part_name=${partQuery}&part_number=${partQuery}`}
                        className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-white text-[12px] font-bold relative overflow-hidden group border border-[#1A3673]"
                      >
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#1F4299_0%,_#050814_100%)]" />
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#3B76F6_0%,_transparent_60%)] opacity-40 group-hover:opacity-70 transition-opacity" />
                        <span className="relative z-10">Submit for Manual Review</span>
                        <ArrowRight className="w-3.5 h-3.5 relative z-10" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Helper */}
          <div className="public-muted-panel rounded-xl p-4 flex items-start gap-2.5">
            <Info className="w-4 h-4 text-[#718096] shrink-0 mt-0.5" />
            <p className="text-[11px] public-copy leading-normal">
              Fitment checkers query indexed database tables aligning original equipment manufacturer (OEM) part numbers
              against model chassis structures. In the event of aftermarket modifications, fitment matrices should be
              verified manually.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PartCompatibility() {
  return (
    <Suspense
      fallback={
        <div className="flex-1 flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-[#00A8CC]" />
        </div>
      }
    >
      <CompatibilityContent />
    </Suspense>
  );
}
