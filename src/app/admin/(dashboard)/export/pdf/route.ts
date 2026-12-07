import { getAdminSession } from "@/lib/admin-session";
import {
  exportFilename,
  getExportApplications,
} from "@/lib/export-data";
import { buildApplicationsPdf } from "@/lib/pdf";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const session = await getAdminSession();

  if (!session) {
    return new Response("No autorizado", { status: 401 });
  }

  const applications = await getExportApplications(request);
  const pdf = await buildApplicationsPdf(applications);
  const bytes = new Uint8Array(pdf.byteLength);
  bytes.set(pdf);
  const filename = exportFilename("pdf");

  return new Response(bytes, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "no-store",
    },
  });
}
