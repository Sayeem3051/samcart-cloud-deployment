"use client";

type FieldProps = {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  error?: string;
};

export function Field({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
  error,
}: FieldProps) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-medium text-ink">{label}</span>
      <input
        name={name}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        type={type}
        className={`h-11 w-full rounded-xl2 border bg-surface px-3 text-sm outline-none transition-colors ${
          error ? "border-danger" : "border-line focus:border-forest"
        }`}
      />
      {error && <span className="text-xs font-medium text-danger">{error}</span>}
    </label>
  );
}
