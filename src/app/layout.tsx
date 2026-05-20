import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Brand font is Helvetica Neue (declared first in the Tailwind stack).
// Inter is loaded here purely as the cross-platform fallback.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nexumai.online"),
  title: "Agenda tu Diagnóstico Estratégico | Nexum AI",
  description:
    "Llamada gratuita de 45 minutos con el equipo de Nexum AI para descubrir cómo implementar IA en tu negocio. Para empresarios y dueños de negocio en Latinoamérica.",
  openGraph: {
    title: "Agenda tu Diagnóstico Estratégico | Nexum AI",
    description:
      "Llamada gratuita de 45 minutos para implementar IA en tu negocio.",
    images: ["/brand/og-image.jpg"], // TODO: confirmar ruta del og-image en /brand
  },
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
