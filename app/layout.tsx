import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import Motion from "./components/Motion";
import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";
import "./globals.css";

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const description =
  "Endodontia de alto padrão: tratamento e retratamento de canal sob microscópio operatório, com diagnóstico preciso e documentação clínica de cada etapa.";

export const metadata: Metadata = {
  metadataBase: new URL("https://naderhemine-dev.arisilva.tech"),
  title: {
    default: "Dr. Nader Hemine · Endodontista",
    template: "%s · Dr. Nader Hemine",
  },
  description,
  applicationName: "Dr. Nader Hemine",
  authors: [{ name: "Dr. Nader Hemine" }],
  creator: "Dr. Nader Hemine",
  keywords: [
    "endodontista",
    "tratamento de canal",
    "retratamento de canal",
    "microscópio operatório",
    "Araraquara",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: "Dr. Nader Hemine",
    title: {
      default: "Dr. Nader Hemine · Endodontista",
      template: "%s · Dr. Nader Hemine",
    },
    description,
  },
  // sem title/description aqui: cada página resolve os seus
  twitter: { card: "summary_large_image" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      data-scroll-behavior="smooth"
      className={`${jost.variable} ${cormorant.variable}`}
    >
      <body>
        <Motion>
          <SiteHeader />
          {children}
          <SiteFooter />
        </Motion>
      </body>
    </html>
  );
}
