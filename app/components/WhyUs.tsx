"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

type CardData = {
  title: string;
  text: string;
};

// Fusion des piliers et des bénéfices pour créer une grille homogène de 6 cartes
const cardsData: CardData[] = [
  {
    title: "Expertise salle des marchés",
    text: "Nous parlons le langage des banques et connaissons leurs pratiques de l'intérieur — vous négociez mieux.",
  },
  {
    title: "Neutralité & indépendance",
    text: "Aucun produit bancaire à vendre. Nos recommandations servent uniquement vos intérêts financiers.",
  },
  {
    title: "Sur-mesure & opérationnel",
    text: "Pas de conseil théorique. Chaque mission débouche sur des actions concrètes et mesurables.",
  },
  {
    title: "Réduction des coûts",
    text: "Optimisation des spreads de change, réduction des commissions bancaires et des pertes de conversion.",
  },
  {
    title: "Sécurité réglementaire",
    text: "Conformité totale avec la réglementation de l'Office des Changes — zéro risque de redressement.",
  },
  {
    title: "Vision internationale",
    text: "Accompagnement adapté aux entreprises actives à l'import, à l'export ou dans le tourisme international.",
  },
];

const commitments = [
  "Suivi proactif et permanent des marchés",
  "Alerte avant toute opportunité ou risque",
  "Reporting mensuel détaillé",
  "Confidentialité absolue des données",
  "Indépendance totale vis-à-vis des banques",
  "Conformité réglementaire garantie",
];

// L'icône Sparkle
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

export default function WhyUs() {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<Array<HTMLDivElement | null>>([]);
  const commitmentsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[];

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        once: true,
      },
    });

    // Animation de l'en-tête (Label + Grand texte)
    tl.fromTo(
      labelRef.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }
    ).fromTo(
      textRef.current,
      { y: 25, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
      "-=0.4"
    );

    // Animation de la grille de cartes
    gsap.fromTo(
      cards,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: cards[0], // Déclenche quand la première carte apparaît
          start: "top 85%",
          once: true,
        },
      }
    );

    // Animation des engagements en bas
    if (commitmentsRef.current) {
      gsap.fromTo(
        commitmentsRef.current,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: commitmentsRef.current,
            start: "top 90%",
            once: true,
          },
        }
      );
    }

    // Effet de survol sur les cartes avec animation du texte (couleur sky)
    cards.forEach((card) => {
      const numberEl = card.querySelector(".card-number");
      
      card.addEventListener("mouseenter", () => {
        gsap.to(card, { y: -5, duration: 0.25, ease: "power2.out" });
        if (numberEl) {
          gsap.to(numberEl, { color: "#38bdf8", opacity: 1, duration: 0.25 }); // sky-400
        }
      });
      
      card.addEventListener("mouseleave", () => {
        gsap.to(card, { y: 0, duration: 0.25, ease: "power2.out" });
        if (numberEl) {
          gsap.to(numberEl, { color: "#94a3b8", duration: 0.25 }); // slate-400
        }
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="why-us"
      className="relative w-full px-4 py-8 md:px-8 md:py-12 bg-white overflow-hidden"
    >
      <div className="mx-auto max-w-6xl w-full px-4 py-6 md:px-10 md:py-8 lg:py-10">
        
        {/* ── LIGNE DU HAUT : Deux colonnes (Titre / Grand texte) ── */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10 mb-12 lg:mb-16">
          
          <div className="lg:col-span-4">
            <div ref={labelRef} className="flex items-center gap-2.5 mt-2 lg:mt-3">
              {/* Icône légèrement agrandie (h-4.5 w-4.5) pour s'équilibrer avec le texte plus grand */}
              <SparkleIcon className="h-[1.125rem] w-[1.125rem] text-sky-500 shrink-0" />
              {/* ⬇️ Taille augmentée : passage à text-[0.9rem] ⬇️ */}
              <span className="font-medium text-sky-600 tracking-widest text-[0.9rem] uppercase">
                Pourquoi Nous
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <h2
              ref={textRef}
              className="font-sans text-[1.6rem] font-normal tracking-tight text-black leading-[1.2] sm:text-[2rem] lg:text-[2.4rem]"
            >
              Notre Valeur Ajoutée — Un cabinet indépendant, issu de la salle des marchés, entièrement dédié à vos intérêts financiers.
            </h2>
          </div>
        </div>

        {/* ── GRILLE DE CARTES ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {cardsData.map((card, index) => (
            <div
              key={index}
              ref={(el) => {
                cardsRef.current[index] = el;
              }}
              className="flex flex-col justify-between min-h-[220px] md:min-h-[240px] bg-[#F2F4F7] rounded-[1.5rem] p-8 cursor-default"
            >
              <span className="card-number font-sans text-[0.95rem] font-medium text-slate-400 transition-colors">
                0{index + 1}
              </span>

              <div className="mt-14">
                <h3 className="font-sans text-[1.2rem] font-medium text-gray-900 mb-3 leading-tight">
                  {card.title}
                </h3>
                <p className="font-sans text-[0.95rem] leading-relaxed text-gray-500 font-light">
                  {card.text}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* ── ENGAGEMENTS (Section épurée en bas) ── */}
        <div ref={commitmentsRef} className="mt-16 lg:mt-24 pt-10 border-t border-black/10">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-16">
            <h3 className="font-sans text-xl font-medium text-black shrink-0 lg:w-1/4">
              EVOLFIN s&apos;engage à :
            </h3>
            
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 w-full">
              {commitments.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-sky-300 text-black">
                    <Check className="h-2.5 w-2.5" />
                  </div>
                  <span className="font-sans text-[0.9rem] leading-relaxed text-black/70">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>
    </section>
  );
}