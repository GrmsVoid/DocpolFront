import { Fragment, type ReactNode } from 'react';

/**
 * Render Markdown mínimo y seguro (sin dependencias ni dangerouslySetInnerHTML) para
 * las respuestas de la IA: encabezados, **negrita**, `código`, listas y párrafos.
 * Resalta además las citas de página (pág. N) y los marcadores seudónimos [TOKEN].
 */
function renderInline(text: string, keyBase: string): ReactNode[] {
  // Tokeniza por: **negrita**, `código`, (pág. N), [TOKEN_1]
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\(pág\. \d+\)|\[[A-ZÁÉÍÓÚÑ]+_\d+\])/g);
  return parts.filter(Boolean).map((p, i) => {
    const key = `${keyBase}-${i}`;
    if (/^\*\*[^*]+\*\*$/.test(p))
      return (
        <strong key={key} className="font-semibold text-text-primary">
          {p.slice(2, -2)}
        </strong>
      );
    if (/^`[^`]+`$/.test(p))
      return (
        <code key={key} className="rounded bg-surface-2 px-1 py-0.5 font-mono text-xs text-accent">
          {p.slice(1, -1)}
        </code>
      );
    if (/^\(pág\. \d+\)$/.test(p))
      return (
        <span key={key} className="font-mono text-xs text-accent">
          {p}
        </span>
      );
    if (/^\[[A-ZÁÉÍÓÚÑ]+_\d+\]$/.test(p))
      return (
        <span key={key} className="font-mono text-xs text-accent">
          {p}
        </span>
      );
    return <Fragment key={key}>{p}</Fragment>;
  });
}

export function Markdown({ content, className }: { content: string; className?: string }) {
  const lines = content.replace(/\r/g, '').split('\n');
  const blocks: ReactNode[] = [];
  let list: { ordered: boolean; items: string[] } | null = null;
  let para: string[] = [];

  const flushPara = () => {
    if (para.length) {
      blocks.push(
        <p key={`p${blocks.length}`} className="leading-relaxed">
          {renderInline(para.join(' '), `p${blocks.length}`)}
        </p>,
      );
      para = [];
    }
  };
  const flushList = () => {
    if (list) {
      const Tag = list.ordered ? 'ol' : 'ul';
      const items = list.items;
      blocks.push(
        <Tag
          key={`l${blocks.length}`}
          className={list.ordered ? 'ml-5 list-decimal space-y-1' : 'ml-5 list-disc space-y-1'}
        >
          {items.map((it, i) => (
            <li key={i} className="leading-relaxed marker:text-accent">
              {renderInline(it, `l${blocks.length}-${i}`)}
            </li>
          ))}
        </Tag>,
      );
      list = null;
    }
  };

  for (const raw of lines) {
    const line = raw.trimEnd();
    const h = /^(#{1,4})\s+(.*)$/.exec(line);
    const ul = /^[-*]\s+(.*)$/.exec(line);
    const ol = /^\d+\.\s+(.*)$/.exec(line);

    if (h) {
      flushPara();
      flushList();
      blocks.push(
        <h3 key={`h${blocks.length}`} className="font-display text-base text-text-primary">
          {renderInline(h[2].replace(/\*\*/g, ''), `h${blocks.length}`)}
        </h3>,
      );
    } else if (ul) {
      flushPara();
      if (!list || list.ordered) {
        flushList();
        list = { ordered: false, items: [] };
      }
      list.items.push(ul[1]);
    } else if (ol) {
      flushPara();
      if (!list || !list.ordered) {
        flushList();
        list = { ordered: true, items: [] };
      }
      list.items.push(ol[1]);
    } else if (line.trim() === '') {
      flushPara();
      flushList();
    } else {
      flushList();
      para.push(line);
    }
  }
  flushPara();
  flushList();

  return <div className={className}>{blocks}</div>;
}
