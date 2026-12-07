import { ArrowLeft, LockKeyhole } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";

import { getAdminSession } from "@/lib/admin-session";

import { loginAction } from "./actions";

export const dynamic = "force-dynamic";

const messages: Record<string, string> = {
  missing: "Ingresa tu correo y contraseña.",
  invalid: "El correo o la contraseña no son correctos.",
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const session = await getAdminSession();

  if (session) {
    redirect("/admin");
  }

  const { error } = await searchParams;
  const errorMessage = error ? messages[error] : null;

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        <Link
          href="/es"
          className="mb-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-ink-soft transition-colors hover:text-navy"
        >
          <ArrowLeft aria-hidden="true" className="size-4" strokeWidth={1.8} />
          Volver al sitio
        </Link>

        <div className="border border-navy/10 bg-white p-8 shadow-[var(--shadow-card)] sm:p-10">
          <span className="inline-flex size-12 items-center justify-center rounded-full bg-navy/10 text-navy">
            <LockKeyhole
              aria-hidden="true"
              className="size-5"
              strokeWidth={1.7}
            />
          </span>
          <h1 className="mt-6 font-display text-3xl leading-tight text-navy">
            Panel de admisiones
          </h1>
          <p className="mt-2 text-sm text-ink-soft">
            Ingresa para ver y exportar las solicitudes de pre-inscripción.
          </p>

          {errorMessage && (
            <div
              role="alert"
              className="mt-6 border border-red-200 bg-red-50 p-4 text-sm text-red-800"
            >
              {errorMessage}
            </div>
          )}

          <form action={loginAction} className="mt-7 space-y-5">
            <div>
              <label
                htmlFor="email"
                className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-navy"
              >
                Correo electrónico
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="username"
                required
                placeholder="admin@jola.local"
                className="mt-2 w-full border border-navy/15 bg-white px-4 py-3 text-sm text-navy outline-none transition-colors placeholder:text-navy/30 focus:border-teal focus:ring-2 focus:ring-teal/15"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-navy"
              >
                Contraseña
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="mt-2 w-full border border-navy/15 bg-white px-4 py-3 text-sm text-navy outline-none transition-colors placeholder:text-navy/30 focus:border-teal focus:ring-2 focus:ring-teal/15"
              />
            </div>

            <button
              type="submit"
              className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-navy px-6 py-3 text-[0.66rem] font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-navy-deep"
            >
              Ingresar
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
