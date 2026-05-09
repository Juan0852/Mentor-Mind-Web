import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: "MentorMind - Plataforma de Mentoría y Aprendizaje",
  description:
    "Conecta con mentores expertos, aprende nuevas habilidades y comparte tu conocimiento con la comunidad.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={montserrat.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
