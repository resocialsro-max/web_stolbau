import type { Metadata } from "next";
import { Jura } from "next/font/google";
import "./globals.css";

const jura = Jura({
  variable: "--font-jura",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: "Stolbau | Architecture & Construction",
  description: "Moderní stavební a architektonická společnost. Měníme vize na skutečnost.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="cs" className="scroll-smooth">
      <body className={`${jura.className} antialiased bg-[#F5F5F5] text-[#404040]`}>
        {children}
      </body>
    </html>
  );
}
