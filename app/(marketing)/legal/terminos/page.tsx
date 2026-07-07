export default function TerminosPage() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-20">
      <h1 className="font-display text-3xl text-text-primary">Términos de servicio</h1>
      <div className="mt-6 space-y-4 text-text-secondary">
        <p>
          DOCPOL es una herramienta privada de apoyo a la redacción de documentación policial. No es
          un sistema oficial de la Policía Nacional del Perú.
        </p>
        <p>
          El contenido de los documentos y su uso son responsabilidad exclusiva del efectivo, quien
          declara estar legitimado por su función para tratar los datos que registra.
        </p>
        <p className="text-sm text-text-tertiary">
          Contenido preliminar — versión definitiva pendiente de revisión legal (plan/09, Fase 2).
        </p>
      </div>
    </section>
  );
}
