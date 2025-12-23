"use client";

import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Calendar, MapPin, ArrowUpRight, Clock } from "lucide-react";
import Link from "next/link";

export default function ContactPage() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-20 min-h-[80vh] flex flex-col justify-center">
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="grid md:grid-cols-2 gap-16 md:gap-24 items-start"
      >
        
        {/* COLONNE GAUCHE : L'Appel à l'action */}
        <div>
            <span className="font-mono text-xs text-accent mb-4 block">04. INITIALISATION</span>
            <h1 className="text-4xl md:text-6xl font-bold text-ink mb-8 leading-tight">
                Démarrons une <br />
                <span className="text-graphite">collaboration.</span>
            </h1>
            <p className="text-lg text-graphite leading-relaxed mb-12">
                Je suis actuellement ouvert aux discussions pour des projets d'architecture technique, 
                de refonte backend ou de développement d'applications critiques (ERP, SaaS).
            </p>

            {/* Le gros lien Email */}
            <a 
                href="mailto:contact@ton-domaine.com" 
                className="group inline-flex items-center gap-4 text-2xl md:text-3xl font-bold text-ink hover:text-accent transition-colors pb-2 border-b-2 border-ink/10 hover:border-accent"
            >
                <Mail className="group-hover:scale-110 transition-transform" />
                <span>contact@email.com</span>
            </a>
        </div>

        {/* COLONNE DROITE : Les Métadonnées (Info Card) */}
        <div className="bg-white p-8 border border-ink/5 rounded-sm shadow-sm">
            <h3 className="font-bold text-ink mb-6 flex items-center gap-2">
                <span className="w-2 h-2 bg-accent rounded-full"></span>
                Informations Système
            </h3>

            <div className="space-y-6 font-mono text-sm">
                
                {/* Disponibilité */}
                <div className="flex items-start gap-4">
                    <Calendar className="text-graphite w-5 h-5" />
                    <div>
                        <span className="block text-graphite text-xs uppercase tracking-wider mb-1">Disponibilité</span>
                        <p className="text-ink font-bold">Q1 2026</p>
                        <p className="text-xs text-accent mt-1">Planning ouvert pour audit préliminaire</p>
                    </div>
                </div>

                {/* Localisation */}
                <div className="flex items-start gap-4">
                    <MapPin className="text-graphite w-5 h-5" />
                    <div>
                        <span className="block text-graphite text-xs uppercase tracking-wider mb-1">Base Opérationnelle</span>
                        <p className="text-ink">Bamako, Mali</p>
                        <p className="text-xs text-graphite/60">Disponible en Remote (International)</p>
                    </div>
                </div>

                {/* Fuseau horaire */}
                <div className="flex items-start gap-4">
                    <Clock className="text-graphite w-5 h-5" />
                    <div>
                        <span className="block text-graphite text-xs uppercase tracking-wider mb-1">Timezone</span>
                        <p className="text-ink">GMT+0</p>
                    </div>
                </div>

                <div className="h-[1px] bg-ink/5 my-4"></div>

                {/* Réseaux Sociaux */}
                <div className="flex flex-col gap-3">
                    <SocialLink href="https://github.com" icon={Github} label="GitHub" username="@tonuser" />
                    <SocialLink href="https://linkedin.com" icon={Linkedin} label="LinkedIn" username="/in/tonprofil" />
                </div>

            </div>
        </div>

      </motion.div>
    </section>
  );
}

// Composant Helper pour les liens sociaux
function SocialLink({ href, icon: Icon, label, username }: any) {
    return (
        <Link 
            href={href} 
            target="_blank"
            className="flex items-center justify-between group p-2 hover:bg-ink/5 rounded transition-colors"
        >
            <div className="flex items-center gap-3">
                <Icon size={16} className="text-ink" />
                <span className="text-ink font-bold">{label}</span>
            </div>
            <div className="flex items-center gap-2 text-graphite group-hover:text-accent">
                <span>{username}</span>
                <ArrowUpRight size={14} />
            </div>
        </Link>
    )
}