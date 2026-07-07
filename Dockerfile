# DOCPOL Web — imagen de producción (Next.js 15, salida standalone).

# ── Builder ───────────────────────────────────────────────────────────────────
FROM node:20-bookworm-slim AS builder
WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

# NEXT_PUBLIC_* se "hornea" en el bundle en BUILD-TIME. Railway pasa esta variable
# de servicio como build arg (declararla en el servicio Web). Si cambia la URL de la
# API, hay que RECONSTRUIR el frontend.
ARG NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

# ── Runtime ───────────────────────────────────────────────────────────────────
FROM node:20-bookworm-slim AS runtime
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# Salida standalone: server.js + node_modules mínimos. `public` y `.next/static`
# se copian aparte (no van dentro de standalone).
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

EXPOSE 3000
# server.js escucha en $PORT (Railway lo inyecta); por defecto 3000.
CMD ["node", "server.js"]
