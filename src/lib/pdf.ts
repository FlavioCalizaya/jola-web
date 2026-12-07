import type { PreInscription } from "@prisma/client";
import PDFDocument from "pdfkit";

import {
  preInscriptionStatusLabels,
  preInscriptionStatusOrder,
} from "@/lib/pre-inscription-status";

const NAVY = "#12263D";
const TEAL = "#05635F";
const GOLD = "#C6A15B";
const INK = "#17212C";
const MUTED = "#687787";
const LIGHT = "#F4F6F8";
const LINE = "#D8DDE2";

function shortDate(value: Date) {
  return value.toLocaleString("es-BO", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/** Builds a readable, multi-page PDF report with every application field. */
export function buildApplicationsPdf(
  applications: PreInscription[],
  generatedAt = new Date(),
): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: "A4",
      layout: "landscape",
      margin: 36,
      bufferPages: true,
      info: {
        Title: "Solicitudes de pre-inscripción — JOLA School",
        Author: "JOLA School",
        Subject: "Reporte de solicitudes de pre-inscripción",
      },
    });

    const chunks: Buffer[] = [];
    doc.on("data", (chunk: Buffer) => chunks.push(chunk));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);

    const pageWidth = doc.page.width;
    const pageHeight = doc.page.height;
    const margin = 36;
    const usableWidth = pageWidth - margin * 2;

    function drawTopBar(title: string, subtitle: string) {
      doc.rect(0, 0, pageWidth, 84).fill(NAVY);
      doc.fillColor("#FFFFFF")
        .font("Helvetica-Bold")
        .fontSize(18)
        .text(title, margin, 24, { width: usableWidth, lineBreak: false });
      doc.fillColor(GOLD)
        .font("Helvetica")
        .fontSize(9)
        .text(subtitle, margin, 54, { width: usableWidth, lineBreak: false });
    }

    drawTopBar(
      "SOLICITUDES DE PRE-INSCRIPCIÓN",
      `JOLA School · Generado el ${shortDate(generatedAt)}`,
    );

    let y = 104;

    doc.fillColor(INK)
      .font("Helvetica-Bold")
      .fontSize(11)
      .text(
        `Total de solicitudes: ${applications.length}`,
        margin,
        y,
        { width: usableWidth, lineBreak: false },
      );
    y += 22;

    const counts = new Map<string, number>();
    for (const application of applications) {
      counts.set(
        application.status,
        (counts.get(application.status) ?? 0) + 1,
      );
    }
    const summary = preInscriptionStatusOrder
      .filter((status) => counts.get(status))
      .map(
        (status) =>
          `${preInscriptionStatusLabels[status]}: ${counts.get(status)}`,
      )
      .join("   ·   ");

    doc.fillColor(MUTED)
      .font("Helvetica")
      .fontSize(9)
      .text(summary || "Sin solicitudes registradas.", margin, y, {
        width: usableWidth,
        lineBreak: false,
      });
    y += 28;

    if (applications.length === 0) {
      doc.fillColor(MUTED)
        .font("Helvetica")
        .fontSize(12)
        .text(
          "No hay solicitudes registradas en este momento.",
          margin,
          y + 30,
          { width: usableWidth, align: "center", lineBreak: false },
        );
    }

    const leftX = margin;
    const rightX = margin + usableWidth / 2 + 12;
    const columnWidth = usableWidth / 2 - 24;

    function drawField(label: string, value: string, x: number, fieldY: number) {
      doc.fillColor(MUTED)
        .font("Helvetica-Bold")
        .fontSize(7)
        .text(label.toUpperCase(), x, fieldY, {
          width: columnWidth,
          lineBreak: false,
        });
      doc.fillColor(INK)
        .font("Helvetica")
        .fontSize(9.5)
        .text(value || "—", x, fieldY + 11, {
          width: columnWidth,
          height: 26,
          ellipsis: true,
        });
    }

    applications.forEach((application, index) => {
      if (y + 210 > pageHeight - 48) {
        doc.addPage();
        drawTopBar(
          "SOLICITUDES DE PRE-INSCRIPCIÓN (continuación)",
          `JOLA School · Generado el ${shortDate(generatedAt)}`,
        );
        y = 104;
      }

      doc.roundedRect(margin, y, usableWidth, 26, 3).fill(LIGHT);
      doc.fillColor(NAVY)
        .font("Helvetica-Bold")
        .fontSize(11)
        .text(`${index + 1}. ${application.studentName}`, margin + 10, y + 8, {
          width: usableWidth * 0.65,
          lineBreak: false,
          ellipsis: true,
        });
      doc.fillColor(TEAL)
        .font("Helvetica-Bold")
        .fontSize(8)
        .text(
          preInscriptionStatusLabels[application.status].toUpperCase(),
          margin + usableWidth - 170,
          y + 9,
          { width: 160, align: "right", lineBreak: false },
        );
      y += 34;

      drawField(
        "Fecha de recepción",
        shortDate(application.createdAt),
        leftX,
        y,
      );
      drawField(
        "Estado",
        preInscriptionStatusLabels[application.status],
        rightX,
        y,
      );
      y += 34;

      drawField(
        "Nombre completo del estudiante",
        application.studentName,
        leftX,
        y,
      );
      drawField(
        "Fecha de nacimiento",
        application.birthDate.toISOString().slice(0, 10),
        rightX,
        y,
      );
      y += 34;

      drawField("Número de CI o RUDE", application.studentIdNumber, leftX, y);
      drawField(
        "Grado que cursa actualmente (gestión 2026)",
        application.currentGrade,
        rightX,
        y,
      );
      y += 34;

      drawField(
        "Colegio de procedencia",
        application.previousSchool,
        leftX,
        y,
      );
      drawField(
        "¿Cómo se enteró del colegio?",
        application.heardAbout || "—",
        rightX,
        y,
      );
      y += 34;

      doc.fillColor(MUTED)
        .font("Helvetica-Bold")
        .fontSize(7)
        .text("MOTIVO DEL CAMBIO DE COLEGIO", leftX, y, {
          width: usableWidth,
          lineBreak: false,
        });
      doc.fillColor(INK)
        .font("Helvetica")
        .fontSize(9.5)
        .text(application.changeReason || "—", leftX, y + 11, {
          width: usableWidth,
          height: 32,
          ellipsis: true,
        });
      y += 46;

      drawField(
        "Nombre del padre, madre o tutor",
        application.guardianName,
        leftX,
        y,
      );
      drawField(
        "Número de teléfono de contacto",
        application.phone,
        rightX,
        y,
      );
      y += 34;

      doc.fillColor(MUTED)
        .font("Helvetica")
        .fontSize(7)
        .text(`ID de solicitud: ${application.id}`, leftX, y, {
          width: usableWidth,
          lineBreak: false,
        });
      y += 22;

      doc
        .moveTo(margin, y)
        .lineTo(margin + usableWidth, y)
        .strokeColor(LINE)
        .lineWidth(0.5)
        .stroke();
      y += 18;
    });

    const range = doc.bufferedPageRange();
    for (let index = 0; index < range.count; index++) {
      doc.switchToPage(range.start + index);
      doc.fillColor(MUTED)
        .font("Helvetica")
        .fontSize(7.5)
        .text(
          `JOLA School · Solicitudes de pre-inscripción · Página ${index + 1} de ${range.count} · Confidencial`,
          margin,
          pageHeight - 24,
          { width: usableWidth, align: "center", lineBreak: false },
        );
    }

    doc.end();
  });
}
