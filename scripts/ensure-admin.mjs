import { AdminRole, PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
const password = process.env.ADMIN_PASSWORD;
const name = process.env.ADMIN_NAME?.trim() || "JOLA Administrator";

if (!email || !password) {
  console.error(
    "Faltan ADMIN_EMAIL y/o ADMIN_PASSWORD en el entorno (.env). No se creó el administrador.",
  );
  process.exit(1);
}

if (password.length < 12) {
  console.error("ADMIN_PASSWORD debe tener al menos 12 caracteres.");
  process.exit(1);
}

try {
  const passwordHash = await bcrypt.hash(password, 12);

  await prisma.adminUser.upsert({
    where: { email },
    update: { name, passwordHash, role: AdminRole.ADMIN },
    create: { name, email, passwordHash, role: AdminRole.ADMIN },
  });

  console.log(`✓ Administrador listo: ${email}`);
  console.log("  Ingresa al panel en /admin con ese correo y la contraseña configurada.");
} finally {
  await prisma.$disconnect();
}
