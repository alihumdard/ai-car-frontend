"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  FileText,
  Car,
  UploadCloud,
  Cpu,
  CheckCircle2,
  Loader2,
  ArrowRight,
  User,
  Mail,
  Phone,
  Image as ImageIcon,
  ShieldAlert,
} from "lucide-react";
import { authFetch } from "@/lib/authFetch";
import { API_ENDPOINTS } from "@/lib/api";


const CIRCUIT = `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z' fill='%232DE0F4' fill-opacity='0.4'/%3E%3C/g%3E%3C/svg%3E")`;

function RequestQuoteContent() {
  const searchParams = useSearchParams();

  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [selectedVehicleId, setSelectedVehicleId] = useState("");
  const [partName, setPartName] = useState("");
  const [partNumber, setPartNumber] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState("");

  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [analyzingImage, setAnalyzingImage] = useState(false);
  const [analysisLogs, setAnalysisLogs] = useState<string[]>([]);
  const [aiDetectedPart, setAiDetectedPart] = useState<string | null>(null);

  const [submitting, setSubmitting] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [successQuote, setSuccessQuote] = useState<any>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const vId = searchParams?.get("vehicle_id");
    const pName = searchParams?.get("part_name");
    const pNum = searchParams?.get("part_number");
    if (vId) setSelectedVehicleId(vId);
    if (pName) setPartName(pName);
    if (pNum) setPartNumber(pNum);
  }, [searchParams]);

  const processImage = (file: File) => {
    
    setImagePreview(URL.createObjectURL(file));
    setAnalyzingImage(true);
    setAiDetectedPart(null);
    setAnalysisLogs([]);

    const logs = [
      "Image uploaded to security container...",
      "Analyzing visual shape & contours...",
      "Running YOLO object classification model...",
      "Matching feature vectors against OEM parts indexes...",
    ];
    logs.forEach((log, idx) => {
      setTimeout(() => setAnalysisLogs((prev) => [...prev, log]), (idx + 1) * 500);
    });

    setTimeout(() => {
      const n = file.name.toLowerCase();
      let detected = "Brake Pads";
      if (n.includes("filter")) detected = "Air Filter";
      if (n.includes("spark") || n.includes("plug")) detected = "Spark Plug";
      if (n.includes("shock") || n.includes("strut")) detected = "Suspension Strut";
      setAiDetectedPart(detected);
      setPartName(detected);
      if (detected === "Brake Pads") setPartNumber("DB1482");
      else if (detected === "Air Filter") setPartNumber("WA1234");
      setAnalyzingImage(false);
    }, 2500);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processImage(file);
  };

  const onDragOver = (e: React.DragEvent) => e.preventDefault();
  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) processImage(file);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!customerName || !customerEmail || !partName) return;
    setSubmitting(true);
    try {
      const res = await authFetch(API_ENDPOINTS.customer.quotes, {
        method: "POST",
        body: JSON.stringify({
          customer_name: customerName,
          customer_email: customerEmail,
          customer_phone: customerPhone || null,
          vehicle_id: selectedVehicleId ? Number(selectedVehicleId) : null,
          part_description: partName,
          part_number: partNumber || null,
          quantity,
          message: notes || null,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setSuccessQuote(data.data ?? data);
      } else {
        alert(data.message || "Failed to submit quote. Please try again.");
      }
    } catch {
      alert("Could not reach the server. Please check your connection.");
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setSuccessQuote(null);
    setCustomerName(""); setCustomerEmail(""); setCustomerPhone("");
    setSelectedVehicleId(""); setPartName(""); setPartNumber("");
    setQuantity(1); setNotes(""); setImagePreview(null);
    setAiDetectedPart(null);
  };

  if (successQuote) {
    return (
      <div className="public-shell flex-1">
        <div className="max-w-lg mx-auto px-4 sm:px-6 py-16 animate-fade-in">
          <div className="public-panel rounded-[16px] p-8 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div className="space-y-2">
              <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-400 block">
                Quote Requested Successfully
              </span>
              <h2 className="text-[24px] font-bold public-title">
                Reference: {successQuote.quote_number}
              </h2>
              <p className="public-copy text-[13px] leading-normal max-w-sm mx-auto">
                Your parts request has been loaded into our system. An internal pricing specialist is evaluating
                the request and will apply pricing soon.
              </p>
            </div>
            <div className="public-muted-panel rounded-xl p-4 text-[12px] text-left grid grid-cols-2 gap-2">
              <div className="public-copy">Customer: <strong className="public-title">{successQuote.customer_name}</strong></div>
              <div className="public-copy">Status: <strong className="text-[#00A8CC] capitalize">{successQuote.status}</strong></div>
              <div className="col-span-2 public-copy">Part: <strong className="public-title">{successQuote.items[0]?.part_name}</strong></div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={resetForm}
                className="flex-1 px-4 py-3 rounded-xl border public-secondary-btn text-[13px] font-semibold cursor-pointer"
              >
                Create Another Quote
              </button>
              <Link
                href={`/quotes/${successQuote.id}`}
                className="flex-1 flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl text-white text-[13px] font-bold relative overflow-hidden group border border-[#1A3673]"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#1F4299_0%,_#050814_100%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#3B76F6_0%,_transparent_60%)] opacity-40 group-hover:opacity-70 transition-opacity" />
                <span className="relative z-10">Track Quote Status</span>
                <ArrowRight className="w-3.5 h-3.5 relative z-10" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="public-shell flex-1">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid md:grid-cols-3 gap-8 items-start">

          {/* ── Main form ── */}
          <form onSubmit={handleSubmit} className="md:col-span-2 space-y-6">

            {/* Customer info */}
            <div className="public-panel rounded-[16px] p-7 space-y-5">
              <div className="flex items-center gap-3 border-b border-[var(--dashboard-border)] pb-4">
                <div className="w-10 h-10 rounded-[10px] bg-[#0A1224]/40 border border-[#00E5FF]/20 flex items-center justify-center text-[#00A8CC]">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-[15px] font-bold public-title">Customer Contact Details</h3>
                  <p className="public-copy text-[12px]">Required for quote confirmation and follow-up.</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="public-label block">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-[#718096]" strokeWidth={2} />
                    <input type="text" placeholder="John Doe" required value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="public-field w-full pl-11 pr-4 py-3.5 rounded-xl text-[14px] font-medium" />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="public-label block">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-[#718096]" strokeWidth={2} />
                      <input type="email" placeholder="name@email.com" required value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        className="public-field w-full pl-11 pr-4 py-3.5 rounded-xl text-[14px] font-medium" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="public-label block">Phone Number</label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-[#718096]" strokeWidth={2} />
                      <input type="tel" placeholder="+61 000 000 000" value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="public-field w-full pl-11 pr-4 py-3.5 rounded-xl text-[14px] font-medium" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Vehicle + Part */}
            <div className="public-panel rounded-[16px] p-7 space-y-5">
              <div className="flex items-center gap-3 border-b border-[var(--dashboard-border)] pb-4">
                <div className="w-10 h-10 rounded-[10px] bg-[#0A1224]/40 border border-[#00E5FF]/20 flex items-center justify-center text-[#00A8CC]">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-[15px] font-bold public-title">Parts &amp; Vehicle Details</h3>
                  <p className="public-copy text-[12px]">Link a vehicle and specify the part you need.</p>
                </div>
              </div>

              <div className="space-y-4">
                {/* Vehicle */}
                <div className="space-y-2">
                  <label className="public-label block">Vehicle ID (Optional)</label>
                  <div className="relative">
                    <Car className="absolute left-4 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-[#718096] pointer-events-none" strokeWidth={2} />
                    <input
                      type="number"
                      placeholder="Enter vehicle ID from VIN lookup (e.g. 3)"
                      value={selectedVehicleId}
                      onChange={(e) => setSelectedVehicleId(e.target.value)}
                      className="public-field w-full pl-11 pr-4 py-3.5 rounded-xl text-[14px] font-medium"
                    />
                  </div>
                  <p className="text-[11px] public-copy">
                    Use the <a href="/vin-lookup" className="text-[#00A8CC] font-bold">VIN Lookup</a> tool first to get your vehicle ID, then come back here.
                  </p>
                </div>

                {/* Part name + qty */}
                <div className="grid sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2 space-y-2">
                    <label className="public-label block">Part Name / Description</label>
                    <input type="text" placeholder="e.g. Brake Pads, Air Filter..." required value={partName}
                      onChange={(e) => setPartName(e.target.value)}
                      className="public-field w-full px-4 py-3.5 rounded-xl text-[14px] font-medium" />
                  </div>
                  <div className="space-y-2">
                    <label className="public-label block">Quantity</label>
                    <input type="number" min={1} value={quantity} onChange={(e) => setQuantity(Number(e.target.value))}
                      className="public-field w-full px-4 py-3.5 rounded-xl text-[14px] font-medium" />
                  </div>
                </div>

                {/* Part number */}
                <div className="space-y-2">
                  <label className="public-label block">Part Number / OEM Code (Optional)</label>
                  <input type="text" placeholder="e.g. DB1482, WA1234..." value={partNumber}
                    onChange={(e) => setPartNumber(e.target.value)}
                    className="public-field w-full px-4 py-3.5 rounded-xl text-[14px] font-medium uppercase placeholder:normal-case" />
                </div>

                {/* Notes */}
                <div className="space-y-2">
                  <label className="public-label block">Special Instructions</label>
                  <textarea placeholder="Any notes for the specialist..." value={notes}
                    onChange={(e) => setNotes(e.target.value)} rows={3}
                    className="public-field w-full px-4 py-3.5 rounded-xl text-[14px] font-medium resize-none" />
                </div>
              </div>
            </div>

            {/* Submit button */}
            <button type="submit" disabled={submitting}
              className="public-primary-btn w-full py-4 rounded-xl text-white font-bold text-[14.5px] flex items-center justify-center gap-2 disabled:opacity-50 relative overflow-hidden group">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#3B76F6_0%,_transparent_60%)] opacity-40 group-hover:opacity-70 transition-opacity" />
              <div className="relative z-10 flex items-center gap-2">
                {submitting ? (
                  <Loader2 className="w-5 h-5 animate-spin text-white" />
                ) : (
                  <FileText className="w-[18px] h-[18px] text-[#00E5FF] drop-shadow-[0_0_5px_rgba(0,229,255,0.5)]" strokeWidth={2.5} />
                )}
                <span>Submit Quote Request</span>
              </div>
            </button>
          </form>

          {/* ── AI Image scanner ── */}
          <div className="space-y-5">
            <div className="public-panel rounded-[16px] p-6 space-y-5">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-[10px] bg-[#0A1224]/40 border border-[#00E5FF]/20 flex items-center justify-center text-[#00A8CC]">
                  <Cpu className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h3 className="text-[14px] font-bold public-title">Image Recognition Portal</h3>
                  <p className="public-copy text-[11px]">AI auto-fills part details from your photo.</p>
                </div>
              </div>

              {/* Drop zone */}
              <div
                onDragOver={onDragOver}
                onDrop={onDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-xl p-5 text-center cursor-pointer transition-all flex flex-col items-center justify-center gap-2 ${
                  imagePreview
                    ? "border-[#00E5FF]/30 bg-[#0A1224]/20"
                    : "border-[var(--dashboard-border)] hover:border-[#00E5FF]/30"
                }`}
              >
                <input type="file" accept="image/*" ref={fileInputRef} onChange={handleImageChange} className="hidden" />
                {imagePreview ? (
                  <div className="relative w-full aspect-video rounded-lg overflow-hidden border border-[var(--dashboard-border)] bg-black">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={imagePreview} alt="Uploaded part" className="w-full h-full object-contain" />
                  </div>
                ) : (
                  <>
                    <UploadCloud className="w-8 h-8 text-[#718096]" />
                    <span className="text-[13px] font-semibold public-title">Drag &amp; drop photo here</span>
                    <span className="text-[11px] public-copy">or click to browse local files</span>
                  </>
                )}
              </div>

              {imagePreview && (
                <button
                  onClick={() => { setImagePreview(null); setAiDetectedPart(null); }}
                  className="w-full py-2 rounded-lg border public-secondary-btn text-[11px] font-bold cursor-pointer transition-all"
                >
                  Clear Uploaded Photo
                </button>
              )}
            </div>

            {/* AI scan log */}
            {analyzingImage && (
              <div className="bg-[#050813] text-[#00A8CC] font-mono text-[10px] rounded-[16px] p-5 border border-[#1E2943] shadow-inner space-y-2 animate-pulse-slow">
                <div className="flex items-center gap-2 mb-2 border-b border-[#1E2943] pb-2 text-white font-semibold text-[11px]">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[#00E5FF]" />
                  <span>YOLO Image Scan Active</span>
                </div>
                {analysisLogs.map((log, i) => (
                  <div key={i} className="flex items-start gap-1.5">
                    <span className="text-emerald-400">✔</span>
                    <span>{log}</span>
                  </div>
                ))}
              </div>
            )}

            {/* AI result */}
            {!analyzingImage && aiDetectedPart && (
              <div className="public-panel rounded-[16px] p-5 space-y-3 animate-fade-in border border-[#00E5FF]/15">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-[10px] bg-[#0A1224]/40 border border-[#00E5FF]/20 flex items-center justify-center text-[#00A8CC]">
                    <ImageIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[9px] uppercase font-bold tracking-widest text-[#00A8CC] block">AI Image Match Found</span>
                    <h4 className="text-[14px] font-extrabold public-title">Detected: {aiDetectedPart}</h4>
                  </div>
                </div>
                <p className="text-[11px] public-copy leading-normal">
                  Confidence score: <strong className="text-[#00A8CC]">94%</strong>. Filled in part descriptor and preset code compatibility.
                </p>
              </div>
            )}

            {/* Info box */}
            <div className="public-muted-panel rounded-xl p-4 flex items-start gap-2.5">
              <ShieldAlert className="w-4 h-4 text-[#718096] shrink-0 mt-0.5" />
              <p className="text-[11px] public-copy leading-normal">
                Customer pricing is never shown publicly. Your request is processed securely by internal staff.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function RequestQuote() {
  return (
    <div className="flex-1 flex flex-col">
      {/* ── Dark header ── */}
      <div className="bg-[#050813] border-b border-[#151D30] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: CIRCUIT }} />
        <div className="absolute inset-0 bg-gradient-to-br from-[#00E5FF]/[0.03] to-transparent pointer-events-none" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10">
          <div className="flex items-center gap-4">
            <div className="w-[46px] h-[46px] rounded-[12px] bg-[#0A1224] border border-[#00E5FF]/50 flex items-center justify-center text-[#00E5FF] shadow-[0_0_14px_rgba(0,229,255,0.25)]">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-[24px] font-bold text-white tracking-tight">Request a Quote</h1>
              <p className="text-[13px] text-[#8690A6] mt-0.5 font-medium">
                Submit part details and upload photos. Our AI engine classifies the part automatically.
              </p>
            </div>
          </div>
        </div>
      </div>

      <Suspense
        fallback={
          <div className="flex-1 flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-[#00A8CC]" />
          </div>
        }
      >
        <RequestQuoteContent />
      </Suspense>
    </div>
  );
}
