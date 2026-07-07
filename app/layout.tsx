import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Luna Bank",
  description: "Prototipo simulado de banca digital Luna Bank"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
