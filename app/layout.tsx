import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Navbar from "../components/Navbar"; // <-- Import ici
import Footer from "../components/Footer";
import "./globals.css";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({ 
  subsets: ["latin"], 
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Haidara Mahamane | Architecte Web",
  description: "Conception d'applications web robustes et durables.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      {/* CORRECTION : On met flex-col sur le body pour gérer la hauteur totale */}
      <body 
        className={`${inter.variable} ${jetbrains.variable} antialiased bg-paper text-ink min-h-screen flex flex-col`}
        suppressHydrationWarning={true}
      >
        <div className="fixed inset-0 z-[-1] bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        
        <Navbar />
        
        {/* CORRECTION : flex-1 permet au main de prendre tout l'espace disponible, poussant le footer en bas */}
        <main className="flex-1 pt-20 flex flex-col">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}