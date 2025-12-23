import Link from "next/link";
import { GitGraph, Linkedin, Mail } from "lucide-react"; // On remplace Github par GitGraph

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-ink/5 bg-paper mt-auto">
      <div className="max-w-5xl mx-auto px-6 py-12 flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Copyright */}
        <div className="text-sm text-graphite font-mono">
          &copy; {currentYear} NOM.PRÉNOM<span className="text-accent">_ARCH</span>
        </div>

        {/* Links */}
        <div className="flex items-center gap-6">
            <Link href="/method" className="text-sm text-ink hover:text-accent transition-colors">Méthode</Link>
            <Link href="/projects" className="text-sm text-ink hover:text-accent transition-colors">Projets</Link>
            <Link href="/journal" className="text-sm text-ink hover:text-accent transition-colors">Journal</Link>
        </div>

        {/* Social Icons */}
        <div className="flex items-center gap-4">
            {/* Lien GitHub avec icône GitGraph (plus technique) */}
            <a 
              href="https://github.com/ton-user" 
              target="_blank" 
              className="text-graphite hover:text-ink transition-colors"
              aria-label="GitHub"
            >
              <GitGraph size={18}/>
            </a>

            <a 
              href="https://linkedin.com/in/ton-user" 
              target="_blank" 
              className="text-graphite hover:text-ink transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={18}/>
            </a>

            <a 
              href="mailto:contact@email.com" 
              className="text-graphite hover:text-ink transition-colors"
              aria-label="Email"
            >
              <Mail size={18}/>
            </a>
        </div>

      </div>
    </footer>
  );
}