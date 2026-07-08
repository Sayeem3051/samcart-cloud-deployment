export function ProductSpecs({ specs }: { specs: { label: string; value: string }[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {specs.map((spec) => (
        <div key={spec.label} className="flex items-center justify-between border-b border-line py-3">
          <span className="text-sm text-muted">{spec.label}</span>
          <span className="text-sm font-medium text-ink">{spec.value}</span>
        </div>
      ))}
    </div>
  );
}
