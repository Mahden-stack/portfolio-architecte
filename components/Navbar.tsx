"use client";

import { useState } from "react"; // Pour gérer l'état ouvert/fermé
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react"; // Icônes
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Méthode", path: "/method" },
  { name: "Projets", path: "/projects" },
  { name: "Journal", path: "/journal" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 border-b border-ink/5 bg-paper/80 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          
          {/* LOGO */}
          <Link href="/" className="group flex items-center gap-2 z-50 relative" onClick={() => setIsOpen(false)}>
            <div className="w-3 h-3 bg-ink rounded-sm group-hover:bg-accent transition-colors duration-300" />
            <span className="font-mono text-sm font-bold tracking-tighter">
              NOM.PRÉNOM<span className="text-graphite font-normal">_ARCH</span>
            </span>
          </Link>

          {/* NAVIGATION DESKTOP */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link 
                  key={item.path} 
                  href={item.path}
                  className="relative text-sm font-medium transition-colors hover:text-accent"
                >
                  {item.name}
                  {isActive && (
                    <motion.div
                      layoutId="underline"
                      className="absolute -bottom-5 left-0 right-0 h-[2px] bg-accent"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* BOUTON MOBILE (Hamburger) */}
          <button 
            className="md:hidden z-50 relative p-2 text-ink"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* MENU MOBILE FULLSCREEN (Overlay) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-paper flex flex-col items-center justify-center md:hidden"
          >
            {/* Grille de fond aussi dans le menu mobile pour la cohérence */}
            <div className="absolute inset-0 z-[-1] bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

            <nav className="flex flex-col items-center gap-8">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.path}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.1 }}
                >
                  <Link 
                    href={item.path}
                    onClick={() => setIsOpen(false)} // Ferme le menu au clic
                    className={cn(
                      "text-3xl font-bold tracking-tight transition-colors",
                      pathname === item.path ? "text-accent" : "text-ink hover:text-graphite"
                    )}
                  >
                    {item.name}
                  </Link>
                </motion.div>
              ))}
            </nav>

            {/* Infos additionnelles en bas du menu */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="absolute bottom-10 text-xs font-mono text-graphite"
            >
              AVAILABLE_FOR_WORK :: Q1_2026
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}