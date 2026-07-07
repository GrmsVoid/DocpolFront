import { defineConfig } from 'orval';

// Genera el cliente tipado + tipos desde el OpenAPI del backend (ADR-005).
// El backend expone el spec en /api/docs-json. Ejecutar: npm run generate:api
// (requiere el backend corriendo en API_URL). NUNCA duplicar tipos a mano.
export default defineConfig({
  docpol: {
    input: {
      target: process.env.OPENAPI_URL ?? 'http://localhost:3000/api/docs-json',
    },
    output: {
      mode: 'tags-split',
      target: 'lib/api/generated',
      schemas: 'lib/api/model',
      client: 'react-query',
      clean: true,
      prettier: true,
      override: {
        mutator: {
          path: 'lib/api/http-client.ts',
          name: 'httpClient',
        },
      },
    },
  },
});
