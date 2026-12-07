import "server-only";

import type { PreInscription } from "@prisma/client";

import {
  isPreInscriptionStatus,
  preInscriptionStatusLabels,
} from "@/lib/pre-inscription-status";
import { listPreInscriptions } from "@/services/pre-inscriptions";

export const exportHeaders = [
  "Fecha de recepción",
  "Estado",
  "Nombre completo del estudiante",
  "Fecha de nacimiento",
  "Número de CI o RUDE",
  "Grado que cursa actualmente (gestión 2026)",
  "Colegio de procedencia",
  "Motivo del cambio de colegio",
  "¿Cómo se enteró del colegio?",
  "Nombre del padre, madre o tutor",
  "Número de teléfono de contacto",
  "ID de solicitud",
] as const;

export type ExportFormat = "csv" | "xlsx" | "pdf";

function formatReceivedAt(value: Date) {
  return value.toLocaleString("es-BO");
}

function formatBirthDate(value: Date) {
  // Stored at 12:00 UTC, so the ISO day is stable across time zones.
  return value.toISOString().slice(0, 10);
}

export function buildExportRows(applications: PreInscription[]): string[][] {
  const rows: string[][] = [[...exportHeaders]];

  for (const application of applications) {
    rows.push([
      formatReceivedAt(application.createdAt),
      preInscriptionStatusLabels[application.status],
      application.studentName,
      formatBirthDate(application.birthDate),
      application.studentIdNumber,
      application.currentGrade,
      application.previousSchool,
      application.changeReason,
      application.heardAbout ?? "",
      application.guardianName,
      application.phone,
      application.id,
    ]);
  }

  return rows;
}

export async function getExportApplications(request: Request) {
  const url = new URL(request.url);
  const statusParam = url.searchParams.get("status") ?? "";
  const query = url.searchParams.get("q")?.trim() ?? "";

  return listPreInscriptions({
    status: isPreInscriptionStatus(statusParam) ? statusParam : undefined,
    query: query || undefined,
  });
}

export function exportFilename(format: ExportFormat) {
  const today = new Date().toISOString().slice(0, 10);
  return `solicitudes-preinscripcion-jola-${today}.${format}`;
}

export function csvCell(value: string) {
  return `"${value.replace(/"/g, '""').replace(/\r?\n/g, " ")}"`;
}

export function csvFromRows(rows: string[][]) {
  // The BOM helps Excel detect UTF-8 so Spanish accents render correctly.
  return `\uFEFF${rows.map((row) => row.map(csvCell).join(",")).join("\r\n")}\r\n`;
}
