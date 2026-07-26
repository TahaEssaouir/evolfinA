"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

/* ─────────────────────────────────────────────────────────────────────────────
   DATA
───────────────────────────────────────────────────────────────────────────── */

const MISSIONS_DATA = [
  {
    tag: "MISSION 01",
    badge: "Focus Couverture",
    title: "Gestion du Risque de Change",
    modules: [
      {
        title: "Diagnostic & Audit d'exposition",
        bullets: [
          "Cartographie complète des flux en devises",
          "Identification des expositions nettes",
          "Analyse du bilan de change",
          "Rapport d'audit avec recommandations",
        ],
      },
      {
        title: "Stratégie de couverture",
        bullets: [
          "Politique de couverture adaptée",
          "Sélection : change à terme, options, swaps",
          "Négociation avec les banques",
          "Suivi de l'efficacité dans le temps",
        ],
      },
      {
        title: "Optimisation du résultat",
        bullets: [
          "Benchmark des cours traités vs marché",
          "Optimisation du timing des conversions",
          "Stratégie de netting interne",
          "Tableaux de bord de suivi P&L",
        ],
      },
      {
        title: "Accompagnement continu (Retainer)",
        bullets: [
          "Veille sur les marchés (EUR/MAD, USD/MAD)",
          "Alertes et opportunités de couverture",
          "Point mensuel avec la direction",
          "Interlocuteur dédié en salle des marchés",
        ],
      },
    ],
  },
  {
    tag: "MISSION 02",
    badge: "Focus Réglementaire",
    title: "Trade Finance & Conformité",
    modules: [
      {
        title: "Instruments de Trade Finance",
        bullets: [
          "Conseil sur le mode de règlement",
          "Montage L/C Import & Export",
          "Accompagnement remises documentaires",
          "Optimisation des délais et coûts bancaires",
        ],
      },
      {
        title: "Réglementation Office des Changes",
        bullets: [
          "Conformité des opérations d'import/export",
          "Dossiers de rapatriement de recettes",
          "Règles de délégation et facturation",
          "Mise à jour des procédures internes",
        ],
      },
      {
        title: "Financement international",
        bullets: [
          "Structuration des financements à l'import",
          "Optimisation du besoin en fonds de roulement",
          "Négociation des lignes trade",
          "Garanties bancaires (SBLC, soumission)",
        ],
      },
      {
        title: "Formation & Compétence",
        bullets: [
          "Formation aux instruments de couverture",
          "Sensibilisation à la réglementation",
          "Ateliers pratiques (opérations documentaires)",
          "Structuration de la fonction trésorerie",
        ],
      },
    ],
  },
];

/* ─────────────────────────────────────────────────────────────────────────────
   COMPOSANTS INTERNES
───────────────────────────────────────────────────────────────────────────── */

function PlusIcon() {
  return (
    <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
    </svg>
  );
}

function MinusIcon() {
  return (
    <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12h-15" />
    </svg>
  );
}

function ModuleCard({ title, bullets }: { title: string; bullets: string[] }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <h4 className="mb-3 font-sans text-[0.9rem] font-bold text-black leading-snug">
        {title}
      </h4>
      <ul className="space-y-2">
        {bullets.map((b, i) => (
          <li key={i} className="flex items-start gap-2.5">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gray-400" />
            <span className="font-sans text-[0.8rem] leading-relaxed text-gray-600">
              {b}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────────────────────────────────────────── */

export default function Missions() {
  const sectionRef = useRef<HTMLElement>(null);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".mission-header-content",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".accordion-item",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".accordion-item",
            start: "top 80%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  const toggleAccordion = (index: number) => {
    setExpandedIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      ref={sectionRef}
      id="missions"
      className="relative bg-white px-6 py-24 md:py-32 overflow-hidden"
    >
      {/* Ajout de items-start ici pour forcer la colonne de gauche à rester en haut */}
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 relative z-10 items-start">
        
        {/* COLONNE GAUCHE (Statique / Sticky) */}
        <div className="lg:col-span-4">
          {/* L'effet sticky permet à la colonne de gauche de suivre l'utilisateur s'il descend dans l'accordéon */}
          <div className="mission-header-content lg:sticky lg:top-32">
            
            {/* 1. Le mini-tag "● MISSIONS" */}
            <div className="flex items-center gap-2.5 mb-12 lg:mt-6">
              <span className="w-1.5 h-1.5 rounded-full bg-black shrink-0" />
              <span className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-black">
                Missions
              </span>
            </div>

            {/* 2. Le Titre massif sur 2 lignes exactes */}
            <h2 className="font-sans text-4xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight text-black leading-[1.08]">
              Notre Réponse <br />
              Opérationnelle
            </h2>

          </div>
        </div>

        {/* COLONNE DROITE (L'Accordéon) */}
        <div className="lg:col-span-8">
          <div className="border-t border-gray-200">
            {MISSIONS_DATA.map((mission, index) => {
              const isExpanded = expandedIndex === index;

              return (
                <div
                  key={index}
                  className={`accordion-item overflow-hidden transition-all duration-500 ease-in-out ${
                    isExpanded
                      ? "bg-[#ECF0F1] rounded-2xl p-6 lg:p-8 my-6"
                      : "border-b border-gray-200 py-6 lg:py-8 hover:bg-gray-50"
                  }`}
                >
                  {/* Ligne cliquable de l'accordéon */}
                  <div
                    className="flex items-center justify-between cursor-pointer group"
                    onClick={() => toggleAccordion(index)}
                  >
                    <div className="flex items-center gap-6 sm:gap-10">
                      <span className="font-mono text-sm sm:text-base text-gray-800">
                        0{index + 1}
                      </span>
                      <h3 className="font-sans text-xl sm:text-2xl lg:text-3xl font-medium tracking-tight text-black">
                        {mission.title}
                      </h3>
                    </div>

                    {/* Bouton Cercle +/- */}
                    <div
                      className={`shrink-0 flex items-center justify-center w-12 h-12 rounded-full transition-all duration-300 ${
                        isExpanded
                          ? "bg-black text-white rotate-0"
                          : "bg-[#ECF0F1] text-black group-hover:bg-gray-200 rotate-90"
                      }`}
                    >
                      {isExpanded ? <MinusIcon /> : <PlusIcon />}
                    </div>
                  </div>

                  {/* Contenu déployé (Modules) */}
                  <div
                    className={`grid transition-all duration-500 ease-in-out ${
                      isExpanded ? "grid-rows-[1fr] opacity-100 mt-8 pt-6 border-t border-gray-300/50" : "grid-rows-[0fr] opacity-0 mt-0 pt-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="mb-6 flex items-center gap-3">
                        <span className="rounded-full border border-gray-300 bg-white px-3 py-1 font-sans text-[0.7rem] font-semibold uppercase tracking-widest text-black">
                          {mission.badge}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {mission.modules.map((mod, i) => (
                          <ModuleCard key={i} title={mod.title} bullets={mod.bullets} />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}