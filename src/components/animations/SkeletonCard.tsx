"use client";

interface Props {
  lines?: number;
  className?: string;
}

export default function SkeletonCard({ lines = 4, className = "" }: Props) {
  return (
    <div className={`rounded-2xl bg-white p-6 ring-1 ring-gray-100 dark:bg-neutral-900 dark:ring-neutral-800 ${className}`}>
      <div className="flex items-center gap-3">
        <div className="skeleton h-10 w-10 shrink-0 rounded-full" />
        <div className="flex-1 space-y-2">
          <div className="skeleton h-4 w-3/4 rounded" />
          <div className="skeleton h-3 w-1/2 rounded" />
        </div>
      </div>
      <div className="mt-5 space-y-2.5">
        {Array.from({ length: lines }).map((_, i) => (
          <div
            key={i}
            className="skeleton"
            style={{
              height: 14,
              width: `${100 - i * 12}%`,
              animationDelay: `${i * 0.12}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
