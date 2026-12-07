import type { PreInscriptionStatus } from "@prisma/client";

export const preInscriptionStatusLabels: Record<PreInscriptionStatus, string> = {
  NEW: "Nueva",
  REVIEWING: "En revisión",
  CONTACTED: "Contactada",
  ADMITTED: "Admitida",
  WAITLISTED: "Lista de espera",
  REJECTED: "Rechazada",
  CANCELLED: "Cancelada",
};

export const preInscriptionStatusOrder: PreInscriptionStatus[] = [
  "NEW",
  "REVIEWING",
  "CONTACTED",
  "ADMITTED",
  "WAITLISTED",
  "REJECTED",
  "CANCELLED",
];

export const preInscriptionStatusClasses: Record<PreInscriptionStatus, string> = {
  NEW: "bg-teal/10 text-teal-deep border-teal/20",
  REVIEWING: "bg-gold/15 text-[#7a5c22] border-gold/30",
  CONTACTED: "bg-navy/10 text-navy border-navy/20",
  ADMITTED: "bg-emerald-50 text-emerald-800 border-emerald-200",
  WAITLISTED: "bg-amber-50 text-amber-800 border-amber-200",
  REJECTED: "bg-red-50 text-red-800 border-red-200",
  CANCELLED: "bg-slate-100 text-slate-600 border-slate-200",
};

export function isPreInscriptionStatus(
  value: string,
): value is PreInscriptionStatus {
  return (preInscriptionStatusOrder as readonly string[]).includes(value);
}
