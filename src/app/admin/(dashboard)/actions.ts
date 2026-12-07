"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { getAdminSession } from "@/lib/admin-session";
import { isPreInscriptionStatus } from "@/lib/pre-inscription-status";
import { updatePreInscription } from "@/services/pre-inscriptions";

export async function updatePreInscriptionAction(formData: FormData) {
  const session = await getAdminSession();

  if (!session) {
    redirect("/admin/login");
  }

  const id = String(formData.get("id") ?? "").trim();
  const status = String(formData.get("status") ?? "").trim();
  const notes = String(formData.get("notes") ?? "").trim();

  if (!id || !isPreInscriptionStatus(status)) {
    redirect(id ? `/admin/solicitudes/${id}?error=1` : "/admin?error=1");
  }

  await updatePreInscription(id, {
    status,
    notes: notes || null,
  });

  revalidatePath("/admin");
  revalidatePath(`/admin/solicitudes/${id}`);

  redirect(`/admin/solicitudes/${id}?saved=1`);
}
