"use client";

import { motion } from "framer-motion";

export default function LoadingSpinner({
  size = 40,
  label = "Loading…",
}: {
  size?: number;
  label?: string;
}) {
  return (
    <div className="flex flex-col items-center gap-3">
      <motion.div
        className="relative rounded-full"
        style={{ width: size, height: size }}
      >
        <motion.div
          className="absolute inset-0 rounded-full border-3 border-amber-200 opacity-40"
          style={{ borderWidth: size * 0.1 }}
          animate={{ scale: [1, 1.25, 1], opacity: [0.4, 0.05, 0.4] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute inset-0 rounded-full border-3 border-transparent border-t-amber-500"
          style={{ borderWidth: size * 0.1 }}
          animate={{ rotate: 360 }}
          transition={{ duration: 0.85, repeat: Infinity, ease: "linear" }}
        />
      </motion.div>
      {label && (
        <motion.p
          className="text-sm text-gray-500"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.4, repeat: Infinity }}
        >
          {label}
        </motion.p>
      )}
    </div>
  );
}
