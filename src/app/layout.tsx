import type { Metadata } from "next";
import "./globals.css";
import ClientProvider from "@/components/ClientProvider";

export const metadata: Metadata = {
  title: "Energiekompass – Ihr digitaler Energieberater für Wärmepumpe, PV & Förderung",
  description:
    "Kostenlos berechnen: Welche Förderung steht mir zu? Lohnt sich eine Wärmepumpe oder PV-Anlage? Deutschlands führende Plattform für Energieberatung.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <ClientProvider>
          {children}
        </ClientProvider>
      </body>
    </html>
  );
}
