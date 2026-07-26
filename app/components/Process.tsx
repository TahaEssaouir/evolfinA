"use client"

import React, { useEffect, useRef } from "react";
import {
  Search,
  Shield,
  TrendingUp,
  RefreshCw,
  FileText,
  UserCheck,
  Bell,
  ChevronRight,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin?.(ScrollTrigger);

const gold = "#C9A24B";

type Step = {
  id: number;
  number: string;
  Icon: React.ComponentType<any>;
  title: string;
  description: string;
  duration: string;
};

const stepsData: Step[] = [
  {
    id: 1,
    number: "01",
    Icon: Search,
    title: "Audit d'exposition",
    description:
      "Cartographie complète des flux en USD et EUR, identification des positions nettes par devise et par échéance. Rapport d'audit avec recommandations priorisées.",
    duration: "Semaine 1-2",
  },
  {
    id: 2,
    number: "02",
    Icon: Shield,
    title: "Stratégie de couverture",
    description:
      "Définition et mise en place d'une politique de couverture adaptée — change à terme, options de change, swaps. Négociation des conditions avec vos banques.",
    duration: "Semaine 3-4",
  },
  {
    id: 3,
    number: "03",
    Icon: TrendingUp,
    title: "Optimisation & Conformité",
    description:
      "Benchmark des cours traités, négociation des conditions bancaires, optimisation du timing des conversions. Accompagnement sur les obligations Office des Changes.",
    duration: "Mois 2",
  },
  {
    id: 4,
    number: "04",
    Icon: RefreshCw,
    title: "Accompagnement continu",
    description:
      "Veille des marchés, alertes d'opportunités, reporting mensuel et point stratégique régulier avec la direction financière. EVOLFIN intervient sans attendre que vous sollicitiez.",
    duration: "En continu",
  },
];

const reassuranceData = [
  {
    Icon: FileText,
    title: "Convention signée",
    text: "La collaboration démarre à réception de la convention.",
  },
  {
    Icon: UserCheck,
    title: "Interlocuteur dédié",
    text: "Un expert EVOLFIN désigné dès le premier jour.",
  },
  {
    Icon: Bell,
    title: "Alertes proactives",
    text: "Nous vous contactons avant que le risque se matérialise.",
  },
];

export default function Process() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const lineRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<Array<HTMLDivElement | null>>([]);
  const iconsRef = useRef<Array<SVGElement | null>>([]);
  const tagsRef = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    if (!gsap || !ScrollTrigger) return;

    const ctx = gsap.context(() => {
      // Header animation
      const headerTargets = sectionRef.current?.querySelectorAll(".process-head > *");
      if (headerTargets) {
        gsap.from(headerTargets, {
          y: 18,
          opacity: 0,
          stagger: 0.08,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        });
      }

      // Draw horizontal line on desktop (scaleX)
      if (lineRef.current) {
        gsap.set(lineRef.current, { transformOrigin: "left center", scaleX: 0 });
        gsap.to(lineRef.current, {
          scaleX: 1,
          ease: "power2.inOut",
          duration: 1.2,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
            end: "bottom 10%",
            scrub: 0.9,
          },
        });
      }

      // Cards appear after line
      gsap.from(cardsRef.current.filter(Boolean), {
        y: 25,
        opacity: 0,
        stagger: 0.18,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 55%",
        },
      });

      // Icons rotate when their card appears
      iconsRef.current.forEach((iconEl, i) => {
        if (!iconEl) return;
        gsap.fromTo(
          iconEl,
          { rotate: 0, scale: 0.95 },
          {
            rotate: 360,
            scale: 1,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
              trigger: cardsRef.current[i],
              start: "top 80%",
            },
          }
        );
      });

      // Tags scale in
      gsap.from(tagsRef.current.filter(Boolean), {
        scale: 0,
        opacity: 0,
        stagger: 0.12,
        duration: 0.5,
        ease: "back.out(2)",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
        },
      });

      // Hover effects
      cardsRef.current.forEach((card) => {
        if (!card) return;
        const onEnter = () =>
          gsap.to(card, { y: -6, borderColor: gold, duration: 0.25 });
        const onLeave = () => gsap.to(card, { y: 0, borderColor: "rgba(255,255,255,0.06)", duration: 0.35 });
        card.addEventListener("mouseenter", onEnter);
        card.addEventListener("mouseleave", onLeave);
        // cleanup
        return () => {
          card.removeEventListener("mouseenter", onEnter);
          card.removeEventListener("mouseleave", onLeave);
        };
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#0B1220] text-white py-16 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <div className="process-head">
          <div className="text-[10px] tracking-widest text-[#C9A24B] uppercase mb-4">
            <span style={{ color: gold }}>COMMENT ÇA MARCHE</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white">Une collaboration structurée en 4 étapes</h2>
          <p className="mt-3 mx-auto text-sm md:text-base text-slate-300 max-w-2xl">
            De l'audit initial au suivi mensuel — EVOLFIN intervient de manière proactive à chaque étape de votre
            activité internationale.
          </p>
        </div>

        {/* Timeline container */}
        <div className="relative mt-12">
          {/* horizontal connecting line (desktop) */}
          <div className="hidden md:block absolute left-6 right-6 top-1/2 -translate-y-1/2 pointer-events-none">
            <div ref={lineRef} className="h-[2px] bg-[rgba(201,162,75,0.95)] origin-left" />
          </div>

          {/* Steps */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 items-start">
            {stepsData.map((step, i) => {
              return (
                <div
                  key={step.id}
                  ref={(el) => {
                    cardsRef.current[i] = el;
                  }}
                  className="relative bg-transparent border border-[rgba(255,255,255,0.06)] rounded-xl p-6 text-left"
                >
                  {/* giant number background */}
                  <div className="pointer-events-none absolute -top-6 -right-4 text-[4.5rem] font-extrabold text-[rgba(201,162,75,0.14)]">
                    {step.number}
                  </div>

                  <div className="flex flex-col items-center text-center">
                    <div className="w-14 h-14 rounded-full bg-[rgba(201,162,75,0.08)] flex items-center justify-center mb-3">
                      <step.Icon
                        ref={(el: SVGElement | null) => (iconsRef.current[i] = el)}
                        size={28}
                        color={gold}
                      />
                    </div>
                    <h3 className="text-white font-semibold text-lg">{step.title}</h3>
                    <p className="text-slate-300 text-sm mt-3 leading-6">{step.description}</p>
                    <div
                      ref={(el) => {
                        tagsRef.current[i] = el;
                      }}
                      className="mt-4 inline-block px-3 py-1 rounded-full text-xs bg-[rgba(201,162,75,0.12)] text-[rgba(201,162,75,0.95)]"
                    >
                      {step.duration}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* vertical line for mobile */}
          <div className="md:hidden absolute left-4 top-0 bottom-0">
            <div className="w-0.5 h-full bg-[rgba(201,162,75,0.9)]" />
          </div>
        </div>

        {/* Reassurance box */}
        <div className="mt-12 border-t border-[rgba(201,162,75,0.12)] pt-8">
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            {reassuranceData.map((it, idx) => (
              <div key={idx} className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-md bg-[rgba(201,162,75,0.06)] flex items-center justify-center mt-1">
                  <it.Icon size={20} color={gold} />
                </div>
                <div>
                  <div className="text-white font-semibold">{it.title}</div>
                  <div className="text-slate-300 text-sm">{it.text}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
