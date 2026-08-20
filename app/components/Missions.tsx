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
    image:
      "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1200&q=80",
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
    image:
      "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1200&q=80",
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

function SparkleIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.2} stroke="currentColor" className="h-6 w-6">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
    </svg>
  );
}

function MinusIcon() {
  return (
    <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.2} stroke="currentColor" className="h-6 w-6">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12h-15" />
    </svg>
  );
}

function ModuleItem({ title, bullets }: { title: string; bullets: string[] }) {
  return (
    <div className="flex h-full flex-col">
      <h4 className="mb-2 font-sans text-[1rem] font-medium tracking-tight text-black leading-snug">
        {title}
      </h4>
      <ul className="space-y-2">
        {bullets.map((b, i) => (
          <li key={i} className="flex items-start gap-2.5">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
            <span className="font-sans text-[0.85rem] leading-relaxed text-black/60">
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
  const containerRef = useRef(null);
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
      className="relative w-full px-4 py-12 md:px-6 md:py-20"
    >
      <div ref={containerRef} className="mx-auto max-w-5xl w-full">
        
        <div className="grid grid-cols-1 gap-12 relative z-10 items-start lg:grid-cols-12 lg:gap-14">
          
          {/* COLONNE GAUCHE (Titre Sticky) */}
          <div className="lg:col-span-5">
            <div className="mission-header-content lg:sticky lg:top-32">
              
              <div className="mb-6 flex items-center gap-2.5 lg:mb-8 lg:mt-6">
                <SparkleIcon className="h-[1.125rem] w-[1.125rem] text-sky-500 shrink-0" />
                <span className="font-sans text-[0.9rem] font-medium uppercase tracking-widest text-sky-600">
                  Missions
                </span>
              </div>

              <h2 className="max-w-sm font-sans text-[2.2rem] font-medium tracking-tight text-black leading-[1.05] sm:text-[2.8rem] lg:text-[3.2rem]">
                Notre réponse <br />
                opérationnelle
              </h2>
            </div>
          </div>

          {/* COLONNE DROITE (Accordéon) */}
          <div className="lg:col-span-7">
            <div className="flex flex-col">
              {MISSIONS_DATA.map((mission, index) => {
                const isExpanded = expandedIndex === index;

                return (
                  <div key={index} className="accordion-item flex group">
                    
                    {/* Numérotation */}
                    <div className="w-10 shrink-0 mt-6 flex h-14 items-center sm:w-14">
                      <span className="font-sans text-[0.85rem] text-black/60">
                        0{index + 1}
                      </span>
                    </div>

                    {/* Contenu principal */}
                    <div className="flex-1 border-b border-black/10 pb-6 pt-6">
                      
                      {/* Ligne cliquable */}
                      <div
                        className="flex min-h-[3.5rem] cursor-pointer items-center justify-between gap-4"
                        onClick={() => toggleAccordion(index)}
                      >
                        <h3 className="font-sans text-[1.1rem] font-normal tracking-tight text-black transition-colors group-hover:text-black/60 sm:text-[1.3rem] lg:text-[1.4rem]">
                          {mission.title}
                        </h3>

                        {/* Bouton Cercle +/- */}
                        <div
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                            isExpanded
                              ? "bg-sky-300 text-black shadow-sm"
                              : "bg-[#F3F4F6] text-black group-hover:bg-sky-200 group-hover:text-sky-900"
                          }`}
                        >
                          {isExpanded ? <MinusIcon /> : <PlusIcon />}
                        </div>
                      </div>

                      {/* Contenu déployé avec effet CARD */}
                      <div
                        className={`grid transition-all duration-500 ease-in-out ${
                          isExpanded
                            ? "grid-rows-[1fr] opacity-100 mt-6"
                            : "grid-rows-[0fr] opacity-0 mt-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          {/* ⬇️ Début de la Card ⬇️ */}
                          <div className="rounded-[2rem] bg-[#F8F9FA] border border-black/5 p-6 sm:p-8 md:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] mb-4">
                            
                            {/* Badge et Tag */}
                            <div className="mb-6 flex items-center gap-3">
                              <span className="inline-flex rounded-full bg-sky-100 px-3 py-1 font-sans text-[0.7rem] font-semibold uppercase tracking-wider text-sky-800">
                                {mission.badge}
                              </span>
                              <span className="font-sans text-[0.75rem] font-medium uppercase tracking-widest text-black/40">
                                {mission.tag}
                              </span>
                            </div>

                            {/* Image */}
                            <div className="mb-8 overflow-hidden rounded-2xl bg-black/5 shadow-sm">
                              <div
                                className="h-40 w-full bg-cover bg-center md:h-52 transition-transform duration-700 hover:scale-105"
                                style={{ backgroundImage: `url('${mission.image}')` }}
                              />
                            </div>

                            {/* Grille de modules */}
                            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:gap-10">
                              {mission.modules.map((mod, i) => (
                                <ModuleItem key={i} title={mod.title} bullets={mod.bullets} />
                              ))}
                            </div>

                          </div>
                          {/* ⬆️ Fin de la Card ⬆️ */}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}