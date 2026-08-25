import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Luna Financial Group",
  description: "Prototipo tecnologico fintech en desarrollo de Luna Financial Group"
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
