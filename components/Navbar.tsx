"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Compass, Shield, User, LayoutDashboard, Wrench, FileText, CheckCircle2, Sun, Moon, LogOut, Loader2, GitMerge } from "lucide-react";
import { useTheme } from "@/lib/ThemeContext";
import { API_ENDPOINTS, apiUrl } from "@/lib/api";

type AuthUser = {
  id: number;
  name: string;
  email: string;
  phone?: string | null;
  status: string;
};

export default function Navbar() {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const [authUser, setAuthUser] = useState<AuthUser | null>(null);
  const [authRoles, setAuthRoles] = useState<string[]>([]);
  const [logoutLoading, setLogoutLoading] = useState(false);

  const isSeller = pathname.startsWith("/seller");
  const isAdmin = pathname.startsWith("/admin");
  const isInternal = isSeller || isAdmin;

  const isDark = theme === "dark";
  const normalizedRoles = authRoles.map((role) => role.toLowerCase());
  const canAccessAdmin = normalizedRoles.includes("admin") || normalizedRoles.includes("super_admin");
  const canAccessSeller = normalizedRoles.includes("seller_staff");

  const loadAuthUser = () => {
    const storedUser = localStorage.getItem("auth_user");
    const storedRoles = localStorage.getItem("auth_roles");
    const token = localStorage.getItem("auth_token");

    if (!storedUser || !token) {
      setAuthUser(null);
      setAuthRoles([]);
      return;
    }

    try {
      setAuthUser(JSON.parse(storedUser) as AuthUser);
      setAuthRoles(storedRoles ? JSON.parse(storedRoles) : []);
    } catch {
      setAuthUser(null);
      setAuthRoles([]);
    }
  };

  const clearAuthSession = () => {
    localStorage.removeItem("auth_token");
    localStorage.removeItem("auth_user");
    localStorage.removeItem("auth_roles");
    setAuthUser(null);
    setAuthRoles([]);
    window.dispatchEvent(new Event("auth-changed"));
  };

  const handleLogout = async () => {
    const token = localStorage.getItem("auth_token");

    setLogoutLoading(true);

    try {
      if (token) {
        await fetch(apiUrl(API_ENDPOINTS.auth.logout), {
          method: "POST",
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        });
      }
    } finally {
      clearAuthSession();
      setLogoutLoading(false);
      router.push("/login");
    }
  };

  useEffect(() => {
    loadAuthUser();

    const handleAuthChange = () => loadAuthUser();
    window.addEventListener("auth-changed", handleAuthChange);
    window.addEventListener("storage", handleAuthChange);

    return () => {
      window.removeEventListener("auth-changed", handleAuthChange);
      window.removeEventListener("storage", handleAuthChange);
    };
  }, []);

  return (
    <header
      className={`w-full sticky top-0 z-50 transition-all border-b ${
        isInternal
          ? isDark
            ? "bg-brand-dark/90 text-white border-brand-dark-border"
            : "bg-white text-slate-800 border-slate-200 shadow-sm"
          : isDark
            ? "bg-[#050813]/90 backdrop-blur-md text-white border-[#151D30]"
            : "bg-white/90 backdrop-blur-md text-slate-800 border-slate-200 shadow-sm"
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
                : isDark
                  ? "bg-[#0A1224] border border-[#00E5FF]/50 shadow-[0_0_12px_rgba(0,229,255,0.2)] text-[#00E5FF]"
                  : "bg-slate-900"
            }`}
          >
            Ω
          </div>
          <Link href="/" className="font-semibold text-lg tracking-tight">
            <span className={!isInternal && isDark ? "text-white" : ""}>Apex</span>
            <span className={isInternal ? (isDark ? "text-brand-teal-500" : "text-indigo-600") : isDark ? "text-[#00A8CC]" : "text-indigo-600"}>Parts</span>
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
            {[
              { href: "/vin-lookup",    label: "VIN Lookup",    icon: Compass,    active: pathname === "/vin-lookup" },
              { href: "/compatibility", label: "Compatibility",  icon: Wrench,     active: pathname === "/compatibility" },
              { href: "/interchange",   label: "Interchange",    icon: GitMerge,   active: pathname === "/interchange" },
              { href: "/request-quote", label: "Request Quote",  icon: FileText,   active: pathname === "/request-quote" },
              { href: "/quotes",        label: "Track Quotes",   icon: CheckCircle2, active: pathname.startsWith("/quotes") },
            ].map(({ href, label, icon: Icon, active }) => (
              <Link
                key={href}
                href={href}
                className={`transition-colors flex items-center gap-1.5 ${
                  active
                    ? "text-[#00A8CC] font-semibold"
                    : isDark
                      ? "text-[#8690A6] hover:text-[#00A8CC]"
                      : "text-slate-600 hover:text-[#00A8CC]"
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </Link>
            ))}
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

              {isSeller && canAccessAdmin && (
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
                onClick={authUser ? handleLogout : () => router.push("/")}
                disabled={logoutLoading}
                className={`flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-bold transition-colors shadow-sm cursor-pointer ${
                  isDark
                    ? "bg-white text-brand-dark hover:bg-slate-100"
                    : "bg-slate-900 text-white hover:bg-slate-800"
                }`}
              >
                {logoutLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : authUser ? <LogOut className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
                {authUser ? "Logout" : "Customer View"}
              </button>
            </>
          ) : (
            <>
              {/* Theme toggle for public pages */}
              <button
                onClick={toggleTheme}
                aria-label="Toggle theme"
                className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                  isDark
                    ? "bg-white/5 border-[#1E2943] hover:bg-white/10 text-slate-300"
                    : "bg-slate-100 border-slate-200 hover:bg-slate-200 text-slate-600"
                }`}
              >
                {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
              </button>

              {authUser ? (
                <button
                  onClick={handleLogout}
                  disabled={logoutLoading}
                  className={`text-xs font-bold transition-colors px-2.5 py-1.5 rounded-lg flex items-center gap-1.5 disabled:opacity-60 ${isDark ? "text-[#8690A6] hover:text-white" : "text-slate-600 hover:text-slate-950"}`}
                >
                  {logoutLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <LogOut className="w-3.5 h-3.5" />}
                  Logout
                </button>
              ) : (
                <Link
                  href="/login"
                  className={`text-xs font-bold transition-colors px-2.5 py-1.5 rounded-lg ${isDark ? "text-[#8690A6] hover:text-white" : "text-slate-600 hover:text-slate-950"}`}
                >
                  Sign In
                </Link>
              )}
              {authUser && canAccessAdmin && (
                <button
                  onClick={() => router.push("/admin/pricing-rules")}
                  className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-bold bg-brand-dark text-white border border-transparent hover:bg-slate-800 transition-all shadow-sm cursor-pointer hover:shadow-md hover:-translate-y-0.5"
                >
                  <Shield className="w-3.5 h-3.5 text-brand-teal-500" />
                  Admin Workspace
                </button>
              )}
              {authUser && !canAccessAdmin && canAccessSeller && (
                <button
                  onClick={() => router.push("/seller/dashboard")}
                  className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-bold bg-brand-dark text-white border border-transparent hover:bg-slate-800 transition-all shadow-sm cursor-pointer hover:shadow-md hover:-translate-y-0.5"
                >
                  <LayoutDashboard className="w-3.5 h-3.5 text-brand-teal-500" />
                  Seller Workspace
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </header>
  );
}
