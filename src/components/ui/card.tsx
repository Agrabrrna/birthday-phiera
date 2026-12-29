import type { HTMLAttributes } from "react";

export function Card({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`rounded-2xl border border-sky/60 bg-white p-5 shadow-sm ${className}`}
      {...props}
    />
  );
}
