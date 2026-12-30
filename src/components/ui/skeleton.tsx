export function Skeleton({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded-xl bg-[#7dd3fc]/10 ${className}`} aria-hidden />;
}
