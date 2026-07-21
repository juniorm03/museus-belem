import type { Metadata } from "next";
import "./globals.css";
import { Lora, Poppins, Geist } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: "Museus de Belém",
  description: "Museus e opções culturais na capital da Amazônia",
};

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
  variable: "--font-titulos",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-texto",
});

export default function RootLayout({ children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-br" className={cn("font-sans", geist.variable)}
    >
      <body
        className="bg-museus-fundo text-museus-texto antialiased flex flex-col min-h-screen"
        style={{
          backgroundImage: "url('/paper-background.jpg')",
          backgroundRepeat: "repeat",
          backgroundAttachment: "fixed",
          backgroundPosition: "center",
        }}
      >
        <Header />
        <div className="grow">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
