"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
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
  Image as ImageIcon
} from "lucide-react";
import { createQuote, MOCK_VEHICLES, Vehicle } from "@/lib/mockDatabase";

function RequestQuoteContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Form Fields
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [selectedVehicleId, setSelectedVehicleId] = useState("");
  const [partName, setPartName] = useState("");
  const [partNumber, setPartNumber] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState("");
  
  // Image states
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [analyzingImage, setAnalyzingImage] = useState(false);
  const [analysisLogs, setAnalysisLogs] = useState<string[]>([]);
  const [aiDetectedPart, setAiDetectedPart] = useState<string | null>(null);

  // Submission States
  const [submitting, setSubmitting] = useState(false);
  const [successQuote, setSuccessQuote] = useState<any>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Pre-fill query parameters
  useEffect(() => {
    const vId = searchParams?.get("vehicle_id");
    const pName = searchParams?.get("part_name");
    const pNum = searchParams?.get("part_number");

    if (vId) setSelectedVehicleId(vId);
    if (pName) setPartName(pName);
    if (pNum) setPartNumber(pNum);
  }, [searchParams]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    processImage(file);
  };

  const processImage = (file: File) => {
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
    setAnalyzingImage(true);
    setAiDetectedPart(null);
    setAnalysisLogs([]);

    const logs = [
      "Image uploaded to security container...",
      "Analyzing visual shape & contours...",
      "Running YOLO object classification model...",
      "Matching feature vectors against OEM parts indexes..."
    ];

    logs.forEach((log, idx) => {
      setTimeout(() => {
        setAnalysisLogs(prev => [...prev, log]);
      }, (idx + 1) * 500);
    });

    setTimeout(() => {
      // Determine match based on file name or generic fallback
      const nameLower = file.name.toLowerCase();
      let detected = "Brake Pads";
      if (nameLower.includes("filter")) detected = "Air Filter";
      if (nameLower.includes("spark") || nameLower.includes("plug")) detected = "Spark Plug";
      if (nameLower.includes("shock") || nameLower.includes("strut")) detected = "Suspension Strut";
      
      setAiDetectedPart(detected);
      setPartName(detected);
      if (detected === "Brake Pads") {
        setPartNumber("DB1482"); // Default match
      } else if (detected === "Air Filter") {
        setPartNumber("WA1234");
      }
      setAnalyzingImage(false);
    }, 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerEmail || !partName) return;

    setSubmitting(true);

    setTimeout(() => {
      const quote = createQuote({
        customer_name: customerName,
        customer_email: customerEmail,
        customer_phone: customerPhone,
        vehicle_id: selectedVehicleId ? Number(selectedVehicleId) : undefined,
        part_name: partName,
        part_number: partNumber,
        quantity: quantity,
        image_url: imagePreview || undefined,
        notes: notes
      });

      setSuccessQuote(quote);
      setSubmitting(false);
    }, 1500);
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processImage(file);
    }
  };

  if (successQuote) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200/80 p-8 shadow-md text-center space-y-6 max-w-lg mx-auto animate-fade-in my-10">
        <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 mx-auto shadow-sm border border-emerald-200">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-600 block">
            Quote Requested Successfully
          </span>
          <h2 className="text-2xl font-bold text-slate-900">Reference: {successQuote.quote_number}</h2>
          <p className="text-slate-500 text-xs leading-normal max-w-sm mx-auto">
            Your parts request has been loaded into our system. An internal pricing specialist is evaluating the request and will apply pricing soon.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 text-xs text-left grid grid-cols-2 gap-2 text-slate-600">
          <div>Customer: <strong className="text-slate-900">{successQuote.customer_name}</strong></div>
          <div>Status: <strong className="text-indigo-600 capitalize">{successQuote.status}</strong></div>
          <div className="col-span-2">Part: <strong className="text-slate-900">{successQuote.items[0]?.part_name}</strong></div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            onClick={() => {
              setSuccessQuote(null);
              setCustomerName("");
              setCustomerEmail("");
              setCustomerPhone("");
              setSelectedVehicleId("");
              setPartName("");
              setPartNumber("");
              setQuantity(1);
              setNotes("");
              setImageFile(null);
              setImagePreview(null);
            }}
            className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
          >
            Create Another Quote
          </button>
          <Link
            href={`/quotes/${successQuote.id}`}
            className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 text-white hover:bg-slate-800 text-xs font-bold transition-colors shadow-sm"
          >
            Track Quote Status
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-3 gap-8 items-start my-4">
      {/* Form Area */}
      <form onSubmit={handleSubmit} className="md:col-span-2 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-6">
        <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
          <div className="w-10 h-10 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shrink-0">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">Request Parts Quotation</h2>
            <p className="text-slate-400 text-xs">Fill details for visual and structural quoting review.</p>
          </div>
        </div>

        {/* Customer info */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            1. Customer Contact Details
          </h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Full Name *"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 bg-slate-50/50 text-xs font-semibold"
              />
              <User className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
            </div>
            <div className="relative">
              <input
                type="email"
                placeholder="Email Address *"
                required
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 bg-slate-50/50 text-xs font-semibold"
              />
              <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
            </div>
            <div className="relative sm:col-span-2">
              <input
                type="tel"
                placeholder="Phone Number"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 bg-slate-50/50 text-xs font-semibold"
              />
              <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
            </div>
          </div>
        </div>

        {/* Vehicle selector */}
        <div className="space-y-4 pt-2">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            2. Selected Vehicle
          </h3>
          <div className="relative">
            <select
              value={selectedVehicleId}
              onChange={(e) => setSelectedVehicleId(e.target.value)}
              className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 bg-slate-50/50 text-xs font-semibold appearance-none cursor-pointer"
            >
              <option value="">-- Optional: Link a Vehicle --</option>
              {MOCK_VEHICLES.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.year} {v.make} {v.model} ({v.rego_number})
                </option>
              ))}
            </select>
            <Car className="w-4 h-4 text-slate-400 absolute left-3 top-3.5 pointer-events-none" />
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
              ▼
            </div>
          </div>
        </div>

        {/* Part specification fields */}
        <div className="space-y-4 pt-2">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            3. Part Specifications
          </h3>
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <input
                type="text"
                placeholder="Part Name or Description *"
                required
                value={partName}
                onChange={(e) => setPartName(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 bg-slate-50/50 text-xs font-semibold"
              />
            </div>
            <div>
              <input
                type="number"
                min={1}
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 bg-slate-50/50 text-xs font-semibold"
              />
            </div>
            <div className="sm:col-span-3">
              <input
                type="text"
                placeholder="Part Number or OEM code (Optional)"
                value={partNumber}
                onChange={(e) => setPartNumber(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 bg-slate-50/50 text-xs font-semibold uppercase placeholder:normal-case"
              />
            </div>
            <div className="sm:col-span-3">
              <textarea
                placeholder="Special instructions or notes for the specialist"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 bg-slate-50/50 text-xs font-semibold"
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm transition-all disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
        >
          {submitting ? (
            <Loader2 className="w-4 h-4 animate-spin text-emerald-400" />
          ) : (
            <FileText className="w-4 h-4 text-emerald-400" />
          )}
          <span>Submit Quote Request</span>
        </button>
      </form>

      {/* AI Image Scan column */}
      <div className="space-y-6">
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-indigo-950">
            <Cpu className="w-5 h-5 text-indigo-600" />
            <h3 className="font-bold text-sm">Image Recognition Portal</h3>
          </div>
          <p className="text-slate-500 text-xs leading-normal">
            Upload a photo of your part. Our computer vision engine identifies the visual parameters, classifications, and fills specifications automatically.
          </p>

          {/* Upload Drop Zone */}
          <div
            onDragOver={onDragOver}
            onDrop={onDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all flex flex-col items-center justify-center gap-2 ${
              imagePreview 
                ? "bg-slate-50 border-indigo-400/40" 
                : "bg-slate-50/50 border-slate-300 hover:border-indigo-400/60"
            }`}
          >
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              onChange={handleImageChange}
              className="hidden"
            />

            {imagePreview ? (
              <div className="relative w-full aspect-video rounded-lg overflow-hidden border border-slate-200 bg-black">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={imagePreview}
                  alt="Uploaded part preview"
                  className="w-full h-full object-contain"
                />
              </div>
            ) : (
              <>
                <UploadCloud className="w-8 h-8 text-slate-400" />
                <span className="text-xs font-semibold text-slate-700">Drag & drop photo here</span>
                <span className="text-[10px] text-slate-400">or click to browse local files</span>
              </>
            )}
          </div>

          {imagePreview && (
            <button
              onClick={() => {
                setImageFile(null);
                setImagePreview(null);
                setAiDetectedPart(null);
              }}
              className="w-full py-1.5 rounded-lg border border-slate-200 text-[10px] font-bold text-slate-500 hover:bg-slate-50 cursor-pointer"
            >
              Clear Uploaded Photo
            </button>
          )}
        </div>

        {/* AI Scanner Console Log */}
        {analyzingImage && (
          <div className="bg-slate-900 text-indigo-400 font-mono text-[10px] rounded-xl p-5 border border-slate-800 shadow-inner space-y-2 animate-pulse-slow">
            <div className="flex items-center gap-2 mb-2 text-white font-semibold text-xs border-b border-slate-800 pb-1.5">
              <Loader2 className="w-3.5 h-3.5 animate-spin text-indigo-400" />
              <span>YOLO Image Scan Active</span>
            </div>
            {analysisLogs.map((log, i) => (
              <div key={i} className="flex items-start gap-1.5">
                <span className="text-emerald-500">✔</span>
                <span>{log}</span>
              </div>
            ))}
          </div>
        )}

        {/* AI Scan Success feedback */}
        {!analyzingImage && aiDetectedPart && (
          <div className="bg-indigo-50 border-2 border-indigo-500/20 rounded-2xl p-5 shadow-sm space-y-3 animate-fade-in">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-indigo-100 flex items-center justify-center text-indigo-600 border border-indigo-200">
                <ImageIcon className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[9px] uppercase font-bold tracking-widest text-indigo-500 block">
                  AI Image Match Found
                </span>
                <h4 className="text-sm font-extrabold text-indigo-950">
                  Detected: {aiDetectedPart}
                </h4>
              </div>
            </div>
            <p className="text-[11px] text-indigo-700 leading-normal">
              Confidence score: <strong>94%</strong>. Filled in part descriptor and preset code compatibility.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function RequestQuote() {
  return (
    <div className="flex-1 bg-slate-50 py-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full space-y-6">
      <div className="space-y-2 text-center md:text-left">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
          Request Quote
        </h1>
        <p className="text-slate-500 text-sm max-w-xl">
          Submit details for visual and structural parts review. Upload pictures to utilize computer vision classification.
        </p>
      </div>

      <Suspense fallback={
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-slate-400" />
        </div>
      }>
        <RequestQuoteContent />
      </Suspense>
    </div>
  );
}
