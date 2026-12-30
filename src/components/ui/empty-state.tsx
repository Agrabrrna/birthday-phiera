export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-[#7dd3fc]/30 bg-[#0d1b33]/50 px-6 py-12 text-center">
      <span aria-hidden className="text-3xl">☁️</span>
      <p className="font-semibold text-deep">{title}</p>
      <p className="max-w-sm text-sm text-navy/70">{description}</p>
    </div>
  );
}
