import { ClipboardList, Download, LogOut } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";

import { getAdminSession } from "@/lib/admin-session";

import { logoutAction } from "../actions";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getAdminSession();

  if (!session) {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen">
      <header className="border-b border-white/10 bg-navy-deep text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <span className="flex size-10 items-center justify-center rounded-full bg-gold text-sm font-bold text-navy-deep">
              J
            </span>
            <div>
              <p className="text-[0.6rem] font-bold uppercase tracking-[0.2em] text-gold-soft">
                JOLA School
              </p>
              <p className="font-display text-xl leading-tight">
                Panel de admisiones
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/admin"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-[0.6rem] font-bold uppercase tracking-[0.14em] text-white/80 transition-colors hover:border-white/40 hover:text-white"
            >
              <ClipboardList aria-hidden="true" className="size-4" />
              Solicitudes
            </Link>
            <Link
              href="/admin/export"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-[0.6rem] font-bold uppercase tracking-[0.14em] text-white/80 transition-colors hover:border-white/40 hover:text-white"
            >
              <Download aria-hidden="true" className="size-4" />
              Exportar
            </Link>
            <form action={logoutAction}>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-[0.6rem] font-bold uppercase tracking-[0.14em] text-white/80 transition-colors hover:bg-white/20 hover:text-white"
              >
                <LogOut aria-hidden="true" className="size-4" />
                Salir
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {children}
      </main>

      <footer className="mx-auto max-w-7xl px-4 pb-10 text-xs text-ink-soft sm:px-6 lg:px-8">
        Sesión iniciada como {session.name} ({session.email}).
      </footer>
    </div>
  );
}
