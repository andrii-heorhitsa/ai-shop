import type { Metadata } from "next";
import { Archivo_Black, Outfit } from "next/font/google";
import { Footer } from "@/features/footer";
import { Header } from "@/features/header";
import { Newsletter } from "@/features/newsletter";
import "./globals.css";

// Design uses Integral CF (headings) and Satoshi (body), which are not
// on Google Fonts. Archivo Black and Outfit are close free alternatives.
const archivoBlack = Archivo_Black({
  variable: "--font-archivo-black",
  weight: "400",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI Shop",
  description: "Online store with an AI shopping assistant",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${archivoBlack.variable} ${outfit.variable}`}>
      <body>
        <Header />
        {children}
        <Newsletter />
        <Footer />
      </body>
    </html>
  );
}
