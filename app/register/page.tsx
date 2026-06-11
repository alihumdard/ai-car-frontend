"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { 
  User, 
  Mail, 
  Lock, 
  ArrowRight, 
  Briefcase, 
  Loader2, 
  CheckCircle2,
  Wrench,
  Sparkles
} from "lucide-react";

export default function Register() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [company, setCompany] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => {
        router.push("/login");
      }, 1500);
    }, 1500);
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
            Join the Apex Parts Network
          </h2>
          <p className="text-xs text-slate-400 leading-normal max-w-sm">
            Whether you are sourcing parts for your fleet or selling as an accredited distributor, Apex Parts guarantees fitment compatibility.
          </p>
        </div>

        {/* Dynamic highlights */}
        <div className="relative z-10 space-y-5 pt-12 md:pt-0">
          <div className="flex items-start gap-3 text-xs">
            <Wrench className="w-4.5 h-4.5 text-brand-teal-500 shrink-0 mt-0.5" />
            <div>
              <strong className="text-white block font-bold">100% Fitment Guarantee</strong>
              <span className="text-slate-400 block text-[11px] mt-0.5">Automated NEVDIS registration lookup matching OEM fitment databases.</span>
            </div>
          </div>
          <div className="flex items-start gap-3 text-xs">
            <Sparkles className="w-4.5 h-4.5 text-brand-teal-500 shrink-0 mt-0.5" />
            <div>
              <strong className="text-white block font-bold">AI Quoting Automation</strong>
              <span className="text-slate-400 block text-[11px] mt-0.5">Submit photos to automatically decode serial codes and classify parts.</span>
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="relative z-10 text-[10px] text-slate-600 pt-8 md:pt-0 font-mono">
          System Secure Registration • SSL encrypted
        </div>
      </div>

      {/* Right Column: Register Form */}
      <div className="w-full md:w-7/12 flex items-center justify-center p-8 lg:p-16">
        <div className="w-full max-w-md space-y-6 bg-white border border-slate-200/80 rounded-2xl p-6 lg:p-8 shadow-sm">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold text-slate-900">Create Account</h1>
            <p className="text-xs text-slate-400">Register to get quotes or unlock staff pricing engines.</p>
          </div>

          {success ? (
            <div className="p-6 rounded-xl bg-emerald-50 border border-emerald-200 text-center space-y-3 animate-fade-in">
              <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
              <h4 className="font-bold text-emerald-950 text-sm">Account Registered!</h4>
              <p className="text-xs text-emerald-700 leading-normal">
                Registration successful. We are redirecting you to the sign-in page to launch your session...
              </p>
            </div>
          ) : (
            <form onSubmit={handleRegister} className="space-y-4">

              {/* Name */}
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block">
                  Full Name
                </label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Full name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-950/10 focus:border-slate-950 bg-slate-50/50 text-xs font-semibold"
                  />
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block">
                  Email Address
                </label>
                <div className="relative">
                  <input
                    type="email"
                    placeholder="name@domain.com"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-950/10 focus:border-slate-950 bg-slate-50/50 text-xs font-semibold"
                  />
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                </div>
              </div>

              {/* Company (Optional) */}
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block">
                  Company Name (Optional)
                </label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="e.g. Apex Repairs"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-950/10 focus:border-slate-950 bg-slate-50/50 text-xs font-semibold"
                  />
                  <Briefcase className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block">
                  Password
                </label>
                <div className="relative">
                  <input
                    type="password"
                    placeholder="••••••••"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-950/10 focus:border-slate-950 bg-slate-50/50 text-xs font-semibold"
                  />
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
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
                  <CheckCircle2 className="w-4 h-4 text-brand-teal-500" />
                )}
                <span>Register Apex Account</span>
              </button>
            </form>
          )}

          <div className="border-t border-slate-100 pt-4 text-center text-xs font-medium text-slate-500">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-indigo-600 hover:text-indigo-700 font-bold"
            >
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
