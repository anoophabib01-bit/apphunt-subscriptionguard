import Link from "next/link";
import { Sparkles } from "lucide-react";

const FOOTER_LINKS = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms",   href: "/terms" },
  { label: "Pricing", href: "/pricing" },
  { label: "Dashboard", href: "/dashboard" },
];

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-white dark:border-neutral-800 dark:bg-neutral-950">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          {/* Brand */}
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight text-gray-900 dark:text-white">
              SubscriptionGuard
            </span>
          </Link>

          {/* Links */}
          <nav className="flex flex-wrap items-center justify-center gap-6">
            {FOOTER_LINKS.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className="text-sm text-gray-500 transition hover:text-amber-600 dark:text-gray-400 dark:hover:text-amber-400"
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* Copy */}
          <p className="text-sm text-gray-400 dark:text-gray-600">
            © 2026 SubscriptionGuard. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
