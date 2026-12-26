"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { item } from "@/components/animations/StaggerContainer";
import LoadingSpinner from "@/components/animations/LoadingSpinner";
import SkeletonCard from "@/components/animations/SkeletonCard";
import PageTransition from "@/components/animations/PageTransition";
import {
  CreditCard,
  Sparkles,
  RefreshCw,
  TrendingDown,
  Plus,
  Trash2,
  X,
  Search,
  Filter,
  ChevronDown,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ArrowUpRight,
  PiggyBank,
  BarChart3,
  Clock,
  Tag,
  DollarSign,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import type { Subscription, SavingsLog } from "@/lib/db/schema";

const CATEGORIES = [
  "Entertainment", "Music", "Software", "Productivity", "Storage",
  "Shopping", "Fitness", "News", "Gaming", "Other",
];

const CATEGORY_COLORS: Record<string, string> = {
  Entertainment: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  Music:         "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  Software:      "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
  Productivity:  "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  Storage:       "bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400",
  Shopping:      "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400",
  Fitness:       "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
  News:          "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
  Gaming:        "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400",
  Other:         "bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400",
};

const statusConfig: Record<string, { label: string; className: string; Icon: typeof CheckCircle2 }> = {
  active: {
    label: "Active",
    className: "bg-green-50 text-green-700 ring-green-600/20 dark:bg-green-900/30 dark:text-green-400 dark:ring-green-500/20",
    Icon: CheckCircle2,
  },
  cancelled: {
    label: "Cancelled",
    className: "bg-red-50 text-red-700 ring-red-600/20 dark:bg-red-900/30 dark:text-red-400 dark:ring-red-500/20",
    Icon: XCircle,
  },
  trial: {
    label: "Trial",
    className: "bg-amber-50 text-amber-700 ring-amber-600/20 dark:bg-amber-900/30 dark:text-amber-400 dark:ring-amber-500/20",
    Icon: AlertTriangle,
  },
};

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

export default function DashboardPage() {
  const [loading, setLoading]       = useState(true);
  const [saving, setSaving]         = useState(false);
  const [subscriptions, setSubs]    = useState<Subscription[]>([]);
  const [savings, setSavings]       = useState<SavingsLog[]>([]);
  const [showAddForm, setShowAdd]   = useState(false);
  const [searchQuery, setSearch]    = useState("");
  const [filterStatus, setFilter]   = useState<string>("all");
  const [filterCategory, setCat]    = useState<string>("all");
  const [userId, setUserId]         = useState<string | null>(null);

  // Form state
  const [form, setForm] = useState({
    service_name: "",
    amount: "",
    cycle: "monthly" as "monthly" | "yearly",
    category: "Entertainment",
    status: "active" as "active" | "trial" | "cancelled",
    next_billing_date: "",
  });

  // Get current user
  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user) setUserId(user.id);
    });
  }, []);

  // Fetch subscriptions + savings
  const fetchData = useCallback(async () => {
    if (!userId) return;
    setLoading(true);

    const [{ data: subs }, { data: savingsData }] = await Promise.all([
      supabase
        .from("subscriptions")
        .select("*")
        .eq("user_id", userId)
        .order("next_billing_date", { ascending: true }),
      supabase
        .from("savings_log")
        .select("*")
        .eq("user_id", userId)
        .order("date", { ascending: false })
        .limit(20),
    ]);

    setSubs(subs ?? []);
    setSavings(savingsData ?? []);
    setLoading(false);
  }, [userId]);

  useEffect(() => {
    if (userId) fetchData();
  }, [userId, fetchData]);

  // Derived stats
  const activeSubs    = subscriptions.filter((s) => s.status === "active");
  const monthlySpend  = activeSubs.reduce((sum, s) => sum + (s.cycle === "monthly" ? s.amount : s.amount / 12), 0);
  const potentialSavings = savings.reduce((sum, s) => sum + s.amount_saved, 0);
  const cancelledCount = subscriptions.filter((s) => s.status === "cancelled").length;

  // Filtering
  const filtered = subscriptions.filter((sub) => {
    const matchesSearch = sub.service_name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === "all" || sub.status === filterStatus;
    const matchesCat    = filterCategory === "all" || sub.category === filterCategory;
    return matchesSearch && matchesStatus && matchesCat;
  });

  // Add subscription
  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userId || !form.service_name || !form.amount) return;

    setSaving(true);
    const { error } = await supabase.from("subscriptions").insert({
      user_id: userId,
      service_name: form.service_name,
      amount: parseFloat(form.amount),
      cycle: form.cycle,
      category: form.category,
      status: form.status,
      next_billing_date: form.next_billing_date || new Date().toISOString().slice(0, 10),
    });

    if (!error) {
      setForm({
        service_name: "",
        amount: "",
        cycle: "monthly",
        category: "Entertainment",
        status: "active",
        next_billing_date: "",
      });
      setShowAdd(false);
      await fetchData();
    }
    setSaving(false);
  };

  // Cancel subscription
  const handleCancel = async (id: string, serviceName: string, amount: number) => {
    if (!userId) return;

    // Optimistic update
    setSubs((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: "cancelled" as const } : s))
    );

    const [{ error }] = await Promise.all([
      supabase
        .from("subscriptions")
        .update({ status: "cancelled" })
        .eq("id", id),
      supabase.from("savings_log").insert({
        user_id: userId,
        subscription_id: id,
        action: "cancelled",
        amount_saved: amount,
        date: new Date().toISOString().slice(0, 10),
      }),
    ]);

    if (error) {
      // Revert on failure
      setSubs((prev) =>
        prev.map((s) => (s.id === id ? { ...s, status: "active" as const } : s))
      );
    }
    await fetchData();
  };

  // Scan animation
  const [scanning, setScanning] = useState(false);

  const handleScan = async () => {
    setScanning(true);
    await new Promise((r) => setTimeout(r, 1800));
    await fetchData();
    setScanning(false);
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-gray-50 dark:bg-neutral-950">
        {/* Header */}
        <header className="border-b border-gray-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 shadow-md">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
              <span className="text-lg font-bold tracking-tight text-gray-900 dark:text-white">
                SubscriptionGuard
              </span>
            </div>
            <h1 className="text-xl font-semibold text-gray-900 dark:text-white">My Subscriptions</h1>
            <div className="hidden sm:flex items-center gap-3">
              <span className="flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-700 ring-1 ring-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:ring-amber-800">
                <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
                {activeSubs.length} active
              </span>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-6xl px-6 py-10">
          {/* ── Stats cards ── */}
          <motion.div
            className="grid grid-cols-2 gap-4 sm:grid-cols-4"
            initial="hidden"
            animate="show"
          >
            {[
              {
                label: "Total Subscriptions",
                value: subscriptions.length.toString(),
                Icon: CreditCard,
                sub: `${activeSubs.length} active`,
                color: "from-amber-500 to-orange-500",
              },
              {
                label: "Monthly Spend",
                value: formatCurrency(monthlySpend),
                Icon: TrendingDown,
                sub: `${activeSubs.length} paying services`,
                color: "from-red-500 to-pink-500",
              },
              {
                label: "Potential Savings",
                value: formatCurrency(potentialSavings),
                Icon: PiggyBank,
                sub: "From cancellations",
                color: "from-green-500 to-emerald-500",
              },
              {
                label: "Active Cancellations",
                value: cancelledCount.toString(),
                Icon: RefreshCw,
                sub: "Successfully cancelled",
                color: "from-purple-500 to-violet-500",
              },
            ].map((stat, i) => (
              <motion.div key={stat.label} variants={item} className="group relative overflow-hidden rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100 transition hover:shadow-md dark:bg-neutral-900 dark:ring-neutral-800">
                <div className={`absolute -right-4 -top-4 h-20 w-20 rounded-full bg-gradient-to-br ${stat.color} opacity-10 transition group-hover:opacity-20`} />
                <div className="flex items-center gap-2">
                  <div className={`flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br ${stat.color} shadow-sm`}>
                    <stat.Icon className="h-4 w-4 text-white" />
                  </div>
                  <span className="text-xs font-medium text-gray-500 dark:text-gray-400">{stat.label}</span>
                </div>
                <p className="mt-3 text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                <p className="mt-0.5 text-xs text-gray-400 dark:text-gray-600">{stat.sub}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* ── Main panel ── */}
          <div className="mt-10 rounded-2xl bg-white shadow-sm ring-1 ring-gray-100 dark:bg-neutral-900 dark:ring-neutral-800">
            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 px-6 py-4 dark:border-neutral-800">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Subscriptions</h2>
              <div className="flex flex-wrap items-center gap-2">
                {/* Search */}
                <div className="relative">
                  <Search className="absolute inset-y-0 left-3 my-auto h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search…"
                    className="rounded-xl border border-gray-200 py-2 pl-9 pr-3 text-sm dark:border-neutral-700 dark:bg-neutral-800 dark:text-white"
                  />
                </div>

                {/* Status filter */}
                <div className="relative">
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilter(e.target.value)}
                    className="rounded-xl border border-gray-200 py-2 pr-8 pl-3 text-sm dark:border-neutral-700 dark:bg-neutral-800 dark:text-white"
                  >
                    <option value="all">All status</option>
                    <option value="active">Active</option>
                    <option value="trial">Trial</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>

                {/* Category filter */}
                <div className="relative">
                  <select
                    value={filterCategory}
                    onChange={(e) => setCat(e.target.value)}
                    className="rounded-xl border border-gray-200 py-2 pr-8 pl-3 text-sm dark:border-neutral-700 dark:bg-neutral-800 dark:text-white"
                  >
                    <option value="all">All categories</option>
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                {/* Scan */}
                <button
                  onClick={handleScan}
                  disabled={scanning}
                  className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:opacity-60 dark:border-neutral-700 dark:text-gray-300 dark:hover:bg-neutral-800"
                >
                  <RefreshCw className={`h-4 w-4 ${scanning ? "animate-spin" : ""}`} />
                  {scanning ? "Scanning…" : "Scan"}
                </button>

                {/* Add */}
                <button
                  onClick={() => setShowAdd(true)}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:shadow-lg"
                >
                  <Plus className="h-4 w-4" />
                  Add
                </button>
              </div>
            </div>

            {/* Loading state */}
            {loading && (
              <div className="p-6">
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <SkeletonCard key={i} />
                  ))}
                </div>
              </div>
            )}

            {/* Empty state */}
            {!loading && filtered.length === 0 && (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-100 dark:bg-neutral-800">
                  <CreditCard className="h-8 w-8 text-gray-300 dark:text-gray-600" />
                </div>
                <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
                  {subscriptions.length === 0
                    ? "No subscriptions yet. Click Add to get started."
                    : "No subscriptions match your filters."}
                </p>
              </div>
            )}

            {/* Subscription grid */}
            {!loading && filtered.length > 0 && (
              <motion.div
                className="grid gap-4 p-6 sm:grid-cols-2 lg:grid-cols-3"
                initial="hidden"
                animate="show"
              >
                {filtered.map((sub) => {
                  const st = statusConfig[sub.status] ?? statusConfig.active;
                  return (
                    <motion.div
                      key={sub.id}
                      variants={item}
                      className="group relative rounded-2xl bg-gray-50/50 p-5 ring-1 ring-gray-100 transition hover:shadow-md dark:bg-neutral-800/50 dark:ring-neutral-700"
                    >
                      {/* Category badge */}
                      <div className="flex items-center justify-between">
                        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${CATEGORY_COLORS[sub.category] ?? CATEGORY_COLORS.Other}`}>
                          <Tag className="mr-1 h-3 w-3" />
                          {sub.category}
                        </span>
                        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ${st.className}`}>
                          <st.Icon className="h-3 w-3" />
                          {st.label}
                        </span>
                      </div>

                      <h3 className="mt-3 text-base font-semibold text-gray-900 dark:text-white">{sub.service_name}</h3>

                      <div className="mt-3 flex items-end justify-between">
                        <div>
                          <p className="text-2xl font-bold text-gray-900 dark:text-white">
                            {formatCurrency(sub.amount)}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            per {sub.cycle}
                          </p>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-gray-400 dark:text-gray-500">
                          <Clock className="h-3 w-3" />
                          {sub.next_billing_date}
                        </div>
                      </div>

                      {/* Actions */}
                      {sub.status === "active" && (
                        <button
                          onClick={() => handleCancel(sub.id, sub.service_name, sub.amount)}
                          className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-xl border border-red-200 py-2 text-xs font-medium text-red-600 transition hover:bg-red-50 dark:border-red-900/50 dark:text-red-400 dark:hover:bg-red-900/20"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Cancel
                        </button>
                      )}
                    </motion.div>
                  );
                })}
              </motion.div>
            )}
          </div>

          {/* ── Savings Log ── */}
          {savings.length > 0 && (
            <div className="mt-10 rounded-2xl bg-white shadow-sm ring-1 ring-gray-100 dark:bg-neutral-900 dark:ring-neutral-800">
              <div className="border-b border-gray-100 px-6 py-4 dark:border-neutral-800">
                <h2 className="flex items-center gap-2 text-lg font-semibold text-gray-900 dark:text-white">
                  <BarChart3 className="h-5 w-5 text-amber-500" />
                  Savings Log
                </h2>
              </div>
              <div className="divide-y divide-gray-100 dark:divide-neutral-800">
                {savings.map((log) => {
                  const actionColors: Record<string, string> = {
                    cancelled:   "bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-400",
                    negotiated:  "bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
                    flagged:     "bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
                    downgraded:  "bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-400",
                  };
                  return (
                    <motion.div
                      key={log.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex flex-wrap items-center justify-between gap-3 px-6 py-4"
                    >
                      <div className="flex items-center gap-3">
                        <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${actionColors[log.action] ?? actionColors.flagged}`}>
                          {log.action}
                        </span>
                        <span className="text-sm text-gray-600 dark:text-gray-300">
                          {formatCurrency(log.amount_saved)} saved
                        </span>
                      </div>
                      <span className="text-xs text-gray-400 dark:text-gray-600">{log.date}</span>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          )}
        </main>

        {/* ── Add Subscription Modal ── */}
        <AnimatePresence>
          {showAddForm && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
              onClick={() => setShowAdd(false)}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl dark:bg-neutral-900"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Add Subscription</h3>
                  <button
                    onClick={() => setShowAdd(false)}
                    className="rounded-full p-1.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <form onSubmit={handleAdd} className="mt-6 space-y-4">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Service name
                    </label>
                    <input
                      type="text"
                      value={form.service_name}
                      onChange={(e) => setForm({ ...form, service_name: e.target.value })}
                      required
                      placeholder="e.g. Netflix"
                      className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm dark:border-neutral-700 dark:bg-neutral-800 dark:text-white"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Amount ($)
                      </label>
                      <div className="relative">
                        <DollarSign className="absolute inset-y-0 left-3 my-auto h-4 w-4 text-gray-400" />
                        <input
                          type="number"
                          step="0.01"
                          min="0"
                          value={form.amount}
                          onChange={(e) => setForm({ ...form, amount: e.target.value })}
                          required
                          placeholder="0.00"
                          className="w-full rounded-xl border border-gray-200 py-2.5 pl-9 pr-4 text-sm dark:border-neutral-700 dark:bg-neutral-800 dark:text-white"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Cycle
                      </label>
                      <select
                        value={form.cycle}
                        onChange={(e) => setForm({ ...form, cycle: e.target.value as any })}
                        className="w-full rounded-xl border border-gray-200 py-2.5 px-3 text-sm dark:border-neutral-700 dark:bg-neutral-800 dark:text-white"
                      >
                        <option value="monthly">Monthly</option>
                        <option value="yearly">Yearly</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Category
                      </label>
                      <select
                        value={form.category}
                        onChange={(e) => setForm({ ...form, category: e.target.value })}
                        className="w-full rounded-xl border border-gray-200 py-2.5 px-3 text-sm dark:border-neutral-700 dark:bg-neutral-800 dark:text-white"
                      >
                        {CATEGORIES.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Status
                      </label>
                      <select
                        value={form.status}
                        onChange={(e) => setForm({ ...form, status: e.target.value as any })}
                        className="w-full rounded-xl border border-gray-200 py-2.5 px-3 text-sm dark:border-neutral-700 dark:bg-neutral-800 dark:text-white"
                      >
                        <option value="active">Active</option>
                        <option value="trial">Trial</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Next billing date
                    </label>
                    <input
                      type="date"
                      value={form.next_billing_date}
                      onChange={(e) => setForm({ ...form, next_billing_date: e.target.value })}
                      className="w-full rounded-xl border border-gray-200 py-2.5 px-4 text-sm dark:border-neutral-700 dark:bg-neutral-800 dark:text-white"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={saving}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 py-3 text-sm font-semibold text-white shadow-md transition hover:shadow-lg disabled:opacity-60"
                  >
                    {saving ? "Saving…" : "Add Subscription"}
                  </button>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  );
}
