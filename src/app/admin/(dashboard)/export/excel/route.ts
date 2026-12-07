import { getAdminSession } from "@/lib/admin-session";
import {
  buildExportRows,
  exportFilename,
  getExportApplications,
} from "@/lib/export-data";
import { buildXlsx } from "@/lib/xlsx";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const session = await getAdminSession();

  if (!session) {
    return new Response("No autorizado", { status: 401 });
  }

  const applications = await getExportApplications(request);
  const xlsx = buildXlsx(buildExportRows(applications));
  const bytes = new Uint8Array(xlsx.byteLength);
  bytes.set(xlsx);
  const filename = exportFilename("xlsx");

  return new Response(bytes, {
    status: 200,
    headers: {
      "Content-Type":
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "no-store",
    },
  });
}
