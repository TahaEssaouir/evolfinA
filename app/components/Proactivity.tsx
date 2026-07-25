"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { TrendingDown, Calendar, Globe, Scale, Target, BarChart3 } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const DECLENCHEURS = [
  {
    badge: "[ SEUIL > 0.5% ]",
    number: "01",
    icon: TrendingDown,
    iconColor: "text-blue-500 bg-blue-50",
    title: "Variation de marché significative",
    description: "Toute variation de l'EUR/MAD ou USD/MAD supérieure à 0,5% déclenche une alerte et une recommandation de couverture ou de conversion.",
  },
  {
    badge: "[ ECHÉANCE J-30 ]",
    number: "02",
    icon: Calendar,
    iconColor: "text-rose-500 bg-rose-50",
    title: "Échéance de paiement à venir",
    description: "30 jours avant toute échéance fournisseur en devises, EVOLFIN analyse l'opportunité de couverture et propose une stratégie d'exécution.",
  },
  {
    badge: "[ NOUVEAU CONTRAT ]",
    number: "03",
    icon: Globe,
    iconColor: "text-indigo-500 bg-indigo-50",
    title: "Nouvelle opération internationale",
    description: "Tout nouveau contrat en devises est analysé pour évaluer l'exposition et recommander l'instrument de couverture le plus adapté.",
  },
  {
    badge: "[ VEILLE LÉGALE ]",
    number: "04",
    icon: Scale,
    iconColor: "text-cyan-500 bg-cyan-50",
    title: "Évolution réglementaire",
    description: "Toute nouvelle circulaire de l'Office des Changes ou décision de Bank Al-Maghrib impactant les opérations internationales fait l'objet d'une note d'information.",
  },
  {
    badge: "[ SIGNAL DE COURS ]",
    number: "05",
    icon: Target,
    iconColor: "text-red-500 bg-red-50",
    title: "Opportunité de marché",
    description: "Dès qu'un niveau de cours favorable se présente, EVOLFIN contacte la société pour saisir l'opportunité de couverture ou de conversion avantageuse.",
  },
  {
    badge: "[ RAPPORT MENSUEL ]",
    number: "06",
    icon: BarChart3,
    iconColor: "text-emerald-500 bg-emerald-50",
    title: "Reporting mensuel",
    description: "Un bilan mensuel du résultat de change, de l'efficacité des couvertures et des recommandations pour le mois suivant est transmis à la direction.",
  },
];

export default function Proactivity() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Animation for the header elements
      gsap.fromTo(
        ".pro-header-item",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );

      // Animation for the 6 trigger cards with stagger
      gsap.fromTo(
        ".pro-card",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".pro-cards-grid",
            start: "top 85%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="proactivity"
      className="relative bg-white px-6 py-24 md:py-32 overflow-hidden font-sans"
    >
      {/* Container */}
      <div className="mx-auto max-w-7xl relative z-10">
        
        {/* ── 1. SECTION HEADER ─────────────────────────────────────────── */}
        <div className="max-w-4xl">
          {/* Mini-tag */}
          <div className="pro-header-item flex items-center gap-2.5 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-black shrink-0" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-black">
              Protocole
            </span>
          </div>

          {/* Massive Title H2 */}
          <h2 className="pro-header-item text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-black leading-[1.1] mb-6">
            Nous n'attendons pas votre appel. <br className="hidden sm:inline" />
            Nous déclenchons l'action.
          </h2>

          {/* Subtitle */}
          <p className="pro-header-item text-base md:text-lg text-gray-600 max-w-3xl leading-relaxed">
            Une surveillance continue des marchés. Nos consultants s'autosaisissent et vous contactent automatiquement dès que l'un de ces 6 scénarios se présente :
          </p>
        </div>

        {/* ── 2. CARDS GRID ─────────────────────────────────────────────── */}
        <div className="pro-cards-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-16">
          {DECLENCHEURS.map((card, idx) => {
            const IconComponent = card.icon;
            return (
              <div
                key={idx}
                className="pro-card group flex flex-col justify-between rounded-2xl bg-[#F8F9FA] border border-gray-200/80 p-6 sm:p-8 transition-all duration-300 ease-in-out hover:shadow-md hover:-translate-y-0.5 hover:border-black"
              >
                <div>
                  {/* Top line of card */}
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[0.7rem] bg-white px-2.5 py-1 border border-gray-200 rounded-md text-black font-semibold tracking-wide">
                      {card.badge}
                    </span>
                    <span className="text-gray-400 font-mono text-sm font-medium">
                      {card.number}
                    </span>
                  </div>

                  {/* Icon & Title Row */}
                  <div className="flex items-start gap-4 mt-6 mb-3">
                    <div className={`p-2 rounded-lg shrink-0 ${card.iconColor}`}>
                      <IconComponent className="w-5 h-5" strokeWidth={2} />
                    </div>
                    <h3 className="text-lg font-bold text-black leading-snug">
                      {card.title}
                    </h3>
                  </div>

                  {/* Paragraph */}
                  <p className="text-sm leading-relaxed text-gray-600 mt-2">
                    {card.description}
                  </p>
                </div>

                {/* Footer of card */}
                <div className="text-[10px] font-mono text-gray-400 pt-4 mt-6 border-t border-gray-200/60 flex items-center justify-between">
                  <span>action_requise:</span>
                  <span className="text-gray-500 font-semibold">[ Appel & Recommandation ]</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
