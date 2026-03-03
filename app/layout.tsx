import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { CurrencyProvider } from "./components/CurrencyProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Liquidez | Inversión Inmobiliaria Descentralizada",
  description:
    "Conectamos propietarios que necesitan liquidez con inversores buscando rendimientos inmobiliarios superiores al mercado.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className="dark">
      <body className={`${inter.variable} font-sans`}>
        <CurrencyProvider>{children}</CurrencyProvider>
      </body>
    </html>
  );
}
