import type { Metadata } from "next";
import {
  Atkinson_Hyperlegible_Mono,
  Lexend,
  Montserrat,
  Ubuntu_Sans,
  VT323
} from "next/font/google"; // Integra fuentes de Google optimizadas
import "./globals.css";

// Configuración de fuentes
const atkinson = Atkinson_Hyperlegible_Mono({
  variable: "--font-atkinson",
  subsets: ["latin"],
  weight: "400", // Peso regular
});

const lexend = Lexend({
  variable: "--font-lexend",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const ubuntuSans = Ubuntu_Sans({
  variable: "--font-ubuntu",
  subsets: ["latin"],
});

const vt323 = VT323({
  variable: "--font-vt323",
  subsets: ["latin"],
  weight: "400", // VT323 solo tiene peso 400
});

export const metadata: Metadata = {
  title: "ACC",
  description: "Asociacion de computación cientifica ",
  icons: {
    icon: [
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180' },
    ],
  },
  manifest: '/site.webmanifest',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning className="overflow-x-hidden">
      <body
        className={`${atkinson.variable} ${lexend.variable} ${montserrat.variable} ${ubuntuSans.variable} ${vt323.variable} antialiased overflow-x-hidden`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
