'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { DynamicForm } from '@/components/DynamicForm';
import { DocumentPreview } from '@/components/DocumentPreview';
import { AiPanel } from '@/components/AiPanel';
import { api, ConformityResult } from '@/lib/api/docpol';
import { HttpError } from '@/lib/api/http-client';

type SaveState = 'idle' | 'dirty' | 'saving' | 'saved';

export default function EditorPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const qc = useQueryClient();
  const [data, setData] = useState<Record<string, unknown>>({});
  const [conformity, setConformity] = useState<ConformityResult | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [saveState, setSaveState] = useState<SaveState>('idle');
  const lastSaved = useRef<string>('');

  const { data: doc } = useQuery({ queryKey: ['document', id], queryFn: () => api.getDocument(id) });
  const { data: tpl } = useQuery({
    queryKey: ['template', doc?.templateCode],
    queryFn: () => api.getTemplate(doc!.templateCode),
    enabled: !!doc,
  });
  const { data: me } = useQuery({ queryKey: ['me'], queryFn: api.getMe });

  const isFinal = doc?.status === 'final';

  // Línea base al cargar (no dispara autoguardado hasta que el usuario edita).
  useEffect(() => {
    if (doc) {
      const base = doc.data ?? {};
      setData(base);
      lastSaved.current = JSON.stringify(base);
      setSaveState('idle');
    }
  }, [doc?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const autosave = useMutation({
    mutationFn: (serialized: string) => api.updateDocument(id, { data: JSON.parse(serialized) }),
    onMutate: () => setSaveState('saving'),
    onSuccess: (_r, serialized) => {
      lastSaved.current = serialized;
      setSaveState('saved');
    },
    onError: () => setSaveState('dirty'),
  });

  // Autoguardado con debounce (1.2 s tras dejar de escribir).
  useEffect(() => {
    if (isFinal) return;
    const serialized = JSON.stringify(data);
    if (serialized === lastSaved.current) return;
    setSaveState('dirty');
    const t = setTimeout(() => autosave.mutate(serialized), 1200);
    return () => clearTimeout(t);
  }, [data, isFinal]); // eslint-disable-line react-hooks/exhaustive-deps

  const validate = useMutation({
    mutationFn: () => api.updateDocument(id, { data }).then(() => api.validateDocument(id)),
    onSuccess: (r) => setConformity(r),
  });

  const finalize = useMutation({
    mutationFn: () => api.updateDocument(id, { data }).then(() => api.finalizeDocument(id)),
    onSuccess: () => {
      setMsg(null);
      setConformity(null);
      void qc.invalidateQueries({ queryKey: ['document', id] });
      void qc.invalidateQueries({ queryKey: ['me'] });
    },
    onError: (e) => {
      if (e instanceof HttpError && e.status === 422) {
        const body = e.body as { errors?: { field: string; message: string }[] };
        setConformity({ valid: false, errors: body.errors ?? [], warnings: [] });
      } else if (e instanceof HttpError && e.status === 402) {
        setMsg('Créditos insuficientes para finalizar.');
      } else {
        setMsg('No se pudo finalizar.');
      }
    },
  });

  const exportDoc = useMutation({
    mutationFn: (format: 'docx' | 'pdf') => api.exportDocument(id, format),
    onSuccess: (r) => window.open(r.url, '_blank'),
    onError: (e) => {
      setMsg(e instanceof HttpError && e.status === 403 ? 'Tu plan solo exporta PDF.' : 'Error al exportar.');
    },
  });

  if (!doc || !tpl?.fieldsSchema) {
    return <p className="text-sm text-text-tertiary">Cargando editor…</p>;
  }

  const saveLabel: Record<SaveState, string> = {
    idle: '',
    dirty: 'Sin guardar…',
    saving: 'Guardando…',
    saved: 'Guardado',
  };

  return (
    <div className="mx-auto max-w-6xl">
      <button onClick={() => router.push('/documentos')} className="text-xs text-text-tertiary hover:text-text-primary">
        ← Documentos
      </button>

      <div className="mt-2 flex items-start justify-between">
        <div>
          <p className="font-mono text-xs text-accent">{doc.templateCode}</p>
          <h1 className="font-display text-2xl text-text-primary">{doc.title}</h1>
          {doc.correlative && (
            <p className="mt-1 font-mono text-sm text-text-secondary">{doc.correlative}</p>
          )}
        </div>
        <div className="flex items-center gap-3">
          {!isFinal && saveState !== 'idle' && (
            <span
              className={`text-xs ${saveState === 'saved' ? 'text-success' : 'text-text-tertiary'}`}
            >
              {saveState === 'saved' ? '✓ ' : ''}
              {saveLabel[saveState]}
            </span>
          )}
          <span
            className={`rounded-full px-3 py-1 text-xs ${
              isFinal ? 'bg-accent/15 text-accent' : 'bg-surface-2 text-text-secondary'
            }`}
          >
            {isFinal ? 'Final' : 'Borrador'}
          </span>
        </div>
      </div>

      {/* 2 zonas: formulario (izq) + preview A4 en vivo (der). ESCRIBA va debajo. */}
      <div className="mt-6 grid gap-8 xl:grid-cols-[minmax(0,1fr)_minmax(0,26rem)]">
        <div className="min-w-0">
          <p className="rounded-md border border-border bg-surface-1 px-3 py-2 text-xs text-text-tertiary">
            La exportación garantiza el formato oficial del manual (márgenes, tipografías, membrete).
          </p>

          <div className="mt-6">
            <DynamicForm schema={tpl.fieldsSchema} value={data} onChange={setData} disabled={isFinal} />
          </div>

          {conformity && (
            <div className="mt-6 rounded-lg border border-border bg-surface-1 p-4">
              {conformity.valid && conformity.errors.length === 0 ? (
                <p className="text-sm text-success">✓ El documento cumple con el manual.</p>
              ) : (
                <div>
                  <p className="text-sm text-danger">Corrige antes de finalizar:</p>
                  <ul className="mt-2 space-y-1 text-sm text-text-secondary">
                    {conformity.errors.map((e, i) => (
                      <li key={i}>· {e.message}</li>
                    ))}
                  </ul>
                </div>
              )}
              {conformity.warnings.length > 0 && (
                <ul className="mt-2 space-y-1 text-sm text-warning">
                  {conformity.warnings.map((w, i) => (
                    <li key={i}>⚠ {w.message}</li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {msg && <p className="mt-4 text-sm text-text-secondary">{msg}</p>}

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border pt-4">
            {!isFinal && (
              <>
                <Button variant="ghost" onClick={() => validate.mutate()} disabled={validate.isPending}>
                  Validar
                </Button>
                <Button
                  onClick={() => finalize.mutate()}
                  disabled={finalize.isPending}
                  title="Asigna correlativo y debita 2 créditos"
                >
                  {finalize.isPending ? 'Finalizando…' : 'Finalizar · 2 créditos'}
                </Button>
              </>
            )}
            <div className="flex-1" />
            <Button variant="outline" onClick={() => exportDoc.mutate('pdf')} disabled={exportDoc.isPending}>
              Exportar PDF
            </Button>
            <Button variant="outline" onClick={() => exportDoc.mutate('docx')} disabled={exportDoc.isPending}>
              Exportar Word
            </Button>
          </div>
        </div>

        {/* Preview A4 en vivo (sticky en pantallas grandes) */}
        <div className="xl:sticky xl:top-6 xl:self-start">
          <DocumentPreview
            schema={tpl.fieldsSchema}
            data={data}
            templateName={doc.templateName}
            correlative={doc.correlative}
            unit={me?.unit ? { name: me.unit.name, sigla: me.unit.sigla } : null}
          />
        </div>
      </div>

      {/* Asistente ESCRIBA */}
      <div className="mt-8">
        {tpl.aiAllowed ? (
          <AiPanel documentId={doc.id} caseId={doc.caseId} />
        ) : (
          <p className="rounded-lg border border-border bg-surface-1 p-4 text-sm text-text-tertiary">
            Este formato (inteligencia) no admite asistencia de IA por normativa.
          </p>
        )}
      </div>
    </div>
  );
}
