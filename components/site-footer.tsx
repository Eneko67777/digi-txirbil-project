import { ThemeSwitcher } from "@/components/theme-switcher";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t bg-slate-950 text-slate-300">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-8 text-xs md:px-8 md:flex-row md:items-center md:justify-between">
        <p>TXIRBIL Mecanizados S.L. · Empresa ficticia con fines educativos</p>
        <div className="flex items-center gap-2">
          <span className="text-slate-500">Tema</span>
          <ThemeSwitcher />
        </div>
      </div>
    </footer>
  );
}
