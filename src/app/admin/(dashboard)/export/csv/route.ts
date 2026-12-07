import { getAdminSession } from "@/lib/admin-session";
import {
  buildExportRows,
  csvFromRows,
  exportFilename,
  getExportApplications,
} from "@/lib/export-data";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const session = await getAdminSession();

  if (!session) {
    return new Response("No autorizado", { status: 401 });
  }

  const applications = await getExportApplications(request);
  const csv = csvFromRows(buildExportRows(applications));
  const filename = exportFilename("csv");

  return new Response(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "no-store",
    },
  });
}
