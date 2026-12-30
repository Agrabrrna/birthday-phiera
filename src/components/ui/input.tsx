import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

const base =
  "w-full rounded-lg border border-[#7dd3fc]/30 bg-[#0a1730]/70 px-3.5 py-2.5 text-sm text-[#f2f7ff] placeholder:text-[#f2f7ff]/40 focus:outline-none focus:border-[#7dd3fc] focus:ring-2 focus:ring-[#38bdf8]/30 disabled:opacity-60";

export function Input({ className = "", ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={`${base} ${className}`} {...props} />;
}

export function Textarea({ className = "", ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={`${base} min-h-28 ${className}`} {...props} />;
}
