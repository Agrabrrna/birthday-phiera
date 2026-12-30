const tones = {
  visible: "bg-[#7dd3fc]/15 text-[#7dd3fc]",
  hidden: "bg-white/10 text-white/60",
  open: "bg-emerald-400/15 text-emerald-300",
  closed: "bg-red-400/15 text-red-300",
} as const;

export function Badge({ tone, children }: { tone: keyof typeof tones; children: React.ReactNode }) {
  return (
    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${tones[tone]}`}>
      {children}
    </span>
  );
}
