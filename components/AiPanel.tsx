'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { api } from '@/lib/api/docpol';
import { HttpError } from '@/lib/api/http-client';
import { Markdown } from '@/components/Markdown';
import { EscribaMascot } from '@/components/brand/EscribaMascot';

export function AiPanel({ documentId, caseId }: { documentId: string; caseId: string | null }) {
  const qc = useQueryClient();
  const [input, setInput] = useState('');
  const [error, setError] = useState<string | null>(null);

  const { data: provider } = useQuery({ queryKey: ['ai-provider'], queryFn: api.getAiProvider });

  const { data: session } = useQuery({
    queryKey: ['ai-session', documentId],
    queryFn: () =>
      api.createAiSession({ documentId, caseId: caseId ?? undefined, purpose: 'redaccion' }),
    staleTime: Infinity,
  });

  const { data: messages = [] } = useQuery({
    queryKey: ['ai-messages', session?.id],
    queryFn: () => api.getAiMessages(session!.id),
    enabled: !!session,
  });

  const send = useMutation({
    mutationFn: () => api.sendAiMessage(session!.id, input),
    onSuccess: () => {
      setInput('');
      setError(null);
      void qc.invalidateQueries({ queryKey: ['ai-messages', session?.id] });
      void qc.invalidateQueries({ queryKey: ['me'] });
    },
    onError: (e) => {
      setError(
        e instanceof HttpError && e.status === 402
          ? 'No te quedan créditos para el asistente.'
          : 'No se pudo enviar el mensaje.',
      );
    },
  });

  return (
    <div className="card-premium p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <EscribaMascot size={44} mood={send.isPending ? 'writing' : 'idle'} />
          <span className="font-display text-sm text-text-primary">ESCRIBA</span>
          <span className="size-1.5 animate-pulse rounded-full bg-assistant" />
        </div>
        <span className="rounded-full border border-border bg-surface-2 px-2 py-0.5 text-[10px] text-text-tertiary">
          🔒 PII protegida
        </span>
      </div>

      {provider && !provider.online && (
        <p className="mt-2 rounded-md border border-warning/30 bg-warning/10 px-2 py-1 text-[11px] text-warning">
          Modo offline: configura OPENROUTER_API_KEY en el backend para respuestas reales.
        </p>
      )}

      <div className="mt-3 max-h-72 space-y-3 overflow-auto">
        {messages.length === 0 && (
          <p className="text-sm text-text-tertiary">
            Pídeme redactar los hechos, sugerir tipificación o mejorar la redacción. Tus datos
            personales se envían seudonimizados.
          </p>
        )}
        {messages.map((m) => (
          <div
            key={m.id}
            className={m.role === 'user' ? 'text-right' : 'text-left'}
          >
            <div
              className={`inline-block max-w-[90%] rounded-lg px-3 py-2 text-sm ${
                m.role === 'user'
                  ? 'whitespace-pre-wrap bg-surface-2 text-text-primary'
                  : 'border border-accent/20 bg-accent/5 text-left text-text-secondary'
              }`}
            >
              {m.role === 'assistant' ? (
                <Markdown content={m.content} className="space-y-2" />
              ) : (
                m.content
              )}
            </div>
          </div>
        ))}
        {send.isPending && (
          <div className="flex items-center gap-2 text-sm text-text-tertiary">
            <EscribaMascot size={30} mood="writing" follow={false} />
            ESCRIBA está redactando…
          </div>
        )}
      </div>

      {error && <p className="mt-2 text-sm text-danger">{error}</p>}

      <form
        className="mt-3 flex items-end gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          if (input.trim()) send.mutate();
        }}
      >
        <textarea
          rows={2}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Escribe tus notas o una instrucción…"
          className="input-premium flex-1 resize-none rounded-md px-3 py-2 text-sm text-text-primary placeholder:text-text-tertiary"
        />
        <button
          type="submit"
          disabled={send.isPending || !input.trim() || !session}
          className="whitespace-nowrap rounded-md bg-accent px-3 py-2 text-sm font-semibold text-[#1a1e1b] transition-colors hover:bg-accent-hover disabled:opacity-50"
        >
          Redactar · 1
        </button>
      </form>
    </div>
  );
}
