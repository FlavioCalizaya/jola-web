import { NextResponse } from "next/server";

import {
  getClientIp,
  hashIp,
  isSameOrigin,
  truncateUserAgent,
} from "@/lib/security";
import { preInscriptionSchema } from "@/lib/validations";
import {
  createPreInscription,
  PreInscriptionSubmissionError,
} from "@/services/pre-inscriptions";
import { sendPreInscriptionNotification } from "@/lib/email";
import { sendPreInscriptionWhatsApp } from "@/lib/whatsapp";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 32 * 1024;
const MIN_COMPLETION_MS = 1500;

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ ok: false, code: "origin" }, { status: 403 });
  }

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return NextResponse.json(
      { ok: false, code: "content_type" },
      { status: 415 },
    );
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, code: "too_large" }, { status: 413 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, code: "invalid_json" },
      { status: 400 },
    );
  }

  const parsed = preInscriptionSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        code: "validation",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  const data = parsed.data;

  // Honeypot: a real visitor never fills this hidden field.
  if (data.companyWebsite && data.companyWebsite.length > 0) {
    return NextResponse.json({ ok: false, code: "spam" }, { status: 400 });
  }

  // Basic timing check: submissions faster than a human can type are bots.
  if (
    data.formStartedAt &&
    Date.now() - data.formStartedAt < MIN_COMPLETION_MS
  ) {
    return NextResponse.json({ ok: false, code: "spam" }, { status: 400 });
  }

  const ipHash = hashIp(getClientIp(request.headers));

  try {
    const created = await createPreInscription(data, {
      ipHash,
      userAgent: truncateUserAgent(request.headers.get("user-agent")),
    });

    // Notificaciones (no bloqueantes): correo y WhatsApp al equipo de admisiones.
    const notificationData = {
      id: created.id,
      studentName: data.studentName,
      birthDate: data.birthDate,
      studentIdNumber: data.studentIdNumber,
      currentGrade: data.currentGrade,
      previousSchool: data.previousSchool,
      changeReason: data.changeReason,
      heardAbout: data.heardAbout ?? null,
      guardianName: data.guardianName,
      phone: data.phone,
      createdAt: created.createdAt,
    };

    void sendPreInscriptionNotification(notificationData);
    void sendPreInscriptionWhatsApp(notificationData);

    return NextResponse.json({ ok: true, id: created.id }, { status: 201 });
  } catch (error) {
    if (error instanceof PreInscriptionSubmissionError) {
      return NextResponse.json(
        { ok: false, code: error.code },
        { status: error.code === "rate_limited" ? 429 : 409 },
      );
    }

    console.error("[pre-inscriptions] Failed to store application:", error);

    return NextResponse.json(
      { ok: false, code: "unavailable" },
      { status: 503 },
    );
  }
}

export function GET() {
  return NextResponse.json(
    { ok: false, code: "method_not_allowed" },
    { status: 405, headers: { Allow: "POST" } },
  );
}
