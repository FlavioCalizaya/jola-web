/**
 * Prueba de envío por Gmail SMTP.
 *
 * Uso:
 *   npm run email:test
 *   npm run email:test -- destino@ejemplo.com
 *
 * Lee las variables SMTP_* de .env (Node >= 20.9 carga el archivo con --env-file).
 */
import nodemailer from "nodemailer";

const host = process.env.SMTP_HOST?.trim();
const port = Number(process.env.SMTP_PORT ?? 587);
const user = process.env.SMTP_USER?.trim();
const pass = process.env.SMTP_PASS?.trim();
const from = process.env.SMTP_FROM?.trim() || user;
const to = process.argv[2] || process.env.ADMISSIONS_NOTIFY_EMAIL?.trim() || user;

function fail(message) {
  console.error(`\n✗ ${message}\n`);
  process.exit(1);
}

if (!host || !user || !pass) {
  fail(
    "Faltan datos SMTP. Revisa SMTP_HOST, SMTP_USER y SMTP_PASS en .env.\n" +
      "  SMTP_PASS debe ser una contraseña de aplicación de Gmail (16 caracteres),\n" +
      "  no la contraseña normal de la cuenta.",
  );
}

if (pass.replace(/\s/g, "").length !== 16) {
  console.warn(
    `⚠ La contraseña no tiene 16 caracteres (tiene ${pass.replace(/\s/g, "").length}). ` +
      "Una contraseña de aplicación de Gmail siempre tiene 16.",
  );
}

const transporter = nodemailer.createTransport({
  host,
  port,
  secure: port === 465,
  auth: { user, pass },
});

console.log(`→ Conectando a ${host}:${port} como ${user} ...`);

try {
  await transporter.verify();
  console.log("✓ Conexión y autenticación correctas.");
} catch (error) {
  console.error("\n✗ No se pudo autenticar con Gmail:", error.message, "\n");
  if (/535|BadCredentials|Username and Password not accepted/i.test(error.message)) {
    console.error(
      "Causas típicas:\n" +
        "  1. La contraseña de aplicación es incorrecta o fue revocada.\n" +
        "  2. La verificación en 2 pasos no está activa en la cuenta.\n" +
        "  3. Se está usando la contraseña normal en lugar de la de aplicación.\n" +
        "  Genera una nueva en: https://myaccount.google.com/apppasswords\n",
    );
  }
  process.exit(1);
}

try {
  const info = await transporter.sendMail({
    from,
    to,
    subject: "Prueba de envío — JOLA School",
    text: `Este es un correo de prueba enviado desde ${user}.\n\nSi lo recibes, el SMTP de JOLA School está configurado correctamente.`,
    html: `<p>Este es un correo de prueba enviado desde <strong>${user}</strong>.</p>
<p>Si lo recibes, el SMTP de JOLA School está configurado correctamente.</p>`,
  });

  console.log(`✓ Correo enviado a ${to}`);
  console.log(`  ID: ${info.messageId}`);
} catch (error) {
  fail(`No se pudo enviar el correo: ${error.message}`);
}
