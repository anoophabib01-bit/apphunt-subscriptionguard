"use client";

import { motion } from "framer-motion";
import { Sparkles, TrendingDown, Shield, Zap, CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";

const FEATURES = [
  {
    icon: TrendingDown,
    title: "Save Money",
    desc: "Our AI detects unused subscriptions and negotiates better rates — saving users an average of $200/month.",
  },
  {
    icon: Shield,
    title: "Stay Protected",
    desc: "Get alerts before auto-renewals. Approve, negotiate, or cancel with one click.",
  },
  {
    icon: Zap,
    title: "Auto-Manage",
    desc: "SubscriptionGuard automatically scans your inbox, categorizes charges, and flags anomalies.",
  },
];

const STATS = [
  { value: "$2,400+", label: "Average annual savings" },
  { value: "15K+", label: "Subscriptions tracked" },
  { value: "4.9 / 5", label: "User rating" },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* ── Hero ── */}
      <section className="relative overflow-hidden">
        {/* Background orbs */}
        <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-amber-400/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-orange-400/20 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-6xl px-6 pt-28 pb-20 text-center">
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-4 py-1.5 text-xs font-semibold tracking-widest text-amber-700 uppercase dark:bg-amber-900/30 dark:text-amber-400"
          >
            <Sparkles className="h-3.5 w-3.5" />
            AI-Powered
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-8 text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl dark:text-white"
          >
            Your AI agent that{" "}
            <span className="text-gradient-amber">manages subscriptions</span>,
            <br className="hidden sm:block" /> negotiates bills, and cancels what you don&apos;t use
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-gray-500 dark:text-gray-400"
          >
            Stop leaking money on forgotten subscriptions. SubscriptionGuard finds
            every charge, negotiates better prices, and cancels what you don&apos;t
            need — automatically.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <Link
              href="/dashboard"
              className="rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-8 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:shadow-xl hover:scale-105"
            >
              Get Started Free
            </Link>
            <Link
              href="#pricing"
              className="rounded-full border border-gray-200 px-8 py-3.5 text-sm font-medium text-gray-700 transition hover:border-amber-400 hover:text-amber-600 dark:border-neutral-700 dark:text-gray-300 dark:hover:border-amber-500"
            >
              View Pricing
            </Link>
          </motion.div>
        </div>

        {/* Demo card */}
        <div className="relative z-10 mx-auto max-w-3xl px-6 pb-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="rounded-2xl bg-gray-900 p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-gray-800 pb-4">
              <span className="text-sm font-medium text-gray-400">Detected Subscriptions</span>
              <span className="flex items-center gap-1.5 text-sm text-green-400">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-75" />
                  <span className="relative rounded-full bg-green-400 h-2.5 w-2.5" />
                </span>
                Live scan
              </span>
            </div>
            <div className="mt-4 space-y-3">
              {[
                { name: "Netflix",      amount: "$15.99/mo", color: "bg-red-500" },
                { name: "Spotify",      amount: "$9.99/mo",  color: "bg-green-500" },
                { name: "Adobe CC",     amount: "$54.99/mo", color: "bg-purple-500" },
                { name: "YouTube Premium", amount: "$13.99/mo", color: "bg-red-400" },
              ].map((sub) => (
                <div
                  key={sub.name}
                  className="flex items-center justify-between rounded-lg bg-gray-800/60 px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <span className={`h-2.5 w-2.5 rounded-full ${sub.color}`} />
                    <span className="text-sm text-gray-300">{sub.name}</span>
                  </div>
                  <span className="text-sm font-medium text-gray-200">{sub.amount}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-gray-800 pt-4">
              <span className="text-sm text-gray-400">Total Monthly</span>
              <span className="text-lg font-semibold text-white">$94.96/mo</span>
            </div>
            <div className="mt-2 flex items-center justify-between">
              <span className="text-sm text-gray-400">AI Savings Found</span>
              <span className="text-lg font-semibold text-amber-400">$23.00/mo</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Features ── */}
      <section id="features" className="bg-gray-50 py-24 dark:bg-neutral-900">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <span className="text-xs font-semibold tracking-widest text-amber-600 uppercase dark:text-amber-400">
              Features
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
              Everything you need to master subscriptions
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-gray-500 dark:text-gray-400">
              SubscriptionGuard gives you full visibility and control over every recurring charge.
            </p>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-3">
            {FEATURES.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.12 }}
                className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-100 transition hover:shadow-md dark:bg-neutral-800 dark:ring-neutral-700"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-amber-100 to-orange-100 dark:from-amber-900/30 dark:to-orange-900/30">
                  <Icon className="h-6 w-6 text-amber-600 dark:text-amber-400" />
                </div>
                <h3 className="mt-6 text-lg font-semibold text-gray-900 dark:text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-500 dark:text-gray-400">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <span className="text-xs font-semibold tracking-widest text-amber-600 uppercase dark:text-amber-400">
              How it works
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
              Three steps to take control
            </h2>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-3">
            {[
              {
                step: "01",
                title: "Connect Your Email",
                desc: "Securely connect your inbox. SubscriptionGuard scans for receipts, invoices, and recurring charges.",
              },
              {
                step: "02",
                title: "AI Detects Subscriptions",
                desc: "Our AI identifies every subscription, its cost, billing cycle, and whether you actually use it.",
              },
              {
                step: "03",
                title: "Auto-Manage & Save",
                desc: "Negotiate bills, cancel unused services, and get alerts before renewal. All on autopilot.",
              },
            ].map(({ step, title, desc }, i) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.12 }}
                className="relative rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-100 dark:bg-neutral-800 dark:ring-neutral-700"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-orange-500 text-sm font-bold text-white shadow-md">
                  {step}
                </span>
                <h3 className="mt-6 text-lg font-semibold text-gray-900 dark:text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-500 dark:text-gray-400">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="bg-gradient-to-br from-amber-500 to-orange-600 py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white">
              The subscription problem is real
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-amber-100">
              The average American maintains 12–15 active subscriptions, leaking over $200/month.
            </p>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {STATS.map(({ value, label }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="text-center"
              >
                <p className="text-4xl font-bold text-white">{value}</p>
                <p className="mt-2 text-sm text-amber-100">{label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-16 sm:py-24 bg-gray-50 dark:bg-neutral-900">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-center text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-8">
            Trusted by users from
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 opacity-40 dark:opacity-60">
            {['Netflix', 'Spotify', 'Amazon', 'Adobe', 'Google', 'Meta'].map((brand) => (
              <span key={brand} className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                {brand}
              </span>
            ))}
          </div>

          <div className="mt-16 grid md:grid-cols-3 gap-6">
            {[
              {
                quote: 'SubscriptionGuard found $187/month in subscriptions I forgot about. Paid for itself in the first week.',
                author: 'Mike Torres',
                role: 'Freelance Designer',
              },
              {
                quote: 'The auto-negotiation feature is insane. It lowered my internet bill by 30% without me doing anything.',
                author: 'Lisa Chang',
                role: 'Startup Founder',
              },
              {
                quote: 'Finally, a tool that actually does what it says. I cancelled 3 subscriptions I haven\'t used in months.',
                author: 'David Okonkwo',
                role: 'Software Engineer',
              },
            ].map((t, i) => (
              <motion.div
                key={t.author}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100 dark:bg-neutral-800 dark:ring-neutral-700"
              >
                <div className="flex gap-0.5 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <svg key={j} className="h-4 w-4 text-amber-400 fill-amber-400" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                  ))}
                </div>
                <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed mb-4">"{t.quote}"</p>
                <div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">{t.author}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-2">
              15K+ <span className="text-amber-600 dark:text-amber-400">subscriptions tracked</span>
            </p>
            <p className="text-gray-500 dark:text-gray-400">Join thousands saving money with AI</p>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white"
          >
            Ready to stop overpaying?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-4 max-w-xl text-gray-500 dark:text-gray-400"
          >
            Join thousands saving money with AI-powered subscription management.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-10"
          >
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-8 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:shadow-xl hover:scale-105"
            >
              Launch Dashboard
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
