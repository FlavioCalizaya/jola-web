import { ArrowLeft, Download, FileSpreadsheet, FileText, Table2 } from "lucide-react";
import Link from "next/link";

import { isPreInscriptionStatus } from "@/lib/pre-inscription-status";
import { listPreInscriptions } from "@/services/pre-inscriptions";

export const dynamic = "force-dynamic";

type PageProps = {
  searchParams: Promise<{ status?: string | string[]; q?: string | string[] }>;
};

function firstValue(value?: string | string[]) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function ExportPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const query = firstValue(params.q)?.trim() ?? "";
  const statusParam = firstValue(params.status) ?? "";
  const status = isPreInscriptionStatus(statusParam) ? statusParam : undefined;

  const exportParams = new URLSearchParams();
  if (query) exportParams.set("q", query);
  if (status) exportParams.set("status", status);
  const search = exportParams.toString();

  const applications = await listPreInscriptions({
    status,
    query: query || undefined,
  });

  const href = (format: string) =>
    `/admin/export/${format}${search ? `?${search}` : ""}`;

  const options = [
    {
      format: "csv",
      name: "CSV",
      extension: ".csv",
      icon: <Table2 aria-hidden="true" className="size-5" strokeWidth={1.7} />,
      description:
        "Archivo de texto separado por comas, ideal para importar a hojas de cálculo o sistemas externos.",
      detail: "UTF-8 con BOM para que los acentos se vean bien en Excel.",
      button: "Descargar CSV",
    },
    {
      format: "excel",
      name: "Excel",
      extension: ".xlsx",
      icon: (
        <FileSpreadsheet
          aria-hidden="true"
          className="size-5"
          strokeWidth={1.7}
        />
      ),
      description:
        "Libro de Excel real con encabezados destacados, columnas ajustadas y filtros activados.",
      detail: "Compatible con Excel, Google Sheets y LibreOffice.",
      button: "Descargar Excel",
    },
    {
      format: "pdf",
      name: "PDF",
      extension: ".pdf",
      icon: <FileText aria-hidden="true" className="size-5" strokeWidth={1.7} />,
      description:
        "Reporte listo para imprimir o compartir, con todas las solicitudes paginadas y un resumen por estado.",
      detail: "Incluye fecha de generación y marca de confidencialidad.",
      button: "Descargar PDF",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <Link
          href="/admin"
          className="inline-flex items-center gap-2 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-ink-soft transition-colors hover:text-navy"
        >
          <ArrowLeft aria-hidden="true" className="size-4" strokeWidth={1.8} />
          Volver a las solicitudes
        </Link>
        <p className="mt-5 text-[0.62rem] font-bold uppercase tracking-[0.2em] text-teal-deep">
          Descargas
        </p>
        <h1 className="mt-2 font-display text-4xl leading-tight text-navy">
          Exportar solicitudes
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-ink-soft">
          Elige el formato que necesitas. Los tres incluyen todos los campos
          del formulario de pre-inscripción.
        </p>
      </div>

      <div className="border border-navy/10 bg-white p-5 text-sm text-ink-soft">
        <p className="font-semibold text-navy">
          {applications.length}{" "}
          {applications.length === 1
            ? "solicitud incluida en la descarga"
            : "solicitudes incluidas en la descarga"}
        </p>
        {(query || status) && (
          <p className="mt-1 text-xs">
            Filtro activo:{" "}
            {[
              query ? `búsqueda “${query}”` : null,
              status ? `estado ${status}` : null,
            ]
              .filter(Boolean)
              .join(" · ")}
          </p>
        )}
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {options.map((option) => (
          <div
            key={option.format}
            className="flex flex-col border border-navy/10 bg-white p-6"
          >
            <span className="flex size-12 items-center justify-center rounded-full bg-teal/10 text-teal-deep">
              {option.icon}
            </span>
            <h2 className="mt-5 font-display text-2xl leading-tight text-navy">
              {option.name}
            </h2>
            <p className="mt-1 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-[#8a6a2f]">
              {option.extension}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              {option.description}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-navy/50">
              {option.detail}
            </p>
            <a
              href={href(option.format)}
              className="mt-auto inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-navy px-5 py-3 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-navy-deep"
            >
              <Download aria-hidden="true" className="size-4" />
              {option.button}
            </a>
          </div>
        ))}
      </div>

      <p className="text-xs leading-relaxed text-ink-soft">
        Si abriste esta página desde un filtro del panel, la descarga respeta
        ese filtro. Para incluir todas las solicitudes,{" "}
        <Link href="/admin/export" className="font-semibold text-teal-deep underline underline-offset-4">
          quita los filtros
        </Link>
        .
      </p>
    </div>
  );
}
