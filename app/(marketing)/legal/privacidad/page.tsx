export default function PrivacidadPage() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-20">
      <h1 className="font-display text-3xl text-text-primary">Política de privacidad</h1>
      <div className="mt-6 space-y-4 text-text-secondary">
        <p>
          DOCPOL trata datos personales conforme a la Ley N° 29733 de Protección de Datos Personales
          y su reglamento. Los documentos pueden contener datos de terceros que el efectivo registra
          en ejercicio de su función.
        </p>
        <p>
          Los datos personales se cifran en reposo (AES-256-GCM por campo) y nunca se envían en claro
          a proveedores de IA: toda asistencia pasa por un proceso de seudonimización dentro de
          nuestro backend.
        </p>
        <p className="text-sm text-text-tertiary">
          Contenido preliminar — la versión legal definitiva será revisada por asesoría antes del
          lanzamiento público (plan/09, Fase 2).
        </p>
      </div>
    </section>
  );
}
