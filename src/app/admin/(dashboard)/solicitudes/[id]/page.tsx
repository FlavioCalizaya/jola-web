import { ArrowLeft, CheckCircle2, Mail, Phone } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  preInscriptionStatusClasses,
  preInscriptionStatusLabels,
  preInscriptionStatusOrder,
} from "@/lib/pre-inscription-status";
import { getPreInscriptionById } from "@/services/pre-inscriptions";

import { updatePreInscriptionAction } from "../../actions";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
};

function formatDate(value: Date) {
  return value.toLocaleDateString("es-BO", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

export default async function PreInscriptionDetailPage({
  params,
  searchParams,
}: PageProps) {
  const { id } = await params;
  const application = await getPreInscriptionById(id);

  if (!application) {
    notFound();
  }

  const { saved, error } = await searchParams;

  const fields: Array<{ label: string; value: string }> = [
    { label: "Nombre completo del estudiante", value: application.studentName },
    { label: "Fecha de nacimiento", value: formatDate(application.birthDate) },
    { label: "Número de CI o RUDE", value: application.studentIdNumber },
    {
      label: "Grado que cursa actualmente (gestión 2026)",
      value: application.currentGrade,
    },
    { label: "Colegio de procedencia", value: application.previousSchool },
    { label: "Motivo del cambio de colegio", value: application.changeReason },
    {
      label: "¿Cómo se enteró del colegio?",
      value: application.heardAbout || "No indicado",
    },
    {
      label: "Nombre del padre, madre o tutor",
      value: application.guardianName,
    },
    { label: "Número de teléfono de contacto", value: application.phone },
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
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[0.62rem] font-bold uppercase tracking-[0.2em] text-teal-deep">
              Solicitud de pre-inscripción
            </p>
            <h1 className="mt-2 font-display text-4xl leading-tight text-navy">
              {application.studentName}
            </h1>
            <p className="mt-2 text-sm text-ink-soft">
              Recibida el {formatDate(application.createdAt)} · ID{" "}
              <span className="font-mono text-xs">{application.id}</span>
            </p>
          </div>
          <span
            className={`inline-flex w-fit rounded-full border px-3 py-1.5 text-[0.6rem] font-bold uppercase tracking-[0.12em] ${preInscriptionStatusClasses[application.status]}`}
          >
            {preInscriptionStatusLabels[application.status]}
          </span>
        </div>
      </div>

      {saved && (
        <div className="flex items-center gap-3 border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
          <CheckCircle2 aria-hidden="true" className="size-4" strokeWidth={1.8} />
          Los cambios se guardaron correctamente.
        </div>
      )}

      {error && (
        <div className="border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          No se pudieron guardar los cambios. Revisa el estado seleccionado e
          inténtalo de nuevo.
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr] lg:items-start">
        <div className="border border-navy/10 bg-white p-6 sm:p-8">
          <h2 className="font-display text-2xl text-navy">
            Información del estudiante
          </h2>
          <dl className="mt-5 divide-y divide-navy/5">
            {fields.map((field) => (
              <div
                key={field.label}
                className="grid gap-1 py-3 sm:grid-cols-[0.9fr_1.1fr] sm:gap-4"
              >
                <dt className="text-[0.6rem] font-bold uppercase tracking-[0.14em] text-ink-soft">
                  {field.label}
                </dt>
                <dd className="whitespace-pre-line text-sm text-navy">
                  {field.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="space-y-6">
          <div className="border border-navy/10 bg-white p-6">
            <h2 className="font-display text-xl text-navy">Contacto</h2>
            <p className="mt-3 text-sm font-semibold text-navy">
              {application.guardianName}
            </p>
            <a
              href={`tel:${application.phone.replace(/\s+/g, "")}`}
              className="mt-2 inline-flex items-center gap-2 text-sm text-teal-deep hover:underline"
            >
              <Phone aria-hidden="true" className="size-4" strokeWidth={1.7} />
              {application.phone}
            </a>
            <a
              href={`mailto:${process.env.NEXT_PUBLIC_ADMISSIONS_EMAIL ?? ""}`}
              className="mt-2 flex items-center gap-2 text-sm text-ink-soft hover:text-navy hover:underline"
            >
              <Mail aria-hidden="true" className="size-4" strokeWidth={1.7} />
              Escribir a admisiones
            </a>
          </div>

          <form
            action={updatePreInscriptionAction}
            className="border border-navy/10 bg-white p-6"
          >
            <input type="hidden" name="id" value={application.id} />
            <h2 className="font-display text-xl text-navy">
              Estado y seguimiento
            </h2>

            <label
              htmlFor="status"
              className="mt-4 block text-[0.6rem] font-bold uppercase tracking-[0.14em] text-ink-soft"
            >
              Estado
            </label>
            <select
              id="status"
              name="status"
              defaultValue={application.status}
              className="mt-2 w-full border border-navy/15 bg-white px-3 py-2.5 text-sm text-navy outline-none focus:border-teal focus:ring-2 focus:ring-teal/15"
            >
              {preInscriptionStatusOrder.map((value) => (
                <option key={value} value={value}>
                  {preInscriptionStatusLabels[value]}
                </option>
              ))}
            </select>

            <label
              htmlFor="notes"
              className="mt-4 block text-[0.6rem] font-bold uppercase tracking-[0.14em] text-ink-soft"
            >
              Notas internas
            </label>
            <textarea
              id="notes"
              name="notes"
              rows={4}
              defaultValue={application.notes ?? ""}
              placeholder="Observaciones del proceso de admisión…"
              className="mt-2 w-full resize-y border border-navy/15 bg-white px-3 py-2.5 text-sm text-navy outline-none placeholder:text-navy/30 focus:border-teal focus:ring-2 focus:ring-teal/15"
            />

            <button
              type="submit"
              className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-navy px-6 py-3 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-navy-deep"
            >
              Guardar cambios
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
