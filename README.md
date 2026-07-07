# DOCPOL — Frontend (Next.js 15)

Web app del SaaS. Next.js 15 (App Router) + React 19 + Tailwind CSS 4 + TanStack Query + Motion/GSAP/Lenis. Asistente-mascota **ESCRIBA** (SVG interactivo + renders 3D). Diseño premium verde-institucional/dorado.

## 🚀 Despliegue en Railway

Listo con **`Dockerfile`** (Next standalone) y **`railway.json`**. Define **una** variable de servicio, que se hornea en build:

```
NEXT_PUBLIC_API_URL = https://<tu-api>.up.railway.app
```

> Es build-time: si cambias la URL de la API, **redeploy** del frontend. Guía completa (incluye backend): `DEPLOY-RAILWAY.md` en el repo del API (DocpolBack).

## Puesta en marcha (dev)

```bash
cp .env.example .env.local
npm install
npm run dev          # http://localhost:3100
```

Requiere el backend en `http://localhost:3000` para las llamadas a la API.

## Comandos

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Dev server (puerto 3100) |
| `npm run build` | Build de producción |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint (flat config) |
| `npm run generate:api` | Genera el cliente tipado desde `/api/docs-json` (backend debe estar arriba) |

## Sistema de diseño

Tokens en `app/globals.css` (`@theme` de Tailwind v4) — **fuente única**, copiados de `../plan/04-frontend.md §0.1`:

- Superficies verde-institucional oscuro (`--color-bg #0C120F`, `surface-1/2`), papel (`--color-paper`).
- Marca `--color-brand #1E5C46`; acento dorado `--color-accent #D8B24A` (**solo** CTA primario, asistente ESCRIBA y saldo de créditos — regla 60-30-10).
- Tipografías: **Fraunces** (display), **Hanken Grotesk** (cuerpo), **JetBrains Mono** (correlativos/DNI/fechas). Inyectadas por `next/font` en `app/layout.tsx`.

Prohibido: Inter como protagonista, gradientes morados.

## Estructura de rutas (Fase 0)

```
app/
├── (marketing)/         # público: landing, precios, legal
├── (auth)/              # login, registro (skeleton — lógica en Fase 1)
└── (app)/               # shell autenticado: sidebar + topbar (saldo créditos) + panel ESCRIBA
    └── inicio/
components/ui/           # primitivos (Button con cva)
lib/
├── utils.ts             # cn()
└── api/                 # http-client.ts (mutator orval) + generated/ (autogenerado, gitignored)
```

Rutas de dominio (`casos`, `documentos`, `agenda`, `manual`, `cuenta`, editor) se implementan en Fase 1+.
