import type { HTMLAttributes } from "react";

export function Card({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`rounded-xl border border-[#7dd3fc]/20 bg-[#0d1b33]/70 p-5 shadow-[0_10px_30px_rgba(0,0,0,0.35)] backdrop-blur-sm ${className}`}
      {...props}
    />
  );
}
