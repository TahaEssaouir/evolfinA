"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

export default function ProblemStats() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const introRef = useRef<HTMLParagraphElement>(null);
  const cardsRef = useRef<Array<HTMLDivElement | null>>([]);
  const highlightRef = useRef<HTMLDivElement>(null);
  const stat1Ref = useRef<HTMLSpanElement>(null);
  const stat2Ref = useRef<HTMLSpanElement>(null);
  const stat3FirstRef = useRef<HTMLSpanElement>(null);
  const stat3SecondRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !titleRef.current || !introRef.current || !highlightRef.current) {
      return;
    }

    const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[];

    const animateValue = (
      element: HTMLSpanElement | null,
      endValue: number,
      formatter: (value: number) => string,
      duration = 1.4,
      delay = 0
    ) => {
      if (!element) return;

      const value = { current: 0 };

      gsap.to(value, {
        current: endValue,
        duration,
        delay,
        ease: "power2.out",
        onUpdate: () => {
          element.textContent = formatter(value.current);
        },
      });
    };

    const tl = gsap.timeline({ paused: true });

    tl.fromTo(
      titleRef.current,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
    )
      .fromTo(
        introRef.current,
        { y: 25, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" },
        "-=0.45"
      )
      .fromTo(
        cards,
        { y: 35, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75, stagger: 0.15, ease: "power3.out" },
        "-=0.35"
      )
      .fromTo(
        highlightRef.current,
        { y: 25, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" },
        "-=0.2"
      );

    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top 80%",
      once: true,
      onEnter: () => {
        tl.play();
        animateValue(stat1Ref.current, 2, (value) => `${Math.round(value)}%`, 1.4, 0.2);
        animateValue(stat2Ref.current, 500000, (value) => `${Math.round(value).toLocaleString("fr-FR")} MAD`, 1.6, 0.25);
        animateValue(stat3FirstRef.current, 25, (value) => `${Math.round(value)}M`, 1.3, 0.3);
        animateValue(stat3SecondRef.current, 100, (value) => `${Math.round(value)}M`, 1.3, 0.55);
      },
    });

    return () => {
      trigger.kill();
      tl.kill();
      ScrollTrigger.getAll().forEach((triggerInstance) => triggerInstance.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-white px-6 py-20 sm:px-8 md:px-12 lg:px-20 lg:py-24 text-slate-900"
    >
      <div className="mx-auto flex max-w-7xl flex-col">
        <div className="mx-auto max-w-3xl text-center">
          <h2
            ref={titleRef}
            className="text-3xl font-semibold leading-tight text-slate-900 sm:text-4xl lg:text-[2.6rem]"
          >
           Probleme : Sans couverture, chaque variation du marché coûte cher.
          </h2>

          <p
            ref={introRef}
            className="mt-5 text-base leading-8 text-slate-600 sm:text-lg"
          >
            L&apos;exposition au risque de change constitue un enjeu financier majeur. Sans stratégie de couverture adaptée,
            chaque variation de l&apos;EUR/MAD ou de l&apos;USD/MAD impacte directement les marges opérationnelles.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          <div
            ref={(el) => {
              cardsRef.current[0] = el;
            }}
            className="rounded-[1.5rem] border border-slate-200 bg-white p-8 shadow-[0_12px_45px_rgba(15,23,42,0.05)]"
          >
            <p className="text-5xl font-semibold leading-none text-sky-600 sm:text-6xl">
              <span ref={stat1Ref}>0%</span>
            </p>
            <p className="mt-4 text-lg font-semibold text-[#0B1220]">de variation USD/MAD</p>
            <p className="mt-2 text-sm text-slate-500">suffit à tout changer</p>
          </div>

          <div
            ref={(el) => {
              cardsRef.current[1] = el;
            }}
            className="rounded-[1.5rem] border border-slate-200 bg-white p-8 shadow-[0_12px_45px_rgba(15,23,42,0.05)]"
          >
            <p className="text-4xl font-semibold leading-none text-sky-600 sm:text-5xl">
              <span ref={stat2Ref}>0 MAD</span>
            </p>
            <p className="mt-4 text-lg font-semibold text-[#0B1220]">d&apos;exposition directe</p>
            <p className="mt-2 text-sm text-slate-500">sur un volume annuel de 25M MAD</p>
          </div>

          <div
            ref={(el) => {
              cardsRef.current[2] = el;
            }}
            className="rounded-[1.5rem] border border-slate-200 bg-white p-8 shadow-[0_12px_45px_rgba(15,23,42,0.05)]"
          >
            <div className="flex flex-wrap items-end gap-2 text-4xl font-semibold leading-none text-sky-600 sm:text-5xl">
              <span ref={stat3FirstRef}>0M</span>
              <span className="mx-1 text-2xl text-slate-400 sm:text-3xl">→</span>
              <span ref={stat3SecondRef}>0M</span>
            </div>
            <p className="mt-4 text-lg font-semibold text-[#0B1220]">potentiel de croissance MAD</p>
            <p className="mt-2 text-sm text-slate-500">un risque qui grandit avec vous</p>
          </div>
        </div>

          <div
            ref={highlightRef}
            className="mt-8 rounded-[1.5rem] border-l-[4px] border-green-500 bg-[#0B1220] p-7 shadow-[0_18px_50px_rgba(11,18,32,0.16)] sm:p-8"
          >
            <p className="text-lg font-medium leading-8 text-white sm:text-xl">
              EVOLFIN a pour mission de transformer ce risque en avantage compétitif maîtrisé.
            </p>
          </div>

        <div className="mt-8 flex justify-start">
          <Link
            href="#lead-magnet"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1220] transition-colors hover:text-blue-700"
          >
            <span>Calculer mon exposition</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
