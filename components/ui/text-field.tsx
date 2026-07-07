'use client';

interface TextFieldProps {
  label: string;
  id: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
  hint?: string;
  maxLength?: number;
  inputMode?: 'text' | 'numeric' | 'tel';
}

export function TextField({
  label,
  id,
  value,
  onChange,
  type = 'text',
  placeholder,
  hint,
  maxLength,
  inputMode,
}: TextFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm text-text-secondary">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        placeholder={placeholder}
        maxLength={maxLength}
        inputMode={inputMode}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-md border border-border bg-surface-2 px-3 py-2 text-sm text-text-primary outline-none placeholder:text-text-tertiary focus:border-border-strong"
      />
      {hint && <p className="mt-1 text-xs text-text-tertiary">{hint}</p>}
    </div>
  );
}
