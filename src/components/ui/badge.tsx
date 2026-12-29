const tones = {
  visible: "bg-ice text-deep",
  hidden: "bg-gray-100 text-gray-600",
  open: "bg-green-100 text-green-800",
  closed: "bg-red-100 text-red-800",
} as const;

export function Badge({ tone, children }: { tone: keyof typeof tones; children: React.ReactNode }) {
  return (
    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${tones[tone]}`}>
      {children}
    </span>
  );
}
