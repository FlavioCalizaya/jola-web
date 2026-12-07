"use server";

import { redirect } from "next/navigation";

import { createAdminSession } from "@/lib/admin-session";
import { verifyPassword } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function loginAction(formData: FormData) {
  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    redirect("/admin/login?error=missing");
  }

  const admin = await prisma.adminUser.findUnique({ where: { email } });

  if (!admin) {
    redirect("/admin/login?error=invalid");
  }

  const valid = await verifyPassword(password, admin.passwordHash);

  if (!valid) {
    redirect("/admin/login?error=invalid");
  }

  await prisma.adminUser.update({
    where: { id: admin.id },
    data: { lastLoginAt: new Date() },
  });

  await createAdminSession({
    id: admin.id,
    email: admin.email,
    name: admin.name,
    role: admin.role,
  });

  redirect("/admin");
}
