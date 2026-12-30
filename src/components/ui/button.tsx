import type { ButtonHTMLAttributes } from "react";

const variants = {
  primary: "bg-gradient-to-br from-[#38bdf8] to-[#818cf8] text-[#04101f] font-semibold shadow-[0_0_22px_rgba(56,189,248,0.28)] hover:from-[#e6f0ff] hover:to-[#7dd3fc] hover:shadow-[0_0_30px_rgba(56,189,248,0.45)]",
  secondary: "bg-[#7dd3fc]/10 text-[#e6f0ff] border border-[#7dd3fc]/35 hover:bg-[#7dd3fc]/20",
  ghost: "bg-[#7dd3fc]/8 text-[#e6f0ff] border border-[#7dd3fc]/35 hover:bg-[#7dd3fc]/20",
  danger: "bg-red-500/90 text-white hover:bg-red-500",
} as const;

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof variants;
};

export function Button({ variant = "primary", className = "", ...props }: Props) {
  return (
    <button
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium tracking-wide transition-all hover:-translate-y-0.5 disabled:opacity-45 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7dd3fc] ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
