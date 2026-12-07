import type { Metadata } from "next";

import "../globals.css";

export const metadata: Metadata = {
  title: "Panel de admisiones | JOLA School",
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-mist text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
