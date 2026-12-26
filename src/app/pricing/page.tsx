"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Sparkles, Check, ArrowRight } from "lucide-react";

const PLANS = [
  {
    name: "Starter",
    price: 5,
    description: "Perfect for individuals getting started.",
    features: ["Scan for subscriptions", "Track monthly spend", "Cancellation alerts", "Basic insights"],
    cta: "Get Started",
    href: "/dashboard",
    highlighted: false,
  },
  {
    name: "Pro",
    price: 12,
    description: "For power users who want full AI power.",
    features: [
      "Everything in Starter",
      "AI bill negotiation",
      "Auto-cancel unused subs",
      "Advanced savings reports",
      "Priority support",
    ],
    cta: "Start Free Trial",
    href: "/dashboard",
    highlighted: true,
  },
  {
    name: "Business",
    price: 29,
    description: "For teams and growing businesses.",
    features: [
      "Everything in Pro",
      "Team dashboards",
      "Custom reporting",
      "API access",
      "Dedicated account manager",
      "SLA guarantee",
    ],
    cta: "Contact Sales",
    href: "/dashboard",
    highlighted: false,
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950">
      {/* Header */}
      <section className="pt-28 pb-16 text-center">
        <div className="mx-auto max-w-3xl px-6">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xs font-semibold tracking-widest text-amber-600 uppercase dark:text-amber-400"
          >
            Pricing
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl dark:text-white"
          >
            Simple,{" "}
            <span className="text-gradient-amber">transparent pricing</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-4 max-w-xl text-lg text-gray-500 dark:text-gray-400"
          >
            Start free. Upgrade when you want AI-powered management. No hidden fees, cancel anytime.
          </motion.p>
        </div>
      </section>

      {/* Plans */}
      <section className="pb-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-8 lg:grid-cols-3">
            {PLANS.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.12 }}
                className={`relative rounded-2xl p-8 ${
                  plan.highlighted
                    ? "bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-xl ring-4 ring-amber-200 dark:ring-amber-900/50"
                    : "bg-white shadow-sm ring-1 ring-gray-100 dark:bg-neutral-900 dark:ring-neutral-800"
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm ring-1 ring-white/30">
                      <Sparkles className="h-3 w-3" />
                      Most popular
                    </span>
                  </div>
                )}

                <h3
                  className={`text-lg font-semibold ${
                    plan.highlighted ? "text-white" : "text-gray-900 dark:text-white"
                  }`}
                >
                  {plan.name}
                </h3>
                <p
                  className={`mt-2 text-sm ${
                    plan.highlighted ? "text-amber-100" : "text-gray-500 dark:text-gray-400"
                  }`}
                >
                  {plan.description}
                </p>
                <p className="mt-5 flex items-baseline gap-1">
                  <span className="text-5xl font-bold">${plan.price}</span>
                  <span
                    className={
                      plan.highlighted ? "text-amber-100" : "text-gray-500 dark:text-gray-400"
                    }
                  >
                    /mo
                  </span>
                </p>

                <ul className="mt-8 space-y-3">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          plan.highlighted ? "text-amber-200" : "text-amber-500"
                        }`}
                      />
                      <span
                        className={`text-sm ${
                          plan.highlighted
                            ? "text-white/90"
                            : "text-gray-600 dark:text-gray-300"
                        }`}
                      >
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={plan.href}
                  className={`mt-8 flex items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold transition ${
                    plan.highlighted
                      ? "bg-white text-amber-600 hover:bg-amber-50"
                      : "bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:shadow-lg"
                  }`}
                >
                  {plan.cta}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Trust line */}
          <p className="mt-12 text-center text-sm text-gray-400 dark:text-gray-600">
            All plans include a 14-day free trial. No credit card required to start.
          </p>
        </div>

        {/* FAQ */}
        <section className="py-16 sm:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Frequently asked questions
              </h2>
              <p className="text-gray-500 dark:text-gray-400">
                Everything you need to know about SubscriptionGuard pricing.
              </p>
            </div>
            <div className="space-y-4">
              {[
                { q: 'Can I switch plans later?', a: 'Yes, upgrade or downgrade anytime. Changes take effect immediately and we prorate the difference automatically.' },
                { q: 'What happens after the 14-day trial?', a: 'Continue on the Starter plan or upgrade to Pro. No credit card required to start.' },
                { q: 'Which banks and cards do you support?', a: 'We support all major US banks and credit cards via secure Open Banking connections. Manual CSV upload also available.' },
                { q: 'Can I cancel anytime?', a: 'Absolutely. Cancel with one click from your account settings. No penalties, no phone calls.' },
                { q: 'Do you offer refunds?', a: '30-day money-back guarantee. No questions asked.' },
              ].map((item) => (
                <div key={item.q} className="glass-card rounded-2xl p-6">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{item.q}</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </section>
    </div>
  );
}
