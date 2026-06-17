"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { API_ENDPOINTS, apiUrl } from "@/lib/api";
import { useTheme } from "@/lib/ThemeContext";
import {
  Mail,
  Lock,
  UserCheck,
  ShieldCheck,
  ShieldAlert,
  Loader2,
  User,
  Building,
} from "lucide-react";

type RegisterResponse = {
  message: string;
  token: string;
  user: {
    id: number;
    name: string;
    email: string;
    phone?: string | null;
    status?: string;
  };
  roles?: string[];
};

type ApiErrorResponse = {
  message?: string;
  errors?: Record<string, string[]>;
};

const CIRCUIT = `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z' fill='%232DE0F4' fill-opacity='0.4'/%3E%3C/g%3E%3C/svg%3E")`;
const NOISE = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

export default function Register() {
  const router = useRouter();
  const { theme } = useTheme();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getApiErrorMessage = (data: ApiErrorResponse) => {
    const firstValidationError = data.errors
      ? Object.values(data.errors).flat()[0]
      : undefined;
    return firstValidationError || data.message || "Unable to register. Please try again.";
  };

  const getRedirectPath = (roles: string[]) => {
    const normalizedRoles = roles.map((r) => r.toLowerCase());
    if (normalizedRoles.includes("admin") || normalizedRoles.includes("super_admin"))
      return "/admin/pricing-rules";
    if (normalizedRoles.includes("seller_staff")) return "/seller/dashboard";
    return "/";
  };

  useEffect(() => {
    const token = localStorage.getItem("auth_token");
    const storedRoles = localStorage.getItem("auth_roles");
    if (!token) return;
    try {
      router.replace(getRedirectPath(storedRoles ? JSON.parse(storedRoles) : []));
    } catch {
      router.replace("/");
    }
  }, [router]);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await fetch(apiUrl(API_ENDPOINTS.auth.register), {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fullName.trim(),
          email: email.trim(),
          company_name: companyName.trim() || null,
          password,
          password_confirmation: password,
          phone: null,
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(getApiErrorMessage(data));
      const registerData = data as RegisterResponse;
      const roles = registerData.roles || ["customer"];
      localStorage.setItem("auth_token", registerData.token);
      localStorage.setItem("auth_user", JSON.stringify(registerData.user));
      localStorage.setItem("auth_roles", JSON.stringify(roles));
      window.dispatchEvent(new Event("auth-changed"));
      router.push(getRedirectPath(roles));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to register. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const isDark = theme === "dark";

  return (
    <div className="flex-1 min-h-[calc(100vh-4rem)] public-shell font-sans flex items-center justify-center p-4 sm:p-6 md:p-8">
      {/* Main Floating Wrapper */}
      <div
        className="w-full max-w-[1215px] flex flex-col md:flex-row relative rounded-[16px] overflow-hidden shadow-2xl"
        style={{ border: `1px solid ${isDark ? "rgba(30,41,67,0.8)" : "rgba(255,255,255,0.6)"}` }}
      >
        {/* Right panel background */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ background: isDark ? "#0f172a" : "#CED4DF" }}
        >
          <div className="absolute inset-0 opacity-[0.06] mix-blend-overlay" style={{ backgroundImage: NOISE }} />
          <div
            className="absolute top-1/4 right-1/4 w-[500px] h-[500px] blur-[120px] rounded-full"
            style={{ background: isDark ? "rgba(6,182,212,0.08)" : "rgba(255,255,255,0.3)" }}
          />
        </div>

        {/* Left Column: Branding sidebar — always dark */}
        <div className="w-full md:w-[50%] bg-[#050813] p-8 lg:p-[47px] flex flex-col justify-between relative overflow-hidden z-10 border-r border-[#151D30]">
          <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: CIRCUIT }} />
          <div className="absolute inset-0 bg-gradient-to-br from-[#00E5FF]/[0.03] to-transparent pointer-events-none" />

          <div className="relative z-10">
            <div className="w-[52px] h-[52px] mb-8 rounded-[14px] bg-[#0A1224] border-[1.5px] border-[#00E5FF] flex items-center justify-center text-[#00E5FF] text-[24px] font-bold shadow-[0_0_20px_rgba(0,229,255,0.4),inset_0_0_15px_rgba(0,229,255,0.2)]">
              Ω
            </div>
            <h2 className="text-[32px] md:text-[36px] lg:text-[40px] font-bold text-white leading-[1.2] mb-4 tracking-tight drop-shadow-md">
              Join the Apex Parts Network
            </h2>
            <p className="text-[15px] text-[#8690A6] leading-relaxed max-w-[90%] mb-14 font-medium">
              Whether you are sourcing parts for your fleet or selling as an accredited distributor,
              Apex Parts guarantees fitment compatibility.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <UserCheck className="mt-0.5 w-[22px] h-[22px] text-[#00E5FF] drop-shadow-[0_0_8px_rgba(0,229,255,0.6)] shrink-0" strokeWidth={2} />
                <div>
                  <strong className="text-white block font-bold text-[15px] mb-1">100% Fitment Guarantee</strong>
                  <span className="text-[#8690A6] block text-[14px] leading-snug font-medium pr-4">
                    Automated NEVDIS registration lookup matching OEM fitment databases.
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <ShieldCheck className="mt-0.5 w-[22px] h-[22px] text-[#00E5FF] drop-shadow-[0_0_8px_rgba(0,229,255,0.6)] shrink-0" strokeWidth={2} />
                <div>
                  <strong className="text-white block font-bold text-[15px] mb-1">AI Quoting Automation</strong>
                  <span className="text-[#8690A6] block text-[14px] leading-snug font-medium pr-4">
                    Submit photos to automatically decode serial codes and classify parts.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Form */}
        <div className="w-full md:w-[53%] mt-22 flex items-center justify-center p-6 md:p-8 lg:p-10 relative z-10">
          {/* Card */}
          <div className="w-full max-w-[580px] rounded-[16px] p-8 lg:p-10 relative overflow-hidden public-panel">
            <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none" style={{ backgroundImage: NOISE }} />

            <div className="relative z-10">
              <div className="mb-8">
                <h1 className="text-[30px] font-bold public-title mb-2 tracking-tight">Create Account</h1>
                <p className="text-[14px] public-copy font-medium">
                  Register to get quotes or unlock staff pricing engines.
                </p>
              </div>

              <form onSubmit={handleRegister} className="space-y-6">
                {error && (
                  <div
                    className="rounded-xl p-4 flex items-start gap-3 border"
                    style={{
                      background: isDark ? "rgba(127,29,29,0.25)" : "#FEF2F2",
                      borderColor: isDark ? "rgba(248,113,113,0.3)" : "#FECACA",
                    }}
                  >
                    <ShieldAlert className="w-5 h-5 text-red-400 shrink-0 mt-0.5" strokeWidth={2.2} />
                    <div>
                      <div className="text-[10px] font-bold text-red-400 tracking-wider uppercase mb-1">Registration failed</div>
                      <p className="text-[12.5px] text-red-400 font-semibold leading-normal">{error}</p>
                    </div>
                  </div>
                )}

                {/* Benefits box */}
                <div className="public-muted-panel rounded-xl p-5">
                  <div className="public-label mb-3">Account Registration Benefits:</div>
                  <ul className="list-disc pl-4 space-y-1.5 text-[12.5px] public-copy font-medium">
                    <li>
                      Gain instant access to over{" "}
                      <span className="text-brand-teal-500 font-bold">2.5 million</span> OEM and aftermarket parts.
                    </li>
                    <li>
                      Unlock the{" "}
                      <span className="text-brand-teal-500 font-bold">AI Quoting Engine</span> for automated wholesale pricing.
                    </li>
                    <li>Save vehicle profiles, track shipments, and manage invoices.</li>
                  </ul>
                </div>

                <div className="space-y-4 pt-2">
                  {/* Full Name */}
                  <div className="space-y-2">
                    <label className="public-label block">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-[18px] h-[18px]" style={{ color: "var(--dashboard-muted)" }} strokeWidth={2} />
                      <input
                        type="text"
                        placeholder="John Doe"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="public-field w-full pl-11 pr-4 py-3.5 rounded-xl text-[14px] font-medium shadow-sm"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label className="public-label block">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-[18px] h-[18px]" style={{ color: "var(--dashboard-muted)" }} strokeWidth={2} />
                      <input
                        type="email"
                        placeholder="name@company.com"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="public-field w-full pl-11 pr-4 py-3.5 rounded-xl text-[14px] font-medium shadow-sm"
                      />
                    </div>
                  </div>

                  {/* Company Name */}
                  <div className="space-y-2">
                    <label className="public-label block">Company Name (Optional)</label>
                    <div className="relative">
                      <Building className="absolute left-4 top-1/2 -translate-y-1/2 w-[18px] h-[18px]" style={{ color: "var(--dashboard-muted)" }} strokeWidth={2} />
                      <input
                        type="text"
                        placeholder="Apex Traders LLC"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        className="public-field w-full pl-11 pr-4 py-3.5 rounded-xl text-[14px] font-medium shadow-sm"
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="public-label block">Password</label>
                      <Link href="/login" className="text-[12px] text-brand-teal-500 hover:text-brand-teal-600 font-bold transition-colors">
                        Have an account?
                      </Link>
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-[18px] h-[18px]" style={{ color: "var(--dashboard-muted)" }} strokeWidth={2} />
                      <input
                        type="password"
                        placeholder="••••••••"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="public-field w-full pl-11 pr-4 py-3.5 rounded-xl text-[14px] font-medium shadow-sm"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="public-primary-btn w-full py-4 mt-2 rounded-xl font-bold text-[14.5px] transition-all flex items-center justify-center gap-2 relative overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#3B76F6_0%,_transparent_60%)] opacity-40 group-hover:opacity-70 transition-opacity" />
                  <div className="relative z-10 flex items-center gap-2">
                    {loading ? (
                      <Loader2 className="w-5 h-5 animate-spin text-white" />
                    ) : (
                      <ShieldCheck className="w-[18px] h-[18px] text-[#00E5FF] drop-shadow-[0_0_5px_rgba(0,229,255,0.5)]" strokeWidth={2.5} />
                    )}
                    <span>Register Apex Account</span>
                  </div>
                </button>
              </form>

              <div className="pt-8 text-center text-[13.5px] font-medium public-copy">
                Already have an account?{" "}
                <Link href="/login" className="text-brand-teal-500 hover:text-brand-teal-600 font-bold transition-colors">
                  Sign In
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
