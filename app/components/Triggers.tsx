"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  BarChart3,
  Building2,
  Calendar,
  Scale,
  Target,
  TrendingDown,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

type TriggerItem = {
  id: number;
  icon: keyof typeof iconMap;
  title: string;
  text: string;
};

const iconMap = {
  TrendingDown,
  Calendar,
  Building2,
  Scale,
  Target,
  BarChart3,
};

const triggersData: TriggerItem[] = [
  {
    id: 1,
    icon: "TrendingDown",
    title: "Variation de marché significative",
    text: "Toute variation de l'EUR/MAD ou USD/MAD supérieure à 0,5% déclenche une alerte et une recommandation de couverture ou de conversion.",
  },
  {
    id: 2,
    icon: "Calendar",
    title: "Échéance de paiement à venir",
    text: "30 jours avant toute échéance fournisseur en devises, EVOLFIN analyse l'opportunité de couverture et propose une stratégie d'exécution.",
  },
  {
    id: 3,
    icon: "Building2",
    title: "Nouvelle opération internationale",
    text: "Tout nouveau contrat en devises est analysé pour évaluer l'exposition et recommander l'instrument de couverture le plus adapté.",
  },
  {
    id: 4,
    icon: "Scale",
    title: "Évolution réglementaire",
    text: "Toute nouvelle circulaire de l'Office des Changes ou décision de Bank Al-Maghrib impactant les opérations internationales fait l'objet d'une note d'information.",
  },
  {
    id: 5,
    icon: "Target",
    title: "Opportunité de marché",
    text: "Dès qu'un niveau de cours favorable se présente, EVOLFIN contacte la société pour saisir l'opportunité de couverture ou de conversion avantageuse.",
  },
  {
    id: 6,
    icon: "BarChart3",
    title: "Reporting mensuel",
    text: "Un bilan mensuel du résultat de change, de l'efficacité des couvertures et des recommandations pour le mois suivant est transmis à la direction.",
  },
];

export default function Triggers() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const introRef = useRef<HTMLParagraphElement>(null);
  const proactiveRef = useRef<HTMLSpanElement>(null);
  const separatorRef = useRef<HTMLDivElement>(null);
  const diamondRef = useRef<HTMLSpanElement>(null);
  const cardsRef = useRef<Array<HTMLDivElement | null>>([]);
  const iconsRef = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    if (!sectionRef.current || !titleRef.current || !introRef.current) return;

    const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[];
    const icons = iconsRef.current.filter(Boolean) as HTMLDivElement[];

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 75%",
        once: true,
      },
    });

    tl.fromTo(
      titleRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
    )
      .fromTo(
        introRef.current,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" },
        "-=0.35"
      )
      .fromTo(
        proactiveRef.current,
        { color: "#0B1220", opacity: 0.8 },
        { color: "#C9A24B", opacity: 1, duration: 0.8, ease: "power2.out" },
        "-=0.2"
      );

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
          trigger: sectionRef.current,
          start: "top 70%",
          once: true,
        },
      }
    );

    gsap.fromTo(
      icons,
      { scale: 0.6, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.5,
        stagger: 0.1,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          once: true,
        },
      }
    );

    const separatorLine = separatorRef.current?.querySelector<HTMLElement>(".separator-line");
    if (separatorLine) {
      gsap.fromTo(
        separatorLine,
        { scaleX: 0, transformOrigin: "left center" },
        {
          scaleX: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: separatorRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        diamondRef.current,
        { scale: 0.7, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          ease: "back.out(1.4)",
          scrollTrigger: {
            trigger: separatorRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );
    }

    cards.forEach((card, index) => {
      card.addEventListener("mouseenter", () => {
        gsap.to(card, {
          y: -4,
          boxShadow: "0 20px 40px rgba(11, 18, 32, 0.12)",
          duration: 0.25,
          ease: "power2.out",
        });
      });

      card.addEventListener("mouseleave", () => {
        gsap.to(card, {
          y: 0,
          boxShadow: "0 1px 3px rgba(15, 23, 42, 0.06)",
          duration: 0.25,
          ease: "power2.out",
        });
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-[#FAFAF8] px-6 py-20 text-[#0B1220] sm:px-8 md:px-12 lg:px-20 lg:py-24"
    >
      <div className="mx-auto flex max-w-7xl flex-col">
        <div className="relative mb-10 flex items-center justify-center">
          <div ref={separatorRef} className="w-full max-w-2xl">
            <div className="separator-line h-px w-full bg-gradient-to-r from-transparent via-slate-300 to-transparent" />
            <div className="mt-[-0.7rem] flex justify-center">
              <span ref={diamondRef} className="text-xl text-[#C9A24B]">
                ◈
              </span>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-[0.7rem] font-semibold uppercase tracking-[0.35em] text-[#C9A24B]">
            03
          </p>
          <h2 ref={titleRef} className="text-3xl font-bold text-[#0B1220] sm:text-4xl lg:text-[2.4rem]">
            Déclencheurs d&apos;intervention
          </h2>
          <p ref={introRef} className="mx-auto mt-5 text-base leading-8 text-slate-600 sm:text-lg">
            EVOLFIN intervient de manière <span ref={proactiveRef} className="font-semibold italic text-[#0B1220]">proactive</span> — sans attendre que le client sollicite. Les situations suivantes déclenchent automatiquement une prise de contact et une recommandation d&apos;action :
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {triggersData.map((item, index) => {
            const Icon = iconMap[item.icon];
            return (
              <div
                key={item.id}
                ref={(el) => {
                  cardsRef.current[index] = el;
                }}
                className="rounded-lg border border-slate-200 bg-white p-6 shadow-[0_1px_3px_rgba(15,23,42,0.06)] transition-shadow duration-300"
              >
                <div
                  ref={(el) => {
                    iconsRef.current[index] = el;
                  }}
                  className="mb-5 inline-flex rounded-full border border-[#F2E4B8] bg-[#FFF9EA] p-3 text-[#C9A24B]"
                >
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-[#C9A24B]">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
