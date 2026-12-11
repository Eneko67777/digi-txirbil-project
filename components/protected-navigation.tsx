"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  ClipboardList,
  Factory,
  LayoutDashboard,
  Menu,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { LogoutButton } from "@/components/logout-button";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const enlaces = [
  {
    titulo: "Panel de control",
    href: "/protected",
    icon: LayoutDashboard,
  },
  {
    titulo: "Órdenes de fabricación",
    href: "/protected/ordenes",
    icon: ClipboardList,
  },
  {
    titulo: "Partes e incidencias",
    href: "/protected/planta",
    icon: Factory,
  },
  {
    titulo: "Calidad",
    href: "/protected/calidad",
    icon: ShieldCheck,
  },
  {
    titulo: "Asistente IA",
    href: "/protected/asistente",
    icon: Sparkles,
  },
];

function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      href="/protected"
      onClick={onClick}
      className="flex items-center gap-3 font-bold"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-sm bg-slate-950 text-sm text-amber-400">
        TX
      </span>
      <span>
        TXIRBIL
        <span className="ml-2 font-normal text-muted-foreground">
          Planta 4.0
        </span>
      </span>
    </Link>
  );
}

export function ProtectedNavigation() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="flex h-16 items-center justify-between border-b px-4 md:hidden">
        <Brand />
        <Button
          type="button"
          variant="outline"
          size="icon"
          className="h-11 w-11"
          aria-label="Abrir menú de navegación"
          aria-expanded={isOpen}
          aria-controls="protected-sidebar"
          onClick={() => setIsOpen(true)}
        >
          <Menu aria-hidden="true" />
        </Button>
      </div>

      {isOpen && (
        <button
          type="button"
          aria-label="Cerrar menú de navegación"
          className="fixed inset-0 z-40 bg-slate-950/50 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside
        id="protected-sidebar"
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r bg-background p-4 transition-transform md:sticky md:top-0 md:h-screen md:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0",
        )}
      >
        <div className="flex h-12 items-center justify-between">
          <Brand onClick={() => setIsOpen(false)} />
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Cerrar menú"
            className="h-11 w-11 md:hidden"
            onClick={() => setIsOpen(false)}
          >
            <X aria-hidden="true" />
          </Button>
        </div>

        <p className="mb-3 mt-10 px-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          Navegación
        </p>
        <nav aria-label="Navegación principal" className="space-y-1">
          {enlaces.map(({ titulo, href, icon: Icon }) => {
            const activo =
              href === "/protected"
                ? pathname === href
                : pathname.startsWith(href);

            return (
              <Link
                key={href}
                href={href}
                aria-current={activo ? "page" : undefined}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
                  activo
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground",
                )}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {titulo}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto border-t pt-4 [&>button]:min-h-11 [&>button]:w-full [&>button]:justify-start">
          <LogoutButton />
        </div>
      </aside>
    </>
  );
}
