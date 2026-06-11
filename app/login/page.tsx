"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { 
  Mail, 
  Lock, 
  ArrowRight, 
  Cpu, 
  UserCheck, 
  ShieldCheck, 
  ShieldAlert,
  Loader2 
} from "lucide-react";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      // Determine role from email input (simulating backend database check)
      const emailLower = email.toLowerCase().trim();
      if (emailLower.includes("admin")) {
        router.push("/admin/pricing-rules");
      } else if (emailLower.includes("seller") || emailLower.includes("staff")) {
        router.push("/seller/dashboard");
      } else {
        router.push("/");
      }
    }, 1200);
  };

  return (
    <div className="flex-1 min-h-[calc(100vh-4rem)] flex flex-col md:flex-row bg-slate-50">
      {/* Left Column: Visual branding sidebar */}
      <div className="w-full md:w-5/12 bg-brand-dark text-slate-300 p-8 lg:p-12 flex flex-col justify-between relative overflow-hidden border-r border-brand-dark-border">
        {/* Glow backdrop */}
        <div className="absolute inset-0 bg-gradient-to-tr from-brand-teal-500/10 to-indigo-600/15 blur-3xl pointer-events-none"></div>

        <div className="relative z-10 space-y-4">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-brand-teal-500 to-indigo-600 flex items-center justify-center text-white font-bold text-lg shadow-[0_0_15px_rgba(6,182,212,0.4)]">
            Ω
          </div>
          <h2 className="text-2xl font-black text-white leading-tight">
            Apex Parts Internal Workspace
          </h2>
          <p className="text-xs text-slate-400 leading-normal max-w-sm">
            Access parts inventories, vehicle decoding lookup services, and AI pricing recommendations.
          </p>
        </div>

        {/* Highlight notes */}
        <div className="relative z-10 space-y-4 pt-12 md:pt-0">
          <div className="flex items-start gap-3 text-xs">
            <UserCheck className="w-4.5 h-4.5 text-brand-teal-500 shrink-0 mt-0.5" />
            <div>
              <strong className="text-white block font-bold">Parts Sellers Workspace</strong>
              <span className="text-slate-400 block text-[11px] mt-0.5">Price customer quotes using real-time supplier cost signal algorithms.</span>
            </div>
          </div>
          <div className="flex items-start gap-3 text-xs">
            <ShieldCheck className="w-4.5 h-4.5 text-brand-teal-500 shrink-0 mt-0.5" />
            <div>
              <strong className="text-white block font-bold">Administration Tools</strong>
              <span className="text-slate-400 block text-[11px] mt-0.5">Customize default margin guidelines and configure third-party API keys.</span>
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="relative z-10 text-[10px] text-slate-600 pt-8 md:pt-0 font-mono">
          System Secure Gateway • SSL 256-Bit
        </div>
      </div>

      {/* Right Column: Interactive Login Form */}
      <div className="w-full md:w-7/12 flex items-center justify-center p-8 lg:p-16">
        <div className="w-full max-w-md space-y-8 bg-white border border-slate-200/80 rounded-2xl p-6 lg:p-8 shadow-sm">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold text-slate-900">Sign In</h1>
            <p className="text-xs text-slate-400">Enter credentials to enter your role-specific dashboard.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            {/* Backend Simulation Role Help Box */}
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-[10px] leading-normal text-slate-500 font-semibold space-y-1">
              <span className="font-bold text-slate-700 block uppercase tracking-wider text-[8px]">Simulated Backend Role Access:</span>
              <ul className="list-disc pl-3.5 space-y-0.5 text-slate-500 font-medium">
                <li>Enter <code className="font-mono text-indigo-600 bg-slate-100 px-1 rounded font-bold">admin@company.com</code> for Admin Config Workspace</li>
                <li>Enter <code className="font-mono text-indigo-600 bg-slate-100 px-1 rounded font-bold">seller@company.com</code> for Seller CRM Workspace</li>
                <li>Enter any other email address for standard Customer Portal</li>
              </ul>
            </div>

            {/* Email Field */}
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block">
                Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  placeholder="name@company.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-950/10 focus:border-slate-950 bg-slate-50/50 text-xs font-semibold"
                />
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block">
                  Password
                </label>
                <Link
                  href="/login"
                  className="text-[10px] text-indigo-600 hover:text-indigo-700 font-bold"
                >
                  Forgot Password?
                </Link>
              </div>
              <div className="relative">
                <input
                  type="password"
                  placeholder="••••••••"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-950/10 focus:border-slate-950 bg-slate-50/50 text-xs font-semibold"
                />
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-slate-950 hover:bg-slate-800 text-white font-bold text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md disabled:opacity-50"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin text-white" />
              ) : (
                <ShieldCheck className="w-4 h-4 text-brand-teal-500" />
              )}
              <span>Launch Dashboard Session</span>
            </button>
          </form>

          <div className="border-t border-slate-100 pt-4 text-center text-xs font-medium text-slate-500">
            Don't have an account?{" "}
            <Link
              href="/register"
              className="text-indigo-600 hover:text-indigo-700 font-bold"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
