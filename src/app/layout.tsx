import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import BarraNavegacion from "@/components/BarraNavegacion";
import PieDePagina from "@/components/PieDePagina";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Mohamed Kone | Desarrollador Full Stack",
  description:
    "Portfolio de Mohamed Kone, Desarrollador Full Stack Junior en Madrid. React, Node.js, Express y PostgreSQL.",
  keywords: [
    "desarrollador web",
    "frontend",
    "backend",
    "React",
    "Node.js",
    "JavaScript",
    "Full Stack",
    "Madrid",
  ],
  authors: [{ name: "Mohamed Kone" }],
  openGraph: {
    type: "website",
    title: "Mohamed Kone | Desarrollador Full Stack",
    description: "Proyectos con React, Node.js, Express y PostgreSQL.",
    url: "https://tu-portfolio.vercel.app",
    siteName: "Mohamed Kone Portfolio",
    locale: "es_ES",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${inter.variable} scroll-smooth`}>
      <body className="bg-neutral-950 font-sans text-neutral-100 antialiased">
        <BarraNavegacion />
        <main>{children}</main>
        <PieDePagina />
      </body>
    </html>
  );
}
