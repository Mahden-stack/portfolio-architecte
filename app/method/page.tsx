"use client";

import { motion } from "framer-motion";
import { Database, ShieldCheck, Smartphone, Zap, Layers, Cpu, Ban } from "lucide-react";

export default function MethodPage() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-20">
      
      {/* 1. MANIFESTE (Intro) */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-24 border-l-2 border-accent pl-6 md:pl-10 py-2"
      >
        <span className="font-mono text-xs text-accent mb-4 block">01. PHILOSOPHIE</span>
        <h1 className="text-3xl md:text-5xl font-bold text-ink mb-6 leading-tight">
          Le code n'est que la <br />dernière étape du processus.
        </h1>
        <p className="text-lg text-graphite max-w-2xl leading-relaxed">
          Trop de projets échouent par précipitation. Je commence par un tableau blanc, pas par un IDE. 
          Je ne construis pas pour l'instant présent, mais pour les cinq prochaines années de votre activité.
        </p>
      </motion.div>

      {/* 2. LES 3 PILIERS (Colonnes) */}
      <div className="grid md:grid-cols-3 gap-12 mb-32">
        <Pillar 
          icon={Database} 
          title="Data-First Design" 
          desc="Avant de dessiner un bouton, je structure vos données. Une base de données mal conçue est une dette technique immédiate. Je garantis un schéma normalisé et performant."
        />
        <Pillar 
          icon={ShieldCheck} 
          title="Sobriété Technique" 
          desc="Je refuse la complexité inutile. Je n'utilise pas une librairie parce qu'elle est à la mode, mais parce qu'elle est stable. Je privilégie les écosystèmes matures."
        />
        <Pillar 
          icon={Smartphone} 
          title="Architecture Adaptative" 
          desc="Pas de dogme. J'utilise des monolithes modulaires pour la gestion interne (ERP) et des architectures découplées (API + Next.js) pour l'omnicanal et le mobile."
        />
      </div>

      {/* 3. L'ARSENAL (La Stack en 2 Modes) */}
      <div className="mb-24">
        <div className="flex items-center gap-4 mb-10">
            <h2 className="text-2xl font-bold text-ink">L'Arsenal Technique</h2>
            <div className="h-[1px] bg-ink/10 flex-grow"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
            
            {/* MODE A : Unifié */}
            <div className="bg-white p-8 border border-ink/5 rounded-sm relative overflow-hidden group hover:border-accent/30 transition-colors">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Layers size={80} />
                </div>
                <h3 className="font-mono text-accent text-sm mb-2">MODE A : ÉCOSYSTÈME UNIFIÉ</h3>
                <h4 className="text-xl font-bold text-ink mb-4">Laravel + Inertia</h4>
                <p className="text-graphite text-sm mb-6">
                    Idéal pour les Dashboards, SaaS B2B et outils métiers complexes. 
                    Supprime la latence API et accélère le développement par deux.
                </p>
                <ul className="text-sm font-mono text-ink space-y-2">
                    <li className="flex gap-2"><span>•</span> Backend: Laravel (PHP)</li>
                    <li className="flex gap-2"><span>•</span> Frontend: React (via Inertia)</li>
                    <li className="flex gap-2"><span>•</span> Auth: Session Based (Secure)</li>
                </ul>
            </div>

            {/* MODE B : Découplé */}
            <div className="bg-ink p-8 border border-ink/5 rounded-sm relative overflow-hidden group text-paper">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity text-paper">
                    <Cpu size={80} />
                </div>
                <h3 className="font-mono text-accent text-sm mb-2">MODE B : ÉCOSYSTÈME DÉCOUPLÉ</h3>
                <h4 className="text-xl font-bold text-white mb-4">API-First + Next.js + Mobile</h4>
                <p className="text-gray-400 text-sm mb-6">
                    Pour les applications Grand Public nécessitant SEO, performance mondiale et application mobile native.
                </p>
                <ul className="text-sm font-mono text-gray-300 space-y-2">
                    <li className="flex gap-2"><span>•</span> Core: Laravel API (Sanctum)</li>
                    <li className="flex gap-2"><span>•</span> Web: Next.js (App Router)</li>
                    <li className="flex gap-2"><span>•</span> Mobile: React Native (Expo)</li>
                </ul>
            </div>

        </div>
      </div>

      {/* 4. CE QUE JE NE FAIS PAS (Anti-Portfolio) */}
      <div className="bg-red-50/50 border border-red-100 p-8 rounded-sm">
        <div className="flex items-start gap-4">
            <Ban className="text-red-800 mt-1" size={20} />
            <div>
                <h3 className="font-bold text-red-900 mb-2">Périmètre d'intervention strict</h3>
                <p className="text-red-800/70 text-sm mb-4">Pour garantir la qualité, je refuse systématiquement :</p>
                <ul className="list-disc pl-4 text-sm text-red-800/80 space-y-1">
                    <li>Les bricolages rapides sur CMS (Wordpress, Wix...)</li>
                    <li>Les projets sans cahier des charges ou phase d'analyse</li>
                    <li>Les missions où la sécurité est sacrifiée pour le délai</li>
                </ul>
            </div>
        </div>
      </div>

    </section>
  );
}

// Composant Helper pour les piliers
function Pillar({ icon: Icon, title, desc }: any) {
    return (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="group"
        >
            <div className="w-10 h-10 bg-ink/5 flex items-center justify-center rounded mb-4 group-hover:bg-accent group-hover:text-paper transition-colors">
                <Icon size={20} />
            </div>
            <h3 className="font-bold text-lg text-ink mb-3">{title}</h3>
            <p className="text-sm text-graphite leading-relaxed">
                {desc}
            </p>
        </motion.div>
    )
}