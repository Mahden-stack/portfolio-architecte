"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, GitCommit, Database, Server, Smartphone, Layout } from "lucide-react";

export default function ProjectsPage() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-20">
      
      {/* 1. EN-TÊTE DE SECTION */}
      <div className="mb-20">
        <span className="font-mono text-xs text-accent mb-2 block">02. ÉTUDES DE CAS</span>
        <h1 className="text-4xl md:text-5xl font-bold text-ink mb-6">
          Problèmes complexes,<br /> 
          solutions <span className="text-graphite">architecturées.</span>
        </h1>
        <p className="text-lg text-graphite max-w-2xl">
          Sélection de projets où la contrainte technique était le défi principal.
          Ici, pas de sites vitrines simples, mais des applications critiques pour le business.
        </p>
      </div>

      {/* 2. LISTE DES PROJETS */}
      <div className="flex flex-col gap-24">
        
        {/* PROJET 1 : GESTION DE STOCK (Le Monolithe Robuste) */}
        <ProjectCard 
          id="01"
          title="Architecture Stock Distribué & Valorisation Temps Réel"
          role="Lead Backend / Architecte"
          context="Logistique / Import-Export"
          stack={["Laravel", "Inertia", "MySQL Optimized", "Redis Queues"]}
          description="Refonte complète d'un système de gestion de 15 000+ références. Le défi n'était pas l'interface, mais l'intégrité des données face à des imports massifs et des accès concurrents."
          stats={[
            { label: "Temps d'import", value: "-92%", desc: "Passage de 4min à 20s" },
            { label: "Erreurs Stock", value: "0.1%", desc: "Grâce aux transactions ACID" },
          ]}
        >
            {/* Visualisation Code (Abstrait) - CORRIGÉ */}
            <div className="bg-ink/5 p-4 rounded-sm border border-ink/10 font-mono text-xs text-graphite overflow-hidden">
                <div className="flex items-center gap-2 mb-2 text-ink/50 border-b border-ink/10 pb-2">
                  <Database size={14} />
                  <span>Transaction.php</span>
                </div>
                <p className="text-accent">DB::transaction(function () use ($rows) &#123;</p>
                <p className="pl-4 text-ink">foreach ($rows as $row) &#123;</p>
                <p className="pl-8 text-graphite">// Atomic locking for inventory integrity</p>
                
                {/* ICI : on a remplacé les flèches "->" par "-&gt;" */}
                <p className="pl-8 text-ink">$product = Product::lockForUpdate()-&gt;find($id);</p>
                <p className="pl-8 text-ink">$product-&gt;recalculateWeightedAverageCost();</p>
                
                <p className="pl-4 text-ink">&#125;</p>
                <p className="text-accent">&#125;);</p>
            </div>
        </ProjectCard>

        {/* PROJET 2 : L'ECOSYSTEME MOBILE (La Flexibilité API) */}
        <ProjectCard 
          id="02"
          title="Plateforme SaaS Omnicanale (Web & Mobile)"
          role="Fullstack Developer"
          context="Fintech / Service Client"
          stack={["Next.js", "Laravel API", "React Native", "Expo"]}
          description="Création d'un écosystème unifié. Une seule API Laravel alimente un dashboard web performant (Next.js) et une application mobile native (Expo), garantissant une cohérence totale des règles métier."
          stats={[
            { label: "Code partagé", value: "70%", desc: "Entre Web et Mobile (Types, Hooks)" },
            { label: "Latency", value: "<100ms", desc: "Edge Caching sur Next.js" },
          ]}
        >
             {/* Visualisation Architecture (Abstrait) */}
             <div className="grid grid-cols-3 gap-2 h-full items-center text-center font-mono text-xs">
                <div className="p-3 bg-white border border-ink/10 rounded flex flex-col items-center gap-2">
                    <Smartphone size={20} className="text-ink" />
                    <span>App Mobile</span>
                </div>
                <div className="relative">
                    <div className="border-t-2 border-dashed border-ink/20 w-full absolute top-1/2 left-0 -translate-y-1/2"></div>
                    <span className="relative bg-paper px-2 text-ink/50 text-[10px]">REST API</span>
                </div>
                <div className="p-3 bg-white border border-ink/10 rounded flex flex-col items-center gap-2">
                    <Server size={20} className="text-ink" />
                    <span>Laravel Core</span>
                </div>
             </div>
        </ProjectCard>

      </div>
    </section>
  );
}

// COMPOSANT CARTE PROJET
function ProjectCard({ id, title, role, context, stack, description, stats, children }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="group grid md:grid-cols-12 gap-8 border-t border-ink/10 pt-12"
    >
      
      {/* COLONNE GAUCHE : Infos & Description */}
      <div className="md:col-span-7 flex flex-col h-full">
        <div className="flex items-baseline gap-4 mb-4">
          <span className="font-mono text-2xl text-ink/20 font-bold">{id}</span>
          <h2 className="text-2xl font-bold text-ink group-hover:text-accent transition-colors">
            {title}
          </h2>
        </div>

        <div className="flex flex-wrap gap-y-2 gap-x-6 text-sm font-mono text-graphite mb-6">
            <span className="flex items-center gap-1"><GitCommit size={14}/> {role}</span>
            <span className="flex items-center gap-1"><Layout size={14}/> {context}</span>
        </div>

        <p className="text-graphite leading-relaxed mb-8">
          {description}
        </p>

        {/* Tags Stack */}
        <div className="mt-auto flex flex-wrap gap-2">
          {stack.map((tech: string) => (
            <span key={tech} className="px-2 py-1 bg-ink/5 text-ink text-xs font-mono rounded">
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* COLONNE DROITE : Visuel Technique & Stats */}
      <div className="md:col-span-5 flex flex-col gap-6">
        
        {/* Le visuel "Code" ou "Schema" */}
        <div className="bg-white p-4 rounded shadow-sm border border-ink/5 min-h-[160px] flex flex-col justify-center">
            {children}
        </div>

        {/* Les Statistiques Clés */}
        <div className="grid grid-cols-2 gap-4">
          {stats.map((stat: any, index: number) => (
            <div key={index} className="border-l-2 border-accent/20 pl-3">
              <div className="text-xl font-bold text-ink">{stat.value}</div>
              <div className="text-xs font-mono text-graphite uppercase tracking-wide mb-1">{stat.label}</div>
              <div className="text-[10px] text-ink/40 leading-tight">{stat.desc}</div>
            </div>
          ))}
        </div>

      </div>
    </motion.div>
  );
}