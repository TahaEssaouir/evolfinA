"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Building, Factory, Heart, Hotel, Monitor, Package, Plane, Truck } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

type SectorItem = {
  id: number;
  icon: keyof typeof iconMap;
  label: string;
};

const iconMap = {
  Hotel,
  Plane,
  Package,
  Factory,
  Heart,
  Monitor,
  Truck,
  Building,
};

const sectorsData: SectorItem[] = [
  { id: 1, icon: "Hotel", label: "Établissements hôteliers & groupes touristiques" },
  { id: 2, icon: "Plane", label: "Opérateurs du voyage & tour-opérateurs" },
  { id: 3, icon: "Package", label: "Sociétés importatrices" },
  { id: 4, icon: "Factory", label: "Groupes industriels & exportateurs" },
  { id: 5, icon: "Heart", label: "Établissements de santé privés & distributeurs de dispositifs médicaux" },
  { id: 6, icon: "Monitor", label: "Sociétés technologiques & éditeurs de logiciels" },
  { id: 7, icon: "Truck", label: "Commissionnaires en douane & prestataires logistiques" },
  { id: 8, icon: "Building", label: "Sociétés de BTP & groupements à projets internationaux" },
];

export default function Sectors() {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const tagsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const ctaRef = useRef<HTMLDivElement>(null);
  const arrowRef = useRef<HTMLSpanElement>(null);
  const separatorRef = useRef<HTMLDivElement>(null);
  const diamondRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const tags = tagsRef.current.filter(Boolean) as HTMLButtonElement[];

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
        "-=0.25"
      );

    gsap.fromTo(
      tags,
      { opacity: 0, scale: 0.85, y: 15 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.55,
        stagger: 0.07,
        ease: "back.out(1.4)",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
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
          duration: 0.7,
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
          duration: 0.45,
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
      ctaRef.current,
      { y: 18, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ctaRef.current,
          start: "top 90%",
          once: true,
        },
      }
    );

    tags.forEach((tag) => {
      tag.addEventListener("mouseenter", () => {
        gsap.to(tag, {
          backgroundColor: "#0B1220",
          color: "#FFFFFF",
          borderColor: "#0B1220",
          duration: 0.2,
          ease: "power2.out",
        });
      });

      tag.addEventListener("mouseleave", () => {
        gsap.to(tag, {
          backgroundColor: "transparent",
          color: "#0B1220",
          borderColor: "#0B1220",
          duration: 0.2,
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
      <div className="mx-auto flex max-w-6xl flex-col items-center text-center">
        <div ref={separatorRef} className="mb-8 w-full max-w-2xl">
          <div className="separator-line h-px w-full bg-gradient-to-r from-transparent via-slate-300 to-transparent" />
          <div className="mt-[-0.7rem] flex justify-center">
            <span ref={diamondRef} className="text-xl text-[#C9A24B]">
              ◈
            </span>
          </div>
        </div>

        <span
          ref={labelRef}
          className="mb-4 text-[0.7rem] font-semibold uppercase tracking-[0.35em] text-[#C9A24B]"
        >
          SECTEURS
        </span>
        <h2 ref={titleRef} className="text-3xl font-semibold text-[#0B1220] sm:text-4xl lg:text-[2.4rem]">
          Entreprises que nous accompagnons
        </h2>
        <p ref={subtitleRef} className="mx-auto mt-4 max-w-3xl text-base leading-8 text-slate-600 sm:text-lg">
          Nous intervenons auprès de toute entreprise marocaine exposée aux devises dans son activité — import, export, tourisme ou financement international.
        </p>

        <div className="mt-12 flex max-w-4xl flex-wrap justify-center gap-3 sm:gap-4">
          {sectorsData.map((sector, index) => {
            const Icon = iconMap[sector.icon];
            return (
              <button
                key={sector.id}
                ref={(el) => {
                  tagsRef.current[index] = el;
                }}
                type="button"
                className="inline-flex items-center gap-2 rounded-full border border-[#0B1220] px-5 py-2.5 text-sm font-medium text-[#0B1220] transition-colors duration-200"
              >
                <Icon className="h-4 w-4 text-[#C9A24B]" />
                <span>{sector.label}</span>
              </button>
            );
          })}
        </div>

        <div ref={ctaRef} className="mt-12 text-center">
          <p className="text-sm text-slate-500">Votre secteur n&apos;est pas listé ?</p>
          <a
            href="#lead-magnet"
            className="group mt-2 inline-flex items-center gap-2 text-sm font-semibold text-[#C9A24B] transition-colors duration-200 hover:underline"
          >
            <span>Contactez-nous pour évaluer votre exposition</span>
            <span ref={arrowRef} className="transition-transform duration-200 group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
