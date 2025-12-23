"use client";

import { motion } from "framer-motion";
import { ArrowRight, Terminal, Layers, Database, Cpu, ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function Home() {
  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="flex flex-col gap-32 pb-20">
      
      {/* === SECTION 1 : HERO (Identique à avant) === */}
      <section className="flex flex-col justify-center min-h-[85vh] px-6 max-w-5xl mx-auto">
        <motion.div 
          initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.5 }}
          className="flex items-center gap-2 mb-8 font-mono text-xs text-accent"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
          </span>
          AVAILABLE_FOR_WORK :: Q1_2026
        </motion.div>

        <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.5, delay: 0.1 }}>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-ink mb-6 leading-[1.1]">
            Je ne code pas juste <br className="hidden md:block" />
            des sites web. <br />
            <span className="text-graphite">Je conçois des systèmes.</span>
          </h1>
        </motion.div>

        <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.5, delay: 0.2 }} className="max-w-2xl">
          <p className="text-lg md:text-xl text-graphite mb-10 leading-relaxed">
            Architecte Web spécialisé dans les applications complexes.
            Je privilégie la <strong>stabilité des données</strong> à la hype, 
            et la <strong>maintenabilité</strong> à la vitesse.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/projets" className="group flex items-center justify-center gap-2 bg-ink text-paper px-6 py-3 rounded-sm font-medium transition-transform hover:translate-y-[-2px]">
              Voir les études de cas
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/methode" className="flex items-center justify-center gap-2 border border-ink/20 text-ink px-6 py-3 rounded-sm font-medium hover:bg-ink/5 transition-colors">
              Comprendre ma méthode
            </Link>
          </div>
        </motion.div>

        <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.5, delay: 0.4 }} className="mt-24 pt-8 border-t border-ink/10">
          <p className="font-mono text-xs text-graphite mb-4 uppercase tracking-wider">Core Architecture Stack</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <TechItem icon={Terminal} label="Laravel Ecosystem" desc="Backend & API" />
            <TechItem icon={Layers} label="Inertia.js / Next" desc="Frontend Monolith" />
            <TechItem icon={Database} label="SQL & Redis" desc="Data Integrity" />
            <TechItem icon={Cpu} label="React Native" desc="Mobile Cross-platform" />
          </div>
        </motion.div>
      </section>


      {/* === SECTION 2 : FEATURED PROJECT (Teaser) === */}
      <section className="px-6 max-w-5xl mx-auto w-full">
        <div className="flex items-end justify-between mb-8">
            <h2 className="text-sm font-mono text-accent">PROJET SÉLECTIONNÉ</h2>
            <Link href="/projets" className="text-sm font-mono text-ink underline hover:text-accent">Voir tout -&gt;</Link>
        </div>
        
        <div className="group relative border border-ink/10 bg-white p-8 md:p-12 hover:border-accent/30 transition-all duration-500">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <h3 className="text-3xl font-bold text-ink mb-4">Architecture Stock Distribué</h3>
                    <p className="text-graphite mb-6 leading-relaxed">
                        Comment passer de 15% d'erreurs de stock à 0.1% grâce aux transactions ACID et aux files d'attentes. Une refonte complète pour un leader logistique.
                    </p>
                    <ul className="flex gap-2 mb-8">
                        <li className="px-2 py-1 bg-ink/5 text-xs font-mono">Laravel</li>
                        <li className="px-2 py-1 bg-ink/5 text-xs font-mono">Redis</li>
                        <li className="px-2 py-1 bg-ink/5 text-xs font-mono">Vue.js</li>
                    </ul>
                    <Link href="/projets" className="inline-flex items-center gap-2 text-ink font-bold hover:text-accent transition-colors">
                        Lire l'étude de cas <ArrowRight size={16} />
                    </Link>
                </div>
                {/* Abstract Visual Representation */}
                <div className="h-64 bg-paper border border-ink/5 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#1A1A1A_1px,transparent_1px)] [background-size:16px_16px]"></div>
                    <div className="font-mono text-xs text-accent bg-ink/5 p-4 rounded border border-ink/10">
                        <div className="flex gap-4 mb-2"><span className="text-ink">Sync::dispatch()</span><span className="text-green-600">DONE 24ms</span></div>
                        <div className="flex gap-4 mb-2"><span className="text-ink">Stock::update()</span><span className="text-green-600">DONE 12ms</span></div>
                        <div className="flex gap-4"><span className="text-ink">Notify::user()</span><span className="text-yellow-600">QUEUED</span></div>
                    </div>
                </div>
            </div>
        </div>
      </section>


      {/* === SECTION 3 : JOURNAL PREVIEW === */}
      <section className="px-6 max-w-5xl mx-auto w-full">
        <h2 className="text-sm font-mono text-accent mb-8">DERNIÈRES RÉFLEXIONS</h2>
        <div className="grid md:grid-cols-3 gap-6">
            <JournalCard title="Pourquoi je parie sur le SSR" date="22 OCT 2024" />
            <JournalCard title="La dette technique comme instrument" date="10 SEP 2024" />
            <JournalCard title="Refactoring : Pattern Strangler" date="15 JUIN 2024" />
        </div>
      </section>

    </div>
  );
}

// Helpers
function TechItem({ icon: Icon, label, desc }: any) {
  return (
    <div className="flex items-start gap-3 group cursor-default">
      <div className="p-2 bg-ink/5 rounded text-ink group-hover:bg-accent group-hover:text-paper transition-colors">
        <Icon size={18} />
      </div>
      <div>
        <h4 className="text-sm font-bold text-ink">{label}</h4>
        <p className="text-xs text-graphite font-mono">{desc}</p>
      </div>
    </div>
  );
}

function JournalCard({ title, date }: any) {
    return (
        <Link href="/journal" className="block p-6 border border-ink/10 bg-white hover:border-ink/30 transition-colors group">
            <span className="text-xs font-mono text-graphite mb-2 block">{date}</span>
            <h3 className="text-lg font-bold text-ink group-hover:text-accent transition-colors flex justify-between items-start">
                {title}
                <ArrowUpRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </h3>
        </Link>
    )
}