export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-sky bg-ice/50 px-6 py-12 text-center">
      <span aria-hidden className="text-3xl">☁️</span>
      <p className="font-semibold text-deep">{title}</p>
      <p className="max-w-sm text-sm text-navy/70">{description}</p>
    </div>
  );
}
