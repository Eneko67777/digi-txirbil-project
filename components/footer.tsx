import Link from "next/link";
import { ThemeSwitcher } from "@/components/theme-switcher";

const enlacesLegales = [
  { href: "/legal/aviso-legal", texto: "Aviso legal" },
  { href: "/legal/privacidad", texto: "Política de privacidad" },
  { href: "/legal/cookies", texto: "Política de cookies" },
];

export function Footer() {
  const anioActual = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t bg-slate-950 text-slate-300">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-8 text-xs md:flex-row md:items-center md:justify-between md:px-8">
        <div className="space-y-2">
          <p>© {anioActual} TXIRBIL Mecanizados S.L.</p>
          <p className="text-slate-400">
            Mecanizado de precisión e ingeniería industrial en Bizkaia.
          </p>
        </div>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
          <nav aria-label="Enlaces legales" className="flex flex-wrap gap-4">
            {enlacesLegales.map(({ href, texto }) => (
              <Link
                key={href}
                href={href}
                className="inline-flex min-h-11 items-center transition-colors hover:text-white hover:underline"
              >
                {texto}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <span className="text-slate-400">Tema</span>
            <ThemeSwitcher />
          </div>
        </div>
      </div>
    </footer>
  );
}
