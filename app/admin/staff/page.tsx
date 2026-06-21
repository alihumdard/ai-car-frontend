"use client";

import { useState, useEffect } from "react";
import { authFetch } from "@/lib/authFetch";
import { API_ENDPOINTS } from "@/lib/api";
import { useTheme } from "@/lib/ThemeContext";
import {
  Users, Plus, X, Loader2, CheckCircle2,
  Trash2, ShieldCheck, UserCheck, UserX, Mail,
} from "lucide-react";

type Role = { id: number; name: string } | string;

type Staff = {
  id: number;
  name: string;
  email: string;
  roles: Role[];
  created_at: string;
  is_active?: boolean;
};

const EMPTY_FORM = { name: "", email: "", password: "", role: "seller_staff" };

export default function AdminStaffPage() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const [staff, setStaff] = useState<Staff[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState("");
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const page = isDark ? "bg-gray-900 min-h-screen" : "bg-gray-50 min-h-screen";
  const card = isDark ? "bg-gray-800 border border-gray-700" : "bg-white border border-gray-200";
  const text = isDark ? "text-gray-100" : "text-gray-900";
  const sub = isDark ? "text-gray-400" : "text-gray-500";
  const input = isDark
    ? "bg-gray-700 border-gray-600 text-gray-100 placeholder-gray-400 focus:border-purple-500"
    : "bg-white border-gray-300 text-gray-900 placeholder-gray-400 focus:border-purple-500";

  const loadStaff = () => {
    setLoading(true);
    authFetch(API_ENDPOINTS.admin.staff)
      .then((r) => r.json())
      .then((d) => setStaff(Array.isArray(d.data) ? d.data : Array.isArray(d) ? d : []))
      .catch(() => setError("Failed to load staff."))
      .finally(() => setLoading(false));
  };

  useEffect(() => { loadStaff(); }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const res = await authFetch(API_ENDPOINTS.admin.staff, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message ?? "Failed to create staff.");
      setSuccess(`${form.name} added successfully.`);
      setShowModal(false);
      setForm(EMPTY_FORM);
      loadStaff();
      setTimeout(() => setSuccess(""), 3000);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number, name: string) => {
    if (!confirm(`Remove ${name} from staff?`)) return;
    setDeletingId(id);
    try {
      await authFetch(API_ENDPOINTS.admin.staffMember(id), { method: "DELETE" });
      setStaff((prev) => prev.filter((s) => s.id !== id));
    } catch {
      setError("Failed to remove staff member.");
    } finally {
      setDeletingId(null);
    }
  };

  const roleColor = (role: string | Role) => {
    const name = typeof role === "string" ? role : role.name;
    if (name === "admin") return "bg-purple-500/20 text-purple-400 border border-purple-500/30";
    if (name === "seller_staff" || name === "seller") return "bg-blue-500/20 text-blue-400 border border-blue-500/30";
    return "bg-gray-500/20 text-gray-400 border border-gray-500/30";
  };

  return (
    <div className={page}>
      <div className="max-w-5xl mx-auto px-6 py-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className={`p-3 rounded-xl ${isDark ? "bg-purple-900/40" : "bg-purple-100"}`}>
              <Users className="w-7 h-7 text-purple-400" />
            </div>
            <div>
              <h1 className={`text-2xl font-bold ${text}`}>Staff Management</h1>
              <p className={`text-sm ${sub}`}>Add and manage team members</p>
            </div>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Staff
          </button>
        </div>

        {/* Success */}
        {success && (
          <div className="flex items-center gap-2 bg-green-500/10 border border-green-500/30 text-green-400 rounded-lg px-4 py-3 mb-6 text-sm">
            <CheckCircle2 className="w-4 h-4" /> {success}
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="flex items-center justify-between bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg px-4 py-3 mb-6 text-sm">
            {error}
            <button onClick={() => setError("")}><X className="w-4 h-4" /></button>
          </div>
        )}

        {/* Table */}
        <div className={`${card} rounded-xl overflow-hidden`}>
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-6 h-6 animate-spin text-purple-400" />
            </div>
          ) : staff.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 gap-3">
              <Users className={`w-12 h-12 ${sub}`} />
              <p className={`${sub} text-sm`}>No staff members yet.</p>
              <button
                onClick={() => setShowModal(true)}
                className="text-purple-400 text-sm hover:underline"
              >
                Add your first staff member
              </button>
            </div>
          ) : (
            <table className="w-full">
              <thead>
                <tr className={`border-b ${isDark ? "border-gray-700 bg-gray-700/40" : "border-gray-200 bg-gray-50"}`}>
                  {["Name", "Email", "Role", "Joined", "Actions"].map((h) => (
                    <th key={h} className={`text-left px-6 py-4 text-xs font-semibold uppercase tracking-wider ${sub}`}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {staff.map((s, i) => (
                  <tr
                    key={s.id}
                    className={`border-b ${isDark ? "border-gray-700/50" : "border-gray-100"} ${i % 2 === 0 ? "" : isDark ? "bg-gray-700/20" : "bg-gray-50/50"} hover:${isDark ? "bg-gray-700/40" : "bg-gray-50"} transition-colors`}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm ${isDark ? "bg-purple-900/50 text-purple-300" : "bg-purple-100 text-purple-700"}`}>
                          {s.name.charAt(0).toUpperCase()}
                        </div>
                        <span className={`font-medium ${text}`}>{s.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className={`flex items-center gap-1.5 text-sm ${sub}`}>
                        <Mail className="w-3.5 h-3.5" />
                        {s.email}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1">
                        {(s.roles ?? []).map((r) => {
                          const name = typeof r === "string" ? r : r.name;
                          return (
                          <span key={name} className={`px-2 py-0.5 rounded-full text-xs font-medium ${roleColor(name)}`}>
                            {name}
                          </span>
                          );
                        })}
                      </div>
                    </td>
                    <td className={`px-6 py-4 text-sm ${sub}`}>
                      {new Date(s.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => handleDelete(s.id, s.name)}
                        disabled={deletingId === s.id}
                        className="p-2 rounded-lg text-red-400 hover:bg-red-500/10 transition-colors disabled:opacity-50"
                        title="Remove staff"
                      >
                        {deletingId === s.id
                          ? <Loader2 className="w-4 h-4 animate-spin" />
                          : <Trash2 className="w-4 h-4" />}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Add Staff Modal */}
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className={`${card} rounded-2xl w-full max-w-md shadow-2xl`}>
              <div className={`flex items-center justify-between p-6 border-b ${isDark ? "border-gray-700" : "border-gray-200"}`}>
                <div className="flex items-center gap-2">
                  <UserCheck className="w-5 h-5 text-purple-400" />
                  <h2 className={`font-semibold ${text}`}>Add Staff Member</h2>
                </div>
                <button onClick={() => { setShowModal(false); setError(""); setForm(EMPTY_FORM); }}>
                  <X className={`w-5 h-5 ${sub} hover:text-red-400`} />
                </button>
              </div>

              <form onSubmit={handleCreate} className="p-6 space-y-4">
                {error && (
                  <div className="bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg px-3 py-2 text-sm">
                    {error}
                  </div>
                )}

                <div>
                  <label className={`block text-xs font-medium mb-1.5 ${sub}`}>Full Name</label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="John Smith"
                    className={`w-full border rounded-lg px-3 py-2.5 text-sm outline-none transition-colors ${input}`}
                  />
                </div>

                <div>
                  <label className={`block text-xs font-medium mb-1.5 ${sub}`}>Email Address</label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="john@example.com"
                    className={`w-full border rounded-lg px-3 py-2.5 text-sm outline-none transition-colors ${input}`}
                  />
                </div>

                <div>
                  <label className={`block text-xs font-medium mb-1.5 ${sub}`}>Password</label>
                  <input
                    required
                    type="password"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    placeholder="Min 8 characters"
                    minLength={8}
                    className={`w-full border rounded-lg px-3 py-2.5 text-sm outline-none transition-colors ${input}`}
                  />
                </div>

                <div>
                  <label className={`block text-xs font-medium mb-1.5 ${sub}`}>Role</label>
                  <select
                    value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value })}
                    className={`w-full border rounded-lg px-3 py-2.5 text-sm outline-none transition-colors ${input}`}
                  >
                    <option value="seller_staff">Seller Staff</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => { setShowModal(false); setError(""); setForm(EMPTY_FORM); }}
                    className={`flex-1 py-2.5 rounded-lg text-sm font-medium border transition-colors ${isDark ? "border-gray-600 text-gray-300 hover:bg-gray-700" : "border-gray-300 text-gray-700 hover:bg-gray-50"}`}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="flex-1 flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 disabled:opacity-60 text-white py-2.5 rounded-lg text-sm font-medium transition-colors"
                  >
                    {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
                    {saving ? "Adding..." : "Add Staff"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
