"use client";

export function AuthField({
  label,
  name,
  value,
  onChange,
  type = "text",
  placeholder,
  error,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  placeholder?: string;
  error?: string;
}) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-medium text-ink">{label}</span>
      <input
        name={name}
        value={value}
        type={type}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className={`h-11 w-full rounded-xl2 border bg-surface px-3 text-sm outline-none transition-colors ${
          error ? "border-danger" : "border-line focus:border-forest"
        }`}
      />
      {error && <span className="text-xs font-medium text-danger">{error}</span>}
    </label>
  );
}
