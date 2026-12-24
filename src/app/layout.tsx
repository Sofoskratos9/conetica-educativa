import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://conetica-educativa.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "PRAXOS · MENTORALIS — Conética Educativa",
    template: "%s | PRAXOS · MENTORALIS",
  },
  description:
    "PRAXOS · MENTORALIS — Conética Educativa: diagnóstico académico, preparación EXANI-II UAA, orientación vocacional y acompañamiento formativo con rigor conceptual.",
  keywords: [
    "Conética Educativa",
    "EXANI-II",
    "UAA",
    "Orientación Vocacional RIASEC",
    "Técnicas de estudio",
    "Consultoría filosófica",
    "NEFTALÍ",
    "Aguascalientes",
  ],
  openGraph: {
    type: "website",
    locale: "es_MX",
    url: SITE_URL,
    siteName: "PRAXOS · MENTORALIS — Conética Educativa",
    title: "PRAXOS · MENTORALIS — Conética Educativa",
    description:
      "Diagnóstico académico, simuladores EXANI-II, orientación vocacional y consultoría filosófica NEFTALÍ para estudiantes, familias y escuelas.",
    images: [
      {
        url: "/images/neftali/heroe-decision.png",
        width: 1264,
        height: 848,
        alt: "Conética Educativa — Pensamiento aplicado a la vida real",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Conética Educativa | Pensamiento aplicado a la vida real",
    description:
      "Diagnóstico académico, simuladores EXANI-II, orientación vocacional y consultoría filosófica NEFTALÍ.",
    images: ["/images/neftali/heroe-decision.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${inter.variable} ${jakarta.variable} dark`}>
      <body className="antialiased bg-[#090A0F] text-[#F8FAFC]">
        <SiteChrome>{children}</SiteChrome>
        <WhatsAppButton
          variant="floating"
          message="Hola, me gustaría obtener más información sobre Conética Educativa."
          label="¿Necesitas ayuda?"
        />
      </body>
    </html>
  );
}
