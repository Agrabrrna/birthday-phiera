import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

const base =
  "w-full rounded-xl border border-sky bg-white px-3.5 py-2.5 text-sm text-navy placeholder:text-navy/40 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 disabled:bg-ice disabled:opacity-60";

export function Input({ className = "", ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={`${base} ${className}`} {...props} />;
}

export function Textarea({ className = "", ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={`${base} min-h-28 ${className}`} {...props} />;
}
