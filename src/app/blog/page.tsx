'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Calendar, ArrowRight, Sparkles } from 'lucide-react'

const posts = [
  {
    title: 'How to audit your subscriptions and find hidden leaks',
    excerpt: 'A practical 5-step framework to identify every recurring charge and cut waste without missing anything important.',
    date: 'Dec 12, 2025',
    readTime: '5 min read',
    tag: 'Guides',
  },
  {
    title: 'Why auto-negotiation is the future of bill management',
    excerpt: 'How AI-powered negotiation is saving users an average of $200/month — and how it actually works under the hood.',
    date: 'Dec 5, 2025',
    readTime: '4 min read',
    tag: 'Features',
  },
  {
    title: 'The subscription economy is growing — and so is waste',
    excerpt: 'The average American now has 12–15 active subscriptions. Here\'s how to stay on top of them.',
    date: 'Nov 20, 2025',
    readTime: '6 min read',
    tag: 'Research',
  },
  {
    title: 'SubscriptionGuard is now in public beta — here\'s what\'s new',
    excerpt: 'We added AI bill negotiation, auto-cancel, and improved savings detection by 35%. Here\'s the full changelog.',
    date: 'Nov 8, 2025',
    readTime: '3 min read',
    tag: 'Changelog',
  },
]

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950">
      {/* Header */}
      <section className="pt-28 pb-16">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-amber-100 dark:bg-amber-900/30 rounded-full text-sm font-semibold text-amber-700 dark:text-amber-400 mb-6">
              <Sparkles className="h-3.5 w-3.5" />
              Blog & Updates
            </span>
            <h1 className="mt-8 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl dark:text-white">
              The latest from <span className="text-gradient-amber">SubscriptionGuard</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-500 dark:text-gray-400">
              Money-saving tips, product updates, and stories from the team building the future of subscription management.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Posts */}
      <section className="pb-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
            {posts.map((post, i) => (
              <motion.article
                key={post.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100 transition hover:shadow-md dark:bg-neutral-900 dark:ring-neutral-800 cursor-pointer"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs font-semibold text-amber-700 dark:text-amber-400 uppercase tracking-wider bg-amber-50 dark:bg-amber-900/30 px-3 py-1 rounded-full">
                    {post.tag}
                  </span>
                  <span className="text-xs text-gray-400 flex items-center gap-1">
                    <Calendar size={12} />
                    {post.date}
                  </span>
                </div>
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 group-hover:text-amber-600 transition-colors">
                  {post.title}
                </h2>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                  {post.excerpt}
                </p>
                <div className="flex items-center gap-2 text-sm font-medium text-amber-600 dark:text-amber-400">
                  Read more <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
