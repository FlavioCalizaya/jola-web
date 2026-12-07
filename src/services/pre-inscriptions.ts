import "server-only";

import type { PreInscriptionStatus } from "@prisma/client";

import type { PreInscriptionInput } from "@/lib/validations";
import { prisma } from "@/lib/prisma";

const HOUR = 60 * 60 * 1000;
const DUPLICATE_WINDOW = 10 * 60 * 1000;
const MAX_REQUESTS_PER_IP_HOUR = 8;

export type PreInscriptionSubmissionMeta = {
  ipHash: string | null;
  userAgent: string | null;
};

export class PreInscriptionSubmissionError extends Error {
  code: "rate_limited" | "duplicate";

  constructor(code: "rate_limited" | "duplicate", message: string) {
    super(message);
    this.name = "PreInscriptionSubmissionError";
    this.code = code;
  }
}

export async function createPreInscription(
  input: PreInscriptionInput,
  meta: PreInscriptionSubmissionMeta,
) {
  if (meta.ipHash) {
    const recentFromIp = await prisma.preInscription.count({
      where: {
        ipHash: meta.ipHash,
        createdAt: { gte: new Date(Date.now() - HOUR) },
      },
    });

    if (recentFromIp >= MAX_REQUESTS_PER_IP_HOUR) {
      throw new PreInscriptionSubmissionError(
        "rate_limited",
        "Too many applications from this connection.",
      );
    }
  }

  const duplicate = await prisma.preInscription.findFirst({
    where: {
      phone: input.phone,
      studentName: input.studentName,
      createdAt: { gte: new Date(Date.now() - DUPLICATE_WINDOW) },
    },
    select: { id: true },
  });

  if (duplicate) {
    throw new PreInscriptionSubmissionError(
      "duplicate",
      "A similar application was received recently.",
    );
  }

  const application = await prisma.preInscription.create({
    data: {
      studentName: input.studentName,
      birthDate: new Date(`${input.birthDate}T12:00:00.000Z`),
      studentIdNumber: input.studentIdNumber,
      currentGrade: input.currentGrade,
      previousSchool: input.previousSchool,
      changeReason: input.changeReason,
      heardAbout: input.heardAbout || null,
      guardianName: input.guardianName,
      phone: input.phone,
      source: "website:pre-inscription",
      ipHash: meta.ipHash,
      userAgent: meta.userAgent,
    },
    select: {
      id: true,
      createdAt: true,
    },
  });

  return application;
}

export type PreInscriptionFilters = {
  status?: PreInscriptionStatus;
  query?: string;
};

export async function listPreInscriptions(filters: PreInscriptionFilters = {}) {
  const query = filters.query?.trim();

  return prisma.preInscription.findMany({
    where: {
      ...(filters.status ? { status: filters.status } : {}),
      ...(query
        ? {
            OR: [
              { studentName: { contains: query } },
              { guardianName: { contains: query } },
              { phone: { contains: query } },
              { previousSchool: { contains: query } },
            ],
          }
        : {}),
    },
    orderBy: { createdAt: "desc" },
  });
}

export async function getPreInscriptionById(id: string) {
  return prisma.preInscription.findUnique({ where: { id } });
}

export async function getPreInscriptionCounts() {
  const grouped = await prisma.preInscription.groupBy({
    by: ["status"],
    _count: { _all: true },
  });

  const counts = Object.fromEntries(
    grouped.map((row) => [row.status, row._count._all]),
  ) as Partial<Record<PreInscriptionStatus, number>>;

  const total = grouped.reduce((sum, row) => sum + row._count._all, 0);

  return { counts, total };
}

export async function updatePreInscription(
  id: string,
  data: { status?: PreInscriptionStatus; notes?: string | null },
) {
  return prisma.preInscription.update({
    where: { id },
    data,
  });
}
