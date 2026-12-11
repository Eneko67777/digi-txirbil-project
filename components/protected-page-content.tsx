export function ProtectedPageContent({ title }: { title: string }) {
  return (
    <div className="space-y-8">
      <header className="space-y-2 border-b pb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-600">
          TXIRBIL Planta 4.0
        </p>
        <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
      </header>
      <section
        aria-label={`Contenido de ${title}`}
        className="min-h-[24rem] rounded-lg border border-dashed bg-card/50"
      />
    </div>
  );
}
