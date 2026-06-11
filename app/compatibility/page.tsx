"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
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
  Car
} from "lucide-react";
import { 
  checkCompatibility, 
  MOCK_VEHICLES, 
  MOCK_PARTS_COMPATIBILITY,
  Vehicle 
} from "@/lib/mockDatabase";

// Separate main logic into a component to use search params correctly with Next.js Suspense
function CompatibilityCheckerContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [selectedVehicleId, setSelectedVehicleId] = useState<string>("");
  const [partQuery, setPartQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [result, setResult] = useState<{
    status: 'compatible' | 'incompatible' | 'review_required';
    part: any;
  } | null>(null);

  // Pre-fill if vehicle_id param is present
  useEffect(() => {
    const vehicleId = searchParams?.get("vehicle_id");
    if (vehicleId) {
      setSelectedVehicleId(vehicleId);
    }
  }, [searchParams]);

  const handleCheck = () => {
    if (!selectedVehicleId || !partQuery.trim()) return;

    setLoading(true);
    setSearched(false);
    setResult(null);

    // Simulate fitment check query
    setTimeout(() => {
      const res = checkCompatibility(Number(selectedVehicleId), partQuery);
      setResult(res);
      setLoading(false);
      setSearched(true);
    }, 1200);
  };

  const activeVehicle = MOCK_VEHICLES.find(v => v.id === Number(selectedVehicleId));

  return (
    <div className="space-y-8">
      {/* Title */}
      <div className="space-y-2 text-center md:text-left">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 flex items-center justify-center md:justify-start gap-2">
          <Wrench className="w-8 h-8 text-cyan-600" />
          Part Fitment Compatibility
        </h1>
        <p className="text-slate-500 text-sm max-w-xl">
          Validate fitment compatibility before purchasing to guarantee parts match your vehicle specifications.
        </p>
      </div>

      {/* Main Form Box */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
            Step 1: Select Vehicle
          </label>
          <div className="relative">
            <select
              value={selectedVehicleId}
              onChange={(e) => setSelectedVehicleId(e.target.value)}
              className="w-full pl-10 pr-3 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-600 bg-slate-50/50 text-sm font-semibold appearance-none cursor-pointer"
            >
              <option value="">-- Choose a Vehicle --</option>
              {MOCK_VEHICLES.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.year} {v.make} {v.model} ({v.rego_number})
                </option>
              ))}
            </select>
            <Car className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
              ▼
            </div>
          </div>
          {activeVehicle && (
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
              <div className="font-bold text-slate-700">{activeVehicle.make} {activeVehicle.model}</div>
              <div className="text-slate-500 font-medium">Engine: {activeVehicle.engine}</div>
              <div className="text-slate-500 font-medium font-mono text-[10px]">VIN: {activeVehicle.vin}</div>
            </div>
          )}
        </div>

        <div className="space-y-4">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
            Step 2: Enter Part Details
          </label>
          <div className="relative">
            <input
              type="text"
              placeholder="Enter Part # (e.g. DB1482) or description"
              value={partQuery}
              onChange={(e) => setPartQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleCheck()}
              className="w-full pl-10 pr-3 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-600 bg-slate-50/50 text-sm font-semibold uppercase tracking-wider placeholder:normal-case placeholder:font-normal placeholder:tracking-normal"
            />
            <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Quick catalog chips */}
          <div className="space-y-1">
            <span className="text-[10px] text-slate-400 block font-bold uppercase tracking-wider">
              Popular database parts (Click to test):
            </span>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {MOCK_PARTS_COMPATIBILITY.slice(0, 4).map((p) => (
                <button
                  key={p.part_number}
                  onClick={() => setPartQuery(p.part_number)}
                  className="px-2.5 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] font-bold border border-slate-200 transition-colors cursor-pointer"
                >
                  {p.part_number} ({p.name})
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="md:col-span-2 border-t border-slate-100 pt-4 flex justify-end">
          <button
            onClick={handleCheck}
            disabled={loading || !selectedVehicleId || !partQuery.trim()}
            className="w-full md:w-auto px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm transition-all disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin text-cyan-400" />
            ) : (
              <Wrench className="w-4 h-4 text-cyan-400" />
            )}
            <span>Verify Fitment Compatibility</span>
          </button>
        </div>
      </div>

      {/* Result Cards */}
      {searched && result && activeVehicle && (
        <div className="animate-fade-in">
          {result.status === "compatible" && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 shrink-0 shadow-sm border border-emerald-200">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-600">
                    Fitment Verified
                  </span>
                  <h3 className="text-xl font-bold text-emerald-950">
                    Part DB-{result.part?.part_number} is Compatible
                  </h3>
                </div>
              </div>
              <p className="text-xs text-emerald-800 leading-relaxed max-w-xl">
                Fitment checks are complete. This part perfectly matches the chassis specs, engine displacement, and model variants of the <strong>{activeVehicle.year} {activeVehicle.make} {activeVehicle.model}</strong>.
              </p>
              <div className="border-t border-emerald-200 pt-3 flex flex-wrap items-center justify-between text-xs font-semibold text-emerald-900 gap-2">
                <span>Matched OEM Code: {result.part?.oem_number || "Direct"}</span>
                <Link
                  href={`/request-quote?vehicle_id=${activeVehicle.id}&part_name=${result.part?.name}&part_number=${result.part?.part_number}`}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-600 text-white text-[11px] hover:bg-emerald-700 transition-colors"
                >
                  Request Pricing
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          )}

          {result.status === "incompatible" && (
            <div className="bg-rose-50 border border-rose-200 rounded-2xl p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-rose-100 flex items-center justify-center text-rose-600 shrink-0 shadow-sm border border-rose-200">
                  <XCircle className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-rose-600">
                    Fitment Failed
                  </span>
                  <h3 className="text-xl font-bold text-rose-950">
                    Incompatible Part Detected
                  </h3>
                </div>
              </div>
              <p className="text-xs text-rose-800 leading-relaxed max-w-xl">
                Warning! Part number <strong className="uppercase font-mono">"{partQuery}"</strong> does not fit a <strong>{activeVehicle.year} {activeVehicle.make} {activeVehicle.model}</strong>. Incorrect fitment can lead to installation failure, leakage, or product damage.
              </p>
              <div className="border-t border-rose-200 pt-3 text-xs font-semibold text-rose-950">
                <span>Recommendation: Check our alternative parts or request a manual catalog verification check from staff.</span>
              </div>
            </div>
          )}

          {result.status === "review_required" && (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 shrink-0 shadow-sm border border-amber-200">
                  <AlertTriangle className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-amber-600">
                    Specialist Review Required
                  </span>
                  <h3 className="text-xl font-bold text-amber-950">
                    Fitment Result Uncertain
                  </h3>
                </div>
              </div>
              <p className="text-xs text-amber-800 leading-relaxed max-w-xl">
                We could not locate this specific part fitment rule within our automatic database matrices. This is typical for specialized components or aftermarket modifications.
              </p>
              <div className="border-t border-amber-200 pt-3 flex flex-wrap items-center justify-between text-xs font-semibold text-amber-900 gap-2">
                <span>Recommended: Let a parts specialist locate the correct fitment for you.</span>
                <Link
                  href={`/request-quote?vehicle_id=${activeVehicle.id}&part_name=${partQuery}&part_number=${partQuery}`}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-amber-600 text-white text-[11px] hover:bg-amber-700 transition-colors"
                >
                  Submit for Manual Review
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Helper Box */}
      <div className="bg-slate-100 rounded-xl p-4 flex items-start gap-2.5 border border-slate-200/50">
        <Info className="w-4.5 h-4.5 text-slate-400 shrink-0 mt-0.5" />
        <p className="text-[11px] text-slate-500 leading-normal">
          Fitment checkers query indexed database tables aligning original equipment manufacturer (OEM) part numbers against model chassis structures. In the event of aftermarket modifications, fitment matrices should be verified manually.
        </p>
      </div>
    </div>
  );
}

export default function PartCompatibility() {
  return (
    <div className="flex-1 bg-slate-50 py-10 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full">
      <Suspense fallback={
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-slate-400" />
        </div>
      }>
        <CompatibilityCheckerContent />
      </Suspense>
    </div>
  );
}
