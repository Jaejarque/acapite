import type { Metadata } from "next";
import { Inter, Lora } from "next/font/google";
import { Navbar } from "./_components/Navbar";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
});

export const metadata: Metadata = {
  title: "Acapite",
  description: "Acapite - Portal de libros de literatura",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${inter.variable} ${lora.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-[#fffdf8] font-sans text-[#22344f] antialiased">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
