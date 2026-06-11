"use client";

import SellerSidebar from "@/components/SellerSidebar";
import { useTheme } from "@/lib/ThemeContext";

export default function SellerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div
      className={`flex flex-1 min-h-[calc(100vh-4rem)] transition-colors ${
        isDark ? "bg-brand-dark text-slate-100" : "bg-slate-50 text-slate-800"
      }`}
    >
      <SellerSidebar />
      <main className="flex-1 p-6 lg:p-8 overflow-y-auto max-w-7xl mx-auto">
        {children}
      </main>
    </div>
  );
}
