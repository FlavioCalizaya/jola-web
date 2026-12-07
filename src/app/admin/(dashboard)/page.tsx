import { Download, Inbox, Search } from "lucide-react";
import Link from "next/link";

import {
  isPreInscriptionStatus,
  preInscriptionStatusClasses,
  preInscriptionStatusLabels,
  preInscriptionStatusOrder,
} from "@/lib/pre-inscription-status";
import {
  getPreInscriptionCounts,
  listPreInscriptions,
} from "@/services/pre-inscriptions";

export const dynamic = "force-dynamic";

type PageProps = {
  searchParams: Promise<{ status?: string; q?: string }>;
};

function formatDate(value: Date) {
  return value.toLocaleDateString("es-BO", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default async function AdminDashboardPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const query = params.q?.trim() ?? "";
  const status =
    params.status && isPreInscriptionStatus(params.status)
      ? params.status
      : undefined;

  const [{ counts, total }, applications] = await Promise.all([
    getPreInscriptionCounts(),
    listPreInscriptions({ status, query: query || undefined }),
  ]);

  const stats = [
    { label: "Total", value: total, accent: "text-navy" },
    { label: "Nuevas", value: counts.NEW ?? 0, accent: "text-teal-deep" },
    {
      label: "En revisión",
      value: counts.REVIEWING ?? 0,
      accent: "text-[#7a5c22]",
    },
    {
      label: "Admitidas",
      value: counts.ADMITTED ?? 0,
      accent: "text-emerald-700",
    },
  ];

  const exportParams = new URLSearchParams();
  if (query) exportParams.set("q", query);
  if (status) exportParams.set("status", status);
  const exportQuery = exportParams.toString();
  const exportHref = exportQuery ? `/admin/export?${exportQuery}` : "/admin/export";

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[0.62rem] font-bold uppercase tracking-[0.2em] text-teal-deep">
            Pre-inscripciones
          </p>
          <h1 className="mt-2 font-display text-4xl leading-tight text-navy">
            Solicitudes recibidas
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-ink-soft">
            Todas las solicitudes enviadas desde el formulario web. Puedes
            abrir cada una para ver el detalle y actualizar su estado.
          </p>
        </div>
        <Link
          href={exportHref}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-[0.64rem] font-bold uppercase tracking-[0.16em] text-navy-deep transition-colors hover:bg-gold-soft"
        >
          <Download aria-hidden="true" className="size-4" />
          Exportar solicitudes
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="border border-navy/10 bg-white p-5"
          >
            <p className="text-[0.58rem] font-bold uppercase tracking-[0.16em] text-ink-soft">
              {stat.label}
            </p>
            <p className={`mt-2 font-display text-4xl ${stat.accent}`}>
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      <form
        method="get"
        className="flex flex-col gap-3 border border-navy/10 bg-white p-4 sm:flex-row sm:items-center"
      >
        <div className="relative flex-1">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-navy/35"
          />
          <input
            type="search"
            name="q"
            defaultValue={query}
            placeholder="Buscar por estudiante, tutor, teléfono o colegio…"
            className="w-full border border-navy/15 bg-white py-2.5 pl-9 pr-3 text-sm text-navy outline-none transition-colors placeholder:text-navy/30 focus:border-teal focus:ring-2 focus:ring-teal/15"
          />
        </div>
        <select
          name="status"
          defaultValue={status ?? ""}
          className="border border-navy/15 bg-white px-3 py-2.5 text-sm text-navy outline-none focus:border-teal focus:ring-2 focus:ring-teal/15"
        >
          <option value="">Todos los estados</option>
          {preInscriptionStatusOrder.map((value) => (
            <option key={value} value={value}>
              {preInscriptionStatusLabels[value]}
            </option>
          ))}
        </select>
        <button
          type="submit"
          className="inline-flex min-h-10 items-center justify-center rounded-full bg-navy px-5 py-2.5 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-navy-deep"
        >
          Filtrar
        </button>
        {(query || status) && (
          <Link
            href="/admin"
            className="text-center text-[0.62rem] font-bold uppercase tracking-[0.16em] text-navy/50 underline underline-offset-4 hover:text-navy"
          >
            Limpiar
          </Link>
        )}
      </form>

      {applications.length === 0 ? (
        <div className="flex flex-col items-center justify-center border border-dashed border-navy/20 bg-white/60 px-6 py-20 text-center">
          <span className="flex size-14 items-center justify-center rounded-full bg-navy/5 text-navy/40">
            <Inbox aria-hidden="true" className="size-6" strokeWidth={1.6} />
          </span>
          <h2 className="mt-5 font-display text-2xl text-navy">
            No hay solicitudes que mostrar
          </h2>
          <p className="mt-2 max-w-md text-sm text-ink-soft">
            Cuando una familia envíe el formulario de pre-inscripción, la
            solicitud aparecerá aquí y también llegará por correo.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto border border-navy/10 bg-white">
          <table className="w-full min-w-[52rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-navy/10 bg-navy/[0.03] text-[0.58rem] uppercase tracking-[0.14em] text-ink-soft">
                <th className="px-4 py-3 font-bold">Recibida</th>
                <th className="px-4 py-3 font-bold">Estudiante</th>
                <th className="px-4 py-3 font-bold">Grado actual</th>
                <th className="px-4 py-3 font-bold">Padre/Madre/Tutor</th>
                <th className="px-4 py-3 font-bold">Teléfono</th>
                <th className="px-4 py-3 font-bold">Estado</th>
                <th className="px-4 py-3 text-right font-bold">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((application) => (
                <tr
                  key={application.id}
                  className="border-b border-navy/5 last:border-b-0 hover:bg-mist/60"
                >
                  <td className="whitespace-nowrap px-4 py-3 text-xs text-ink-soft">
                    {formatDate(application.createdAt)}
                  </td>
                  <td className="px-4 py-3 font-semibold text-navy">
                    {application.studentName}
                  </td>
                  <td className="px-4 py-3 text-ink-soft">
                    {application.currentGrade}
                  </td>
                  <td className="px-4 py-3 text-ink-soft">
                    {application.guardianName}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-ink-soft">
                    {application.phone}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex rounded-full border px-2.5 py-1 text-[0.58rem] font-bold uppercase tracking-[0.1em] ${preInscriptionStatusClasses[application.status]}`}
                    >
                      {preInscriptionStatusLabels[application.status]}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link
                      href={`/admin/solicitudes/${application.id}`}
                      className="inline-flex items-center rounded-full border border-navy/15 px-3 py-1.5 text-[0.58rem] font-bold uppercase tracking-[0.12em] text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white"
                    >
                      Ver detalle
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
