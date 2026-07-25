"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BarChart3, Building2, Globe, Lock, Scale, Target } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

type Pillar = {
  icon: keyof typeof iconMap;
  title: string;
  text: string;
};

type Benefit = {
  icon: keyof typeof iconMap;
  title: string;
  text: string;
};

const iconMap = {
  Building2,
  Scale,
  Target,
  BarChart3,
  Lock,
  Globe,
};

const pillarsData: Pillar[] = [
  {
    icon: "Building2",
    title: "Expertise salle des marchés",
    text: "Nous parlons le langage des banques et connaissons leurs pratiques de l'intérieur — vous négociez mieux.",
  },
  {
    icon: "Scale",
    title: "Neutralité & indépendance",
    text: "Aucun produit bancaire à vendre. Nos recommandations servent uniquement vos intérêts financiers.",
  },
  {
    icon: "Target",
    title: "Sur-mesure & opérationnel",
    text: "Pas de conseil théorique. Chaque mission débouche sur des actions concrètes et mesurables.",
  },
];

const benefitsData: Benefit[] = [
  {
    icon: "BarChart3",
    title: "Réduction des coûts",
    text: "Optimisation des spreads de change, réduction des commissions bancaires et des pertes de conversion.",
  },
  {
    icon: "Lock",
    title: "Sécurité réglementaire",
    text: "Conformité totale avec la réglementation de l'Office des Changes — zéro risque de redressement.",
  },
  {
    icon: "Globe",
    title: "Vision internationale",
    text: "Accompagnement adapté aux entreprises actives à l'import, à l'export ou dans le tourisme international.",
  },
];

const commitments = [
  "Assurer un suivi proactif et permanent des marchés",
  "Alerter la société avant toute opportunité ou risque identifié",
  "Produire un reporting mensuel détaillé",
  "Garantir une totale confidentialité des données",
  "Maintenir une indépendance totale vis-à-vis des banques",
  "Assurer la conformité réglementaire de toutes les opérations",
];

export default function WhyUs() {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const pillarCardsRef = useRef<Array<HTMLDivElement | null>>([]);
  const pillarIconsRef = useRef<Array<HTMLDivElement | null>>([]);
  const benefitCardsRef = useRef<Array<HTMLDivElement | null>>([]);
  const benefitIconsRef = useRef<Array<HTMLDivElement | null>>([]);
  const separatorRef = useRef<HTMLDivElement>(null);
  const diamondRef = useRef<HTMLSpanElement>(null);
  const commitmentsRef = useRef<HTMLDivElement>(null);
  const commitmentLineRef = useRef<HTMLDivElement>(null);
  const commitmentItemsRef = useRef<Array<HTMLLIElement | null>>([]);

  useEffect(() => {
    if (!sectionRef.current) return;

    const pillarCards = pillarCardsRef.current.filter(Boolean) as HTMLDivElement[];
    const pillarIcons = pillarIconsRef.current.filter(Boolean) as HTMLDivElement[];
    const benefitCards = benefitCardsRef.current.filter(Boolean) as HTMLDivElement[];
    const benefitIcons = benefitIconsRef.current.filter(Boolean) as HTMLDivElement[];
    const commitmentItems = commitmentItemsRef.current.filter(Boolean) as HTMLLIElement[];

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        once: true,
      },
    });

    tl.fromTo(
      labelRef.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }
    )
      .fromTo(
        titleRef.current,
        { y: 25, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" },
        "-=0.3"
      )
      .fromTo(
        subtitleRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" },
        "-=0.3"
      );

    gsap.fromTo(
      pillarCards,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.75,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 72%",
          once: true,
        },
      }
    );

    gsap.fromTo(
      pillarIcons,
      { scale: 0.5, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.55,
        stagger: 0.15,
        ease: "back.out(2)",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 72%",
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

    gsap.fromTo(
      benefitCards,
      { y: 35, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: separatorRef.current,
          start: "top 75%",
          once: true,
        },
      }
    );

    gsap.fromTo(
      benefitIcons,
      { scale: 0.7, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.45,
        stagger: 0.1,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: separatorRef.current,
          start: "top 75%",
          once: true,
        },
      }
    );

    gsap.fromTo(
      commitmentsRef.current,
      { y: 25, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: commitmentsRef.current,
          start: "top 80%",
          once: true,
        },
      }
    );

    gsap.fromTo(
      commitmentLineRef.current,
      { scaleY: 0, transformOrigin: "top" },
      {
        scaleY: 1,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: commitmentsRef.current,
          start: "top 80%",
          once: true,
        },
      }
    );

    gsap.fromTo(
      commitmentItems,
      { y: 16, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: commitmentsRef.current,
          start: "top 78%",
          once: true,
        },
      }
    );

    const addHover = (card: HTMLDivElement | null, icon: HTMLDivElement | null) => {
      if (!card || !icon) return;

      card.addEventListener("mouseenter", () => {
        gsap.to(card, { y: -5, duration: 0.25, ease: "power2.out" });
        gsap.to(icon, { scale: 1.12, duration: 0.25, ease: "power2.out" });
      });

      card.addEventListener("mouseleave", () => {
        gsap.to(card, { y: 0, duration: 0.25, ease: "power2.out" });
        gsap.to(icon, { scale: 1, duration: 0.25, ease: "power2.out" });
      });
    };

    pillarCards.forEach((card, index) => addHover(card, pillarIcons[index]));
    benefitCards.forEach((card, index) => addHover(card, benefitIcons[index]));

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="why-us"
      className="relative overflow-hidden bg-[#0B1220] px-6 py-20 text-white sm:px-8 md:px-12 lg:px-20 lg:py-24"
    >
      <div className="mx-auto flex max-w-7xl flex-col">
        <div className="mx-auto max-w-3xl text-center">
          <span
            ref={labelRef}
            className="mb-4 block text-[0.7rem] font-semibold uppercase tracking-[0.35em] text-[#C9A24B]"
          >
            POURQUOI NOUS
          </span>
          <h2 ref={titleRef} className="text-3xl font-semibold text-white sm:text-4xl lg:text-[2.5rem]">
            Notre Valeur Ajoutée
          </h2>
          <p ref={subtitleRef} className="mx-auto mt-4 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            Un cabinet indépendant, issu de la salle des marchés, entièrement dédié à vos intérêts financiers.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {pillarsData.map((pillar, index) => {
            const Icon = iconMap[pillar.icon];
            return (
              <div
                key={pillar.title}
                ref={(el) => {
                  pillarCardsRef.current[index] = el;
                }}
                className="rounded-[1.25rem] border border-white/10 bg-[#111827] p-8 shadow-[0_18px_45px_rgba(2,6,23,0.2)]"
              >
                <div
                  ref={(el) => {
                    pillarIconsRef.current[index] = el;
                  }}
                  className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#C9A24B]/30 bg-[#C9A24B]/10 text-[#C9A24B]"
                >
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mt-6 text-center text-xl font-semibold text-[#C9A24B]">{pillar.title}</h3>
                <p className="mt-4 text-center text-sm leading-7 text-slate-300">{pillar.text}</p>
              </div>
            );
          })}
        </div>

        <div ref={separatorRef} className="relative my-14 flex items-center justify-center">
          <div className="separator-line h-px w-full max-w-2xl bg-gradient-to-r from-transparent via-white/30 to-transparent" />
          <span ref={diamondRef} className="absolute text-xl text-[#C9A24B]">
            ◈
          </span>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {benefitsData.map((benefit, index) => {
            const Icon = iconMap[benefit.icon];
            return (
              <div
                key={benefit.title}
                ref={(el) => {
                  benefitCardsRef.current[index] = el;
                }}
                className="rounded-[1rem] border border-white/10 bg-white/5 p-6"
              >
                <div
                  ref={(el) => {
                    benefitIconsRef.current[index] = el;
                  }}
                  className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#C9A24B]/20 bg-[#C9A24B]/10 text-[#C9A24B]"
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-[#C9A24B]">{benefit.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{benefit.text}</p>
              </div>
            );
          })}
        </div>

        <div
          ref={commitmentsRef}
          className="relative mt-16 rounded-[1.5rem] border border-[#C9A24B]/20 bg-[#0F172A] p-8 sm:p-10"
        >
          <div
            ref={commitmentLineRef}
            className="absolute left-0 top-0 h-full w-[2px] origin-top bg-[#C9A24B]"
          />
          <h3 className="text-xl font-semibold text-[#C9A24B]">EVOLFIN s&apos;engage à :</h3>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {commitments.map((item, index) => (
              <li
                key={item}
                ref={(el) => {
                  commitmentItemsRef.current[index] = el;
                }}
                className="flex items-start gap-2 text-sm leading-7 text-slate-300"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C9A24B]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}