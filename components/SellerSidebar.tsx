"use client";

import LinkElement from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import {
  LayoutDashboard,
  FileText,
  DollarSign,
  BarChart3,
  Sliders,
  Users,
  AlertCircle
} from "lucide-react";
import { getQuotes } from "@/lib/mockDatabase";
import { useTheme } from "@/lib/ThemeContext";
import { getAuthRoles } from "@/lib/authFetch";

export default function SellerSidebar() {
  const pathname = usePathname() || "/";
  const { theme } = useTheme();
  const [pendingCount, setPendingCount] = useState(0);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const roles = getAuthRoles();
    setIsAdmin(roles.includes("admin") || roles.includes("superadmin"));
  }, []);

  const isDark = theme === "dark";

  // Sync pending quotes count
  useEffect(() => {
    const updateCount = () => {
      const quotes = getQuotes();
      const count = quotes.filter(q => q.status === "pending" || q.status === "in_review").length;
      setPendingCount(count);
    };

    updateCount();
    const timer = setInterval(updateCount, 2000);
    return () => clearInterval(timer);
  }, []);

  const links = [
    {
      label: "Overview",
      href: "/seller/dashboard",
      icon: LayoutDashboard
    },
    {
      label: "Quote CRM",
      href: "/seller/quotes",
      icon: FileText,
      badge: pendingCount > 0 ? pendingCount : undefined
    },
    {
      label: "Manual Price Lookup",
      href: "/seller/price-lookup",
      icon: DollarSign
    },
    {
      label: "Reports & Analytics",
      href: "/seller/reports",
      icon: BarChart3
    }
  ];

  const adminLinks = [
    {
      label: "Pricing Rules & Config",
      href: "/admin/pricing-rules",
      icon: Sliders
    },
    {
      label: "Staff Management",
      href: "/admin/staff",
      icon: Users
    }
  ];

  return (
    <aside
      className={`w-64 flex flex-col h-[calc(100vh-4rem)] sticky top-16 select-none transition-colors border-r ${
        isDark
          ? "bg-brand-dark border-brand-dark-border text-slate-400"
          : "bg-white border-slate-200 text-slate-600"
      }`}
    >
      {/* Navigation */}
      <div className="flex-1 py-6 px-4 space-y-7 overflow-y-auto">
        <div>
          <h3 className={`px-3 text-xs font-bold uppercase tracking-wider mb-3 ${isDark ? "text-slate-500" : "text-slate-400"}`}>
            Seller Operations
          </h3>
          <ul className="space-y-1">
            {links.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href || pathname.startsWith(link.href + "/");
              return (
                <li key={link.href}>
                  <LinkElement
                    href={link.href}
                    className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      isActive
                        ? isDark
                          ? "bg-brand-teal-500/10 text-brand-teal-500 border border-brand-teal-500/25"
                          : "bg-indigo-50 text-indigo-600 border border-indigo-100/80"
                        : isDark
                        ? "hover:bg-white/5 hover:text-slate-200 border border-transparent"
                        : "hover:bg-slate-50 hover:text-slate-900 border border-transparent"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon
                        className={`w-4.5 h-4.5 ${
                          isActive
                            ? isDark
                              ? "text-brand-teal-500"
                              : "text-indigo-600"
                            : isDark
                            ? "text-slate-500"
                            : "text-slate-400"
                        }`}
                      />
                      <span>{link.label}</span>
                    </div>
                    {link.badge !== undefined && (
                      <span className={`flex h-5 min-w-[20px] px-1 items-center justify-center rounded-full text-[10px] font-bold shadow-sm ${
                        isDark 
                          ? "bg-brand-teal-500 text-brand-dark shadow-[0_0_8px_rgba(6,182,212,0.4)]" 
                          : "bg-indigo-600 text-white"
                      }`}>
                        {link.badge}
                      </span>
                    )}
                  </LinkElement>
                </li>
              );
            })}
          </ul>
        </div>

        {isAdmin && <div>
          <h3 className={`px-3 text-xs font-bold uppercase tracking-wider mb-3 ${isDark ? "text-slate-500" : "text-slate-400"}`}>
            Administration
          </h3>
          <ul className="space-y-1">
            {adminLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;
              return (
                <li key={link.href}>
                  <LinkElement
                    href={link.href}
                    className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      isActive
                        ? isDark
                          ? "bg-indigo-500/15 text-indigo-400 border border-indigo-500/30"
                          : "bg-indigo-50 text-indigo-600 border border-indigo-100"
                        : isDark
                        ? "hover:bg-white/5 hover:text-slate-200 border border-transparent"
                        : "hover:bg-slate-50 hover:text-slate-900 border border-transparent"
                    }`}
                  >
                    <Icon
                      className={`w-4.5 h-4.5 ${
                        isActive
                          ? isDark
                            ? "text-indigo-400"
                            : "text-indigo-600"
                          : isDark
                          ? "text-slate-500"
                          : "text-slate-400"
                      }`}
                    />
                    <span>{link.label}</span>
                  </LinkElement>
                </li>
              );
            })}
          </ul>
        </div>}
      </div>

      {/* Footer System Status */}
      <div
        className={`p-4 border-t text-xs flex items-center gap-2 justify-center transition-colors ${
          isDark
            ? "border-brand-dark-border bg-slate-900/30 text-slate-500"
            : "border-slate-200 bg-slate-50 text-slate-400"
        }`}
      >
        <AlertCircle className={`w-4.5 h-4.5 ${isDark ? "text-brand-teal-500" : "text-indigo-500"}`} />
        <span>AI Core Gateway:</span>
        <span className="font-semibold text-emerald-500 flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping inline-block"></span>
          Online
        </span>
      </div>
    </aside>
  );
}
