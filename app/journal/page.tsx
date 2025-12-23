"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const articles = [
  {
    id: 1,
    date: "2024-10-22",
    title: "Pourquoi je parie encore sur le Server-Side Rendering (SSR) en 2025",
    summary: "Le client-side rendering a ses usages, mais pour la durabilité et le SEO, le serveur reste roi. Analyse de l'impact sur les Core Web Vitals.",
    readTime: "5 min read",
    slug: "#", // Lien vide pour l'instant
  },
  {
    id: 2,
    date: "2024-09-10",
    title: "La dette technique est un instrument financier",
    summary: "Arrêtons de voir la dette technique comme un échec. C'est un emprunt qu'il faut rembourser avec intérêts. Savoir quand l'utiliser est une compétence d'architecte.",
    readTime: "7 min read",
    slug: "#",
  },
  {
    id: 3,
    date: "2024-08-02",
    title: "L'illusion du No-Code pour les processus critiques",
    summary: "Le No-Code est formidable pour le prototypage. Mais quand votre business repose dessus, vous louez votre propre fondation.",
    readTime: "4 min read",
    slug: "#",
  },
  {
    id: 4,
    date: "2024-06-15",
    title: "Refactoring : Stratégie de l'étranglement",
    summary: "Comment réécrire un monolithe legacy sans arrêter la production ? Retour sur l'utilisation du Strangler Fig Pattern.",
    readTime: "10 min read",
    slug: "#",
  },
];

export default function JournalPage() {
  return (
    <section className="max-w-3xl mx-auto px-6 py-20">
      
      {/* Header */}
      <div className="mb-16">
        <span className="font-mono text-xs text-accent mb-2 block">03. OBSERVATIONS</span>
        <h1 className="text-4xl font-bold text-ink mb-6">Notes d'ingénierie.</h1>
        <p className="text-graphite">
          Réflexions sur l'architecture logicielle, la performance et les choix technologiques.
        </p>
      </div>

      {/* Liste des articles */}
      <div className="space-y-12">
        {articles.map((article, index) => (
          <motion.article 
            key={article.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group border-b border-ink/5 pb-12 last:border-0"
          >
            <div className="flex flex-col md:flex-row gap-2 md:gap-8 md:items-baseline mb-3">
                <span className="font-mono text-xs text-accent whitespace-nowrap">{article.date}</span>
                <Link href={article.slug} className="group-hover:text-accent transition-colors">
                    <h2 className="text-xl md:text-2xl font-bold text-ink flex items-center gap-2">
                        {article.title}
                        <ArrowUpRight size={16} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                    </h2>
                </Link>
            </div>
            
            <div className="md:pl-32">
                <p className="text-graphite mb-3 leading-relaxed">
                    {article.summary}
                </p>
                <span className="text-xs font-mono text-ink/40">{article.readTime}</span>
            </div>
          </motion.article>
        ))}
      </div>

    </section>
  );
}