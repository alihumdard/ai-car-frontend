"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Compass, Shield, User, LayoutDashboard, Wrench, FileText, CheckCircle2, Sun, Moon } from "lucide-react";
import { useTheme } from "@/lib/ThemeContext";

export default function Navbar() {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();

  const isSeller = pathname.startsWith("/seller");
  const isAdmin = pathname.startsWith("/admin");
  const isInternal = isSeller || isAdmin;

  const isDark = theme === "dark";

  return (
    <header
      className={`w-full sticky top-0 z-50 transition-all border-b ${
        isInternal
          ? isDark
            ? "bg-brand-dark/90 text-white border-brand-dark-border"
            : "bg-white text-slate-800 border-slate-200 shadow-sm"
          : "bg-white/80 backdrop-blur-md text-slate-800 border-slate-200"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div
            className={`w-9 h-9 rounded-lg flex items-center justify-center font-bold tracking-tight text-white ${
              isInternal
                ? isDark
                  ? "bg-gradient-to-tr from-brand-teal-500 to-indigo-600 shadow-[0_0_15px_rgba(6,182,212,0.4)]"
                  : "bg-gradient-to-tr from-indigo-600 to-indigo-800 shadow-md"
                : "bg-slate-900"
            }`}
          >
            Ω
          </div>
          <Link href="/" className="font-semibold text-lg tracking-tight">
            <span>Apex</span>
            <span className={isInternal ? (isDark ? "text-brand-teal-500" : "text-indigo-600") : "text-indigo-600"}>Parts</span>
            {isInternal && (
              <span className={`ml-1.5 px-1.5 py-0.5 text-xs uppercase font-bold tracking-wider rounded border ${
                isDark 
                  ? "bg-brand-teal-500/20 text-brand-teal-500 border-brand-teal-500/30" 
                  : "bg-indigo-50 text-indigo-600 border-indigo-100"
              }`}>
                Staff
              </span>
            )}
          </Link>
        </div>

        {/* Desktop Public Navigation */}
        {!isInternal && (
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link
              href="/vin-lookup"
              className={`transition-colors hover:text-indigo-600 flex items-center gap-1.5 ${
                pathname === "/vin-lookup" ? "text-indigo-600 font-semibold" : "text-slate-600"
              }`}
            >
              <Compass className="w-4 h-4" />
              VIN Lookup
            </Link>
            <Link
              href="/compatibility"
              className={`transition-colors hover:text-indigo-600 flex items-center gap-1.5 ${
                pathname === "/compatibility" ? "text-indigo-600 font-semibold" : "text-slate-600"
              }`}
            >
              <Wrench className="w-4 h-4" />
              Compatibility Check
            </Link>
            <Link
              href="/request-quote"
              className={`transition-colors hover:text-indigo-600 flex items-center gap-1.5 ${
                pathname === "/request-quote" ? "text-indigo-600 font-semibold" : "text-slate-600"
              }`}
            >
              <FileText className="w-4 h-4" />
              Request Quote
            </Link>
            <Link
              href="/quotes"
              className={`transition-colors hover:text-indigo-600 flex items-center gap-1.5 ${
                pathname.startsWith("/quotes") ? "text-indigo-600 font-semibold" : "text-slate-600"
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              Track Quotes
            </Link>
          </nav>
        )}

        {/* View Switcher / Action buttons */}
        <div className="flex items-center gap-3">
          {isInternal ? (
            <>
              {/* Light/Dark Toggle Icon Button */}
              <button
                onClick={toggleTheme}
                aria-label="Toggle theme"
                className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                  isDark
                    ? "bg-white/5 border-white/10 hover:bg-white/10 text-slate-300"
                    : "bg-slate-100 border-slate-200 hover:bg-slate-200 text-slate-600"
                }`}
              >
                {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
              </button>

              {isSeller && (
                <Link
                  href="/admin/pricing-rules"
                  className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                    isDark
                      ? "bg-white/5 border-white/10 hover:bg-white/10 text-slate-300"
                      : "bg-slate-100 border-slate-200 hover:bg-slate-200 text-slate-700"
                  }`}
                >
                  <Shield className="w-3.5 h-3.5" />
                  Admin Config
                </Link>
              )}
              {isAdmin && (
                <Link
                  href="/seller/dashboard"
                  className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                    isDark
                      ? "bg-white/5 border-white/10 hover:bg-white/10 text-slate-300"
                      : "bg-slate-100 border-slate-200 hover:bg-slate-200 text-slate-700"
                  }`}
                >
                  <LayoutDashboard className="w-3.5 h-3.5" />
                  Seller Dashboard
                </Link>
              )}
              <button
                onClick={() => router.push("/")}
                className={`flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-bold transition-colors shadow-sm cursor-pointer ${
                  isDark
                    ? "bg-white text-brand-dark hover:bg-slate-100"
                    : "bg-slate-900 text-white hover:bg-slate-800"
                }`}
              >
                <User className="w-3.5 h-3.5" />
                Customer View
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="text-xs font-bold text-slate-600 hover:text-slate-950 transition-colors px-2.5 py-1.5 rounded-lg"
              >
                Sign In
              </Link>
              <button
                onClick={() => router.push("/seller/dashboard")}
                className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-bold bg-brand-dark text-white border border-transparent hover:bg-slate-800 transition-all shadow-sm cursor-pointer hover:shadow-md hover:-translate-y-0.5"
              >
                <LayoutDashboard className="w-3.5 h-3.5 text-brand-teal-500" />
                Seller Workspace
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
