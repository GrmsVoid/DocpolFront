'use client';

import { FieldDef, FieldsSchema } from '@/lib/api/docpol';

type Data = Record<string, unknown>;

// Tipos que el servidor autocompleta o que no se editan directamente.
const SERVER_TYPES = new Set(['place_date', 'static', 'correlative']);
const isHidden = (f: FieldDef) => !!f.source || !!f.auto || SERVER_TYPES.has(f.type);
const humanize = (k: string) => k.replace(/_/g, ' ').replace(/^\w/, (c) => c.toUpperCase());

export function DynamicForm({
  schema,
  value,
  onChange,
  disabled,
}: {
  schema: FieldsSchema;
  value: Data;
  onChange: (d: Data) => void;
  disabled?: boolean;
}) {
  const set = (key: string, v: unknown) => onChange({ ...value, [key]: v });

  return (
    <div className="space-y-6">
      {schema.sections.map((section) => {
        const visible = section.fields.filter((f) => !isHidden(f));
        if (visible.length === 0) return null;
        return (
          <fieldset key={section.id} disabled={disabled} className="space-y-3">
            <legend className="font-display text-sm text-text-secondary">{section.title}</legend>
            {visible.map((f) => (
              <Field key={f.key} field={f} value={value} set={set} />
            ))}
          </fieldset>
        );
      })}
    </div>
  );
}

function Field({ field, value, set }: { field: FieldDef; value: Data; set: (k: string, v: unknown) => void }) {
  const label = field.label ?? humanize(field.key);

  if (field.type === 'party') {
    return (
      <div className="rounded-md border border-border bg-surface-1 p-3">
        <p className="mb-2 text-sm text-text-secondary">{label}</p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {(field.expands ?? []).map((sub) => {
            const key = `${field.key}_${sub}`;
            return (
              <TextInput
                key={key}
                label={humanize(sub)}
                value={String(value[key] ?? '')}
                onChange={(v) => set(key, v)}
              />
            );
          })}
        </div>
      </div>
    );
  }

  if (field.type === 'repeater') {
    const items = Array.isArray(value[field.key]) ? (value[field.key] as Data[]) : [];
    const setItems = (next: Data[]) => set(field.key, next);
    return (
      <div className="rounded-md border border-border bg-surface-1 p-3">
        <p className="mb-2 text-sm text-text-secondary">{label}</p>
        <div className="space-y-2">
          {items.map((item, i) => (
            <div key={i} className="flex items-end gap-2">
              <div className="grid flex-1 grid-cols-1 gap-2 sm:grid-cols-3">
                {(field.fields ?? []).map((sub) => (
                  <TextInput
                    key={sub.key}
                    label={humanize(sub.key)}
                    hint={sub.format === 'DDMMMAA' ? '08ENE25' : undefined}
                    value={String(item[sub.key] ?? '')}
                    onChange={(v) => {
                      const next = items.slice();
                      next[i] = { ...item, [sub.key]: v };
                      setItems(next);
                    }}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => setItems(items.filter((_, j) => j !== i))}
                className="pb-2 text-xs text-danger hover:underline"
              >
                Quitar
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() => setItems([...items, {}])}
            className="text-sm text-accent hover:text-accent-hover"
          >
            + Agregar
          </button>
        </div>
      </div>
    );
  }

  if (field.type === 'checkbox') {
    return (
      <label className="flex items-center gap-2 text-sm text-text-secondary">
        <input
          type="checkbox"
          checked={!!value[field.key]}
          onChange={(e) => set(field.key, e.target.checked)}
        />
        {label}
      </label>
    );
  }

  if (field.type === 'select') {
    return (
      <div>
        <label className="mb-1 block text-sm text-text-secondary">{label}</label>
        <select
          value={String(value[field.key] ?? '')}
          onChange={(e) => set(field.key, e.target.value)}
          className="w-full rounded-md border border-border bg-surface-2 px-3 py-2 text-sm text-text-primary outline-none focus:border-border-strong"
        >
          <option value="">—</option>
          {(field.options ?? []).map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      </div>
    );
  }

  if (field.type === 'richtext' || field.type === 'textarea') {
    return (
      <div>
        <label className="mb-1 block text-sm text-text-secondary">{label}</label>
        <textarea
          rows={3}
          value={String(value[field.key] ?? '')}
          placeholder={field.hint}
          onChange={(e) => set(field.key, e.target.value)}
          className="w-full rounded-md border border-border bg-surface-2 px-3 py-2 text-sm text-text-primary outline-none placeholder:text-text-tertiary focus:border-border-strong"
        />
      </div>
    );
  }

  return (
    <TextInput
      label={label}
      hint={field.format === 'DDMMMAA' ? '08ENE25' : field.hint}
      value={String(value[field.key] ?? '')}
      onChange={(v) => set(field.key, v)}
    />
  );
}

function TextInput({
  label,
  value,
  onChange,
  hint,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  hint?: string;
}) {
  return (
    <div>
      <label className="mb-1 block text-sm text-text-secondary">{label}</label>
      <input
        value={value}
        placeholder={hint}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-md border border-border bg-surface-2 px-3 py-2 text-sm text-text-primary outline-none placeholder:text-text-tertiary focus:border-border-strong"
      />
    </div>
  );
}
