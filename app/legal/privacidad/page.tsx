import Link from "next/link";

export default function PrivacidadPage() {
  return (
    <main className="mx-auto w-full max-w-4xl px-5 py-16 md:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-600">
        TXIRBIL Mecanizados S.L.
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight">
        Política de privacidad
      </h1>
      <div className="mt-8 rounded-lg border bg-card p-6">
        <p className="text-muted-foreground">
          El contenido legal de esta página está en redacción. Próximamente
          publicaremos aquí la información correspondiente.
        </p>
      </div>
      <Link
        href="/"
        className="mt-8 inline-flex text-sm font-medium underline underline-offset-4"
      >
        Volver al inicio
      </Link>
    </main>
  );
}
