'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import Image from 'next/image';
import { useState } from 'react';
import { BookOpen, Sparkles } from 'lucide-react';
import { api, ManualAnswer } from '@/lib/api/docpol';
import { HttpError } from '@/lib/api/http-client';
import { Markdown } from '@/components/Markdown';

interface Turn {
  question: string;
  answer?: ManualAnswer;
  error?: string;
  pending?: boolean;
}

const SUGERENCIAS = [
  '¿Qué márgenes debe tener un documento policial?',
  '¿Qué estructura tiene el Informe Policial (F46)?',
  '¿Cómo se numeran los documentos?',
  '¿Qué datos lleva un Acta de Detención?',
];

export default function ManualPage() {
  const qc = useQueryClient();
  const [input, setInput] = useState('');
  const [turns, setTurns] = useState<Turn[]>([]);

  const { data: status } = useQuery({ queryKey: ['manual-status'], queryFn: api.getManualStatus });

  const ask = useMutation({
    mutationFn: (question: string) => api.askManual(question),
    onMutate: (question) => {
      setTurns((t) => [...t, { question, pending: true }]);
      setInput('');
    },
    onSuccess: (answer) => {
      setTurns((t) => t.map((x, i) => (i === t.length - 1 ? { ...x, answer, pending: false } : x)));
      void qc.invalidateQueries({ queryKey: ['me'] });
    },
    onError: (e) => {
      const error =
        e instanceof HttpError && e.status === 402
          ? 'No te quedan créditos para consultar el manual.'
          : 'No se pudo consultar el manual.';
      setTurns((t) => t.map((x, i) => (i === t.length - 1 ? { ...x, error, pending: false } : x)));
    },
  });

  const submit = (q: string) => {
    if (q.trim() && !ask.isPending) ask.mutate(q.trim());
  };

  return (
    <div className="mx-auto max-w-3xl">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-accent/20 bg-accent/10 text-accent">
            <BookOpen className="size-5" />
          </span>
          <div>
            <h1 className="font-display text-2xl text-text-primary">Chat del Manual</h1>
            <p className="mt-1 text-sm text-text-secondary">
              Consulta el Manual de Documentación Policial (R.D. N°776-2016) con respuestas citadas
              por página. Cada consulta cuesta 1 crédito.
            </p>
          </div>
        </div>
        {status && (
          <span
            className="shrink-0 rounded-full border border-border bg-surface-2 px-3 py-1 text-[11px] text-text-tertiary"
            title={`${status.chunks} fragmentos indexados · versión ${status.manualVersion}`}
          >
            {status.chunks} fragmentos
          </span>
        )}
      </div>

      {status && !status.llmOnline && (
        <p className="mt-4 rounded-md border border-warning/30 bg-warning/10 px-3 py-2 text-xs text-warning">
          Modo offline: configura OPENROUTER_API_KEY en el backend para respuestas redactadas por IA.
          La búsqueda de fragmentos ya funciona.
        </p>
      )}

      {/* Conversación */}
      <div className="mt-6 space-y-6">
        {turns.length === 0 && (
          <div className="card-premium relative overflow-hidden p-4">
            <div className="pointer-events-none absolute -right-8 -top-10 hidden size-44 sm:block">
              <Image
                src="/illus/manual-book.png"
                alt=""
                fill
                sizes="176px"
                className="mask-feather-soft select-none object-cover opacity-90"
                draggable={false}
              />
            </div>
            <p className="text-sm text-text-secondary">Prueba con una de estas preguntas:</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {SUGERENCIAS.map((s) => (
                <button
                  key={s}
                  onClick={() => submit(s)}
                  className="rounded-full border border-border bg-surface-2 px-3 py-1.5 text-xs text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {turns.map((turn, i) => (
          <div key={i} className="space-y-3">
            <div className="text-right">
              <div className="inline-block max-w-[85%] rounded-lg bg-surface-2 px-3 py-2 text-sm text-text-primary">
                {turn.question}
              </div>
            </div>

            {turn.pending && (
              <p className="text-sm text-text-tertiary">Buscando en el manual…</p>
            )}
            {turn.error && <p className="text-sm text-danger">{turn.error}</p>}

            {turn.answer && (
              <div className="rounded-xl border border-accent/20 bg-accent/5 p-4">
                <div className="mb-2 flex items-center gap-1.5 text-[11px] font-medium text-accent">
                  <Sparkles className="size-3.5" /> Respuesta del manual
                </div>
                <Markdown
                  content={turn.answer.answer}
                  className="space-y-3 text-sm leading-relaxed text-text-secondary"
                />

                {turn.answer.citations.length > 0 && (
                  <div className="mt-4 border-t border-border pt-3">
                    <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-text-tertiary">
                      Fuentes en el manual
                    </p>
                    <ul className="space-y-2">
                      {turn.answer.citations.map((c) => (
                        <li key={c.n} className="flex gap-2 text-xs text-text-tertiary">
                          <span className="mt-0.5 shrink-0 rounded bg-surface-2 px-1.5 py-0.5 font-mono text-accent">
                            pág. {c.page}
                          </span>
                          <span>
                            {c.section && <span className="text-text-secondary">{c.section}. </span>}
                            {c.snippet}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Entrada */}
      <form
        className="sticky bottom-24 mt-6 flex items-end gap-2 rounded-lg bg-bg py-3 md:bottom-0"
        onSubmit={(e) => {
          e.preventDefault();
          submit(input);
        }}
      >
        <textarea
          rows={2}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              submit(input);
            }
          }}
          placeholder="Pregunta sobre formatos, márgenes, estructura, artículos…"
          className="input-premium flex-1 resize-none rounded-md px-3 py-2 text-sm text-text-primary placeholder:text-text-tertiary"
        />
        <button
          type="submit"
          disabled={ask.isPending || !input.trim()}
          className="whitespace-nowrap rounded-md bg-accent px-4 py-2 text-sm font-semibold text-[#1a1e1b] transition-colors hover:bg-accent-hover disabled:opacity-50"
        >
          Preguntar · 1
        </button>
      </form>
    </div>
  );
}
