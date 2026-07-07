'use client';

import { FieldDef, FieldsSchema } from '@/lib/api/docpol';

type Data = Record<string, unknown>;

// Campos estructurales que el servidor rellena (no forman parte del cuerpo editable).
const STRUCTURAL = new Set(['place_date', 'static', 'correlative']);
const isStructural = (f: FieldDef) => !!f.source || !!f.auto || STRUCTURAL.has(f.type);
const humanize = (k: string) => k.replace(/_/g, ' ').replace(/^\w/, (c) => c.toUpperCase());
const nonEmpty = (v: unknown) => v !== undefined && v !== null && String(v).trim() !== '';

/**
 * Vista previa A4 en vivo (aproximada). No sustituye al PDF oficial generado por el
 * servidor (docxtemplater + Gotenberg con márgenes/tipografías del manual); es un
 * reflejo inmediato de lo que se escribe para orientar al redactor.
 */
export function DocumentPreview({
  schema,
  data,
  templateName,
  correlative,
  unit,
}: {
  schema: FieldsSchema;
  data: Data;
  templateName: string;
  correlative?: string | null;
  unit?: { name?: string | null; sigla?: string | null; department?: string | null } | null;
}) {
  return (
    <div className="overflow-hidden rounded-lg border border-border bg-[#e9e6df] p-4 shadow-inner">
      <div
        className="mx-auto w-full max-w-[420px] rounded-sm bg-white text-[#16130f] shadow-md"
        style={{ aspectRatio: '1 / 1.414' }}
      >
        <div className="flex h-full flex-col overflow-auto px-[10%] py-[7%] text-[11px] leading-relaxed">
          {/* Membrete */}
          <div className="mb-3 text-center leading-tight text-[#333]">
            <p className="font-semibold tracking-wide">POLICÍA NACIONAL DEL PERÚ</p>
            {unit?.department && <p className="text-[9px] uppercase">{unit.department}</p>}
            {unit?.name && <p className="text-[9px] uppercase">{unit.name}</p>}
          </div>

          {/* Denominación (Impact 16 subrayada en el doc oficial) */}
          <h2
            className="text-center text-[15px] font-bold uppercase tracking-wide underline"
            style={{ fontFamily: '"Arial Narrow", Impact, sans-serif' }}
          >
            {templateName}
          </h2>
          {correlative && (
            <p className="mt-1 text-center font-mono text-[10px] text-[#444]">{correlative}</p>
          )}

          <div className="mt-4 space-y-3 text-justify">
            {schema.sections.map((section) => {
              const lines = renderSection(section.fields, data);
              if (lines.length === 0) return null;
              return (
                <div key={section.id} className="space-y-1">
                  {lines}
                </div>
              );
            })}
            {isEmptyDoc(schema, data) && (
              <p className="text-center text-[10px] italic text-[#999]">
                Completa el formulario para ver el documento tomar forma…
              </p>
            )}
          </div>

          <div className="mt-auto pt-4 text-center text-[8px] text-[#bbb]">
            Vista previa aproximada · el PDF exportado respeta el formato oficial del manual
          </div>
        </div>
      </div>
    </div>
  );
}

function renderSection(fields: FieldDef[], data: Data): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  for (const f of fields) {
    if (f.type === 'party') {
      const parts = (f.expands ?? [])
        .map((sub) => data[`${f.key}_${sub}`])
        .filter(nonEmpty)
        .map(String);
      if (parts.length) {
        out.push(
          <p key={f.key}>
            <span className="font-semibold">{f.label ?? humanize(f.key)}: </span>
            {parts.join(', ')}
          </p>,
        );
      }
      continue;
    }
    if (f.type === 'repeater') {
      const items = Array.isArray(data[f.key]) ? (data[f.key] as Data[]) : [];
      const rows = items
        .map((it) => (f.fields ?? []).map((s) => it[s.key]).filter(nonEmpty).map(String).join(' · '))
        .filter((s) => s.length);
      if (rows.length) {
        out.push(
          <ol key={f.key} className="ml-4 list-decimal space-y-0.5">
            {rows.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ol>,
        );
      }
      continue;
    }
    if (isStructural(f) || f.type === 'checkbox') continue;
    const v = data[f.key];
    if (!nonEmpty(v)) continue;
    if (f.type === 'richtext' || f.type === 'textarea') {
      out.push(
        <p key={f.key} className="whitespace-pre-wrap">
          {String(v)}
        </p>,
      );
    } else {
      out.push(
        <p key={f.key}>
          <span className="font-semibold">{f.label ?? humanize(f.key)}: </span>
          {String(v)}
        </p>,
      );
    }
  }
  return out;
}

function isEmptyDoc(schema: FieldsSchema, data: Data): boolean {
  return schema.sections.every((s) => renderSection(s.fields, data).length === 0);
}
