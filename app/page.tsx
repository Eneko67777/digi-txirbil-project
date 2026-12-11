import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  ArrowRight,
  CarFront,
  Cog,
  Factory,
  Gauge,
  Plane,
  ScanLine,
  Settings,
  ShieldCheck,
  TrainFront,
  Zap,
  Wrench,
} from "lucide-react";
import Link from "next/link";

const sectores = [
  {
    nombre: "Aeronáutica",
    descripcion: "Componentes de precisión para aplicaciones de alta exigencia.",
    icon: Plane,
  },
  {
    nombre: "Automoción",
    descripcion: "Piezas mecanizadas con calidad y repetibilidad de proceso.",
    icon: CarFront,
  },
  {
    nombre: "Energía",
    descripcion: "Soluciones para equipos de generación y sistemas energéticos.",
    icon: Zap,
  },
  {
    nombre: "Maquinaria industrial",
    descripcion: "Fabricación a plano para conjuntos y equipos industriales.",
    icon: Factory,
  },
  {
    nombre: "Ferroviario",
    descripcion: "Mecanizado fiable para componentes técnicos y seguros.",
    icon: TrainFront,
  },
];

const capacidades = [
  {
    nombre: "Mecanizado CNC de 3 ejes",
    descripcion: "Centros verticales para operaciones de fresado de precisión.",
    icon: Cog,
  },
  {
    nombre: "Mecanizado CNC de 5 ejes",
    descripcion: "Geometrías complejas en una misma preparación de pieza.",
    icon: Settings,
  },
  {
    nombre: "Torneado CNC",
    descripcion: "Tornos de 2 ejes, herramienta motorizada y cabezal móvil.",
    icon: Gauge,
  },
  {
    nombre: "Rectificado",
    descripcion: "Rectificado cilíndrico CNC para acabados de precisión.",
    icon: Wrench,
  },
  {
    nombre: "Metrología tridimensional",
    descripcion: "Control dimensional para verificar las piezas fabricadas.",
    icon: ScanLine,
  },
];

const maquinas = [
  ["TC-01", "Torno CNC 2 ejes", "2012"],
  ["TC-02", "Torno CNC con herramienta motorizada", "2019"],
  ["TC-03", "Torno CNC de cabezal móvil", "2021"],
  ["CM-01", "Centro de mecanizado vertical 3 ejes", "2015"],
  ["CM-02", "Centro de mecanizado vertical 3 ejes", "2020"],
  ["CM-03", "Centro de mecanizado 5 ejes", "2009"],
  ["RE-01", "Rectificadora cilíndrica CNC", "2014"],
  ["FC-01", "Fresadora convencional", "1998"],
];

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col overflow-hidden">
      <SiteHeader />

      <section className="relative border-b bg-slate-950 text-white">
        <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.12)_1px,transparent_1px)] [background-size:44px_44px]" />
        <div className="relative mx-auto grid min-h-[520px] max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-[1.15fr_.85fr] md:px-8">
          <div>
            <div className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-amber-400">
              <span className="h-px w-10 bg-amber-400" />
              Fabricación industrial desde 1994
            </div>
            <h1 className="max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Mecanizado de precisión para la industria.
              <span className="block text-slate-300">
                Fiabilidad en cada pieza.
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              Desde 1994, convertimos planos exigentes en componentes fiables
              mediante experiencia, tecnología CNC y control de calidad.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/protected"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-amber-400 px-6 text-sm font-bold text-slate-950 transition-colors hover:bg-amber-300"
              >
                Acceso a planta
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#quienes-somos"
                className="inline-flex min-h-12 items-center justify-center rounded-md border border-white/20 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Conocer TXIRBIL
              </a>
            </div>
          </div>

          <div className="relative mx-auto hidden w-full max-w-md md:block">
            <div className="absolute -inset-6 rounded-full bg-amber-400/10 blur-3xl" />
            <div className="relative border border-white/10 bg-slate-900/80 p-5 shadow-2xl backdrop-blur">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-400">
                    Capacidad productiva
                  </p>
                  <p className="mt-1 font-semibold">TXIRBIL / Bizkaia</p>
                </div>
                <Factory className="h-5 w-5 text-amber-400" />
              </div>
              <div className="grid grid-cols-2 gap-px bg-white/10">
                {[
                  ["8", "máquinas"],
                  ["3", "turnos"],
                  ["34", "personas"],
                  ["1994", "fundación"],
                ].map(([valor, etiqueta]) => (
                  <div key={etiqueta} className="bg-slate-900 p-5">
                    <p className="text-2xl font-bold text-amber-400">{valor}</p>
                    <p className="mt-1 text-xs uppercase tracking-wider text-slate-400">
                      {etiqueta}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {["Mecanizado CNC", "Calidad", "Trazabilidad"].map((item) => (
                  <span
                    key={item}
                    className="border border-white/10 bg-slate-950/70 px-3 py-2 text-xs font-medium text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="quienes-somos" className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8 md:py-20">
        <div className="grid gap-10 md:grid-cols-[.75fr_1.25fr] md:items-start">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-600">
              Quiénes somos
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Fabricación que convierte el plano en resultado.
            </h2>
          </div>
          <div className="grid gap-5 text-base leading-7 text-muted-foreground sm:grid-cols-2">
            <p>
              Somos un taller familiar de mecanizado de precisión situado en
              Bizkaia. Desde 1994 fabricamos piezas a plano para sectores
              industriales exigentes, con fiabilidad y atención a cada detalle.
            </p>
            <p>
              Combinamos experiencia técnica, medios CNC y control de calidad
              para acompañar cada proyecto desde el plano hasta la pieza
              terminada.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Factory, valor: "34", etiqueta: "profesionales" },
            { icon: Gauge, valor: "8", etiqueta: "máquinas" },
            { icon: Wrench, valor: "3", etiqueta: "turnos" },
            { icon: ShieldCheck, valor: "ISO 9001", etiqueta: "certificada" },
          ].map(({ icon: Icon, valor, etiqueta }) => (
            <div key={etiqueta} className="bg-card p-5">
              <Icon className="h-5 w-5 text-amber-600" />
              <p className="mt-5 text-2xl font-bold">{valor}</p>
              <p className="mt-1 text-sm text-muted-foreground">{etiqueta}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y bg-muted/40">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-600">
                Aplicaciones
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight">
                Sectores que atendemos
              </h2>
            </div>
            <Settings className="hidden h-10 w-10 text-muted-foreground/30 sm:block" />
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {sectores.map(({ nombre, descripcion, icon: Icon }) => (
              <article
                key={nombre}
                className="group rounded-lg border bg-card p-5 transition-transform hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-md bg-slate-950 text-amber-400">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-6 text-lg font-bold">{nombre}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {descripcion}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="parque" className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8 md:py-20">
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-600">
            Instalaciones
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight">
            Parque de máquinas y capacidades
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {capacidades.map(({ nombre, descripcion, icon: Icon }) => (
            <article key={nombre} className="rounded-lg border bg-card p-5">
              <Icon className="h-6 w-6 text-amber-600" aria-hidden="true" />
              <h3 className="mt-4 font-bold">{nombre}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {descripcion}
              </p>
            </article>
          ))}
        </div>
        <div className="mt-8 overflow-x-auto rounded-lg border">
          <table className="w-full min-w-[32rem] text-left text-sm">
            <thead className="bg-slate-950 text-white">
              <tr>
                <th className="px-5 py-4 font-semibold">Código</th>
                <th className="px-5 py-4 font-semibold">Máquina</th>
                <th className="px-5 py-4 text-right font-semibold">Año</th>
              </tr>
            </thead>
            <tbody>
              {maquinas.map(([codigo, nombre, anio]) => (
                <tr
                  key={codigo}
                  className="border-t transition-colors hover:bg-muted/50"
                >
                  <td className="px-5 py-4 font-bold text-amber-700 dark:text-amber-400">
                    {codigo}
                  </td>
                  <td className="px-5 py-4">{nombre}</td>
                  <td className="px-5 py-4 text-right tabular-nums text-muted-foreground">
                    {anio}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
