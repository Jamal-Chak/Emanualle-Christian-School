import type { Metadata } from "next";
import { Inter, Nunito } from "next/font/google";
import "./styles/globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const nunito = Nunito({
  variable: "--font-heading",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Emmanuel Christian School | Nurturing Minds, Building Faith",
  description: "Emmanuel Christian School in Benoni provides high-quality Christian education and care for babies, toddlers, and preschool children.",
  keywords: ["Christian school", "Benoni", "preschool", "toddlers", "after care", "Emmanuel Christian School"],
};

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${nunito.variable}`}>
      <body className="antialiased flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
