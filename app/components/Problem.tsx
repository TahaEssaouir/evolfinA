"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function Problem() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });

      // 1. Eyebrow + headline
      tl.fromTo(
        ".prob-header",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: "power3.out" }
      );

      // 2. Math shock band
      tl.fromTo(
        ".prob-shock",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, ease: "power3.out" },
        "-=0.5"
      );

      // 3. Three pain cards with stagger
      tl.fromTo(
        ".prob-card",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75, stagger: 0.2, ease: "power3.out" },
        "-=0.45"
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="problem"
      className="relative bg-white px-6 py-20 overflow-hidden"
    >
      {/* Subtle top border */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#A1B9D8]/40 to-transparent" />

      {/* Ambient glow — very subtle */}
      <div className="pointer-events-none absolute -top-32 right-0 h-[360px] w-[360px] rounded-full bg-rose-100/40 blur-[90px]" />
      <div className="pointer-events-none absolute -bottom-32 left-0 h-[300px] w-[300px] rounded-full bg-[#CFDCEE]/60 blur-[80px]" />

      <div className="relative z-10 mx-auto max-w-5xl">

        {/* ── 1. SECTION HEADER ─────────────────────────────────────────── */}
        <div className="prob-header mb-14 max-w-3xl">
          {/* Eyebrow */}
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-blue-300/50 bg-blue-50 px-4 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-pulse" />
            <span className="font-sans text-[0.70rem] font-semibold uppercase tracking-[0.22em] text-blue-500">
              Le Péril Financier Invisible
            </span>
          </div>

          {/* H2 */}
          <h2 className="font-sans text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-dark sm:text-4xl lg:text-[2.75rem]">
            Une simple variation de{" "}
            <span className="bg-gradient-to-r from-rose-500 to-amber-500 bg-clip-text text-transparent">
              0,5%
            </span>{" "}
            ampute directement votre marge nette.
          </h2>

          {/* Intro paragraph */}
          <p className="mt-6 font-sans text-base leading-relaxed text-dark/60 sm:text-[1.05rem]">
            Sur un volume de 25 millions de Dirhams, la volatilité des devises n&apos;est pas un aléa
            statistique : c&apos;est une fuite de trésorerie que votre comptabilité découvre{" "}
            <span className="italic font-medium text-dark/80">en retard.</span>
          </p>
        </div>

        {/* ── 2. MATH SHOCK BAND ────────────────────────────────────────── */}
        <div className="prob-shock mb-14 rounded-2xl border border-rose-200/80 bg-rose-50/40 p-0.5 shadow-[0_4px_32px_-8px_rgba(239,68,68,0.10)]">
          <div className="rounded-[14px] bg-gradient-to-br from-[#FFF8F8] via-white to-[#F8FAFC] px-6 py-8 sm:px-10 sm:py-10">

            {/* Equation */}
            <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:justify-center sm:gap-0">

              {/* Block: Exposition */}
              <div className="flex flex-col items-center text-center">
                <span className="mb-2 font-sans text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-dark/40">
                  Exposition
                </span>
                <div className="rounded-xl border border-dark/10 bg-white px-5 py-3.5 shadow-sm">
                  <span className="font-sans text-xl font-bold tracking-tight text-dark sm:text-2xl">
                    25 000 000 MAD
                  </span>
                </div>
              </div>

              {/* Operator × */}
              <span className="px-5 font-sans text-2xl font-light text-dark/25 sm:text-3xl">
                ×
              </span>

              {/* Block: Décalage */}
              <div className="flex flex-col items-center text-center">
                <span className="mb-2 font-sans text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-dark/40">
                  Décalage minime
                </span>
                <div className="rounded-xl border border-amber-300/60 bg-amber-50 px-5 py-3.5 shadow-sm">
                  <span className="font-sans text-xl font-bold tracking-tight text-amber-600 sm:text-2xl">
                    + 0,50%
                  </span>
                </div>
              </div>

              {/* Operator = */}
              <span className="px-5 font-sans text-2xl font-light text-dark/25 sm:text-3xl">
                =
              </span>

              {/* Block: Perte */}
              <div className="flex flex-col items-center text-center">
                <span className="mb-2 font-sans text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-rose-400/80">
                  Perte sèche
                </span>
                <div className="rounded-xl border border-rose-300/60 bg-rose-50 px-5 py-3.5 shadow-[0_2px_16px_-4px_rgba(239,68,68,0.18)]">
                  <span className="font-sans text-xl font-bold tracking-tight text-rose-600 sm:text-2xl">
                    − 125 000 MAD
                  </span>
                </div>
              </div>
            </div>

            {/* Caption */}
            <p className="mt-8 text-center font-sans text-sm leading-relaxed text-dark/40 sm:text-[0.92rem]">
              Cet argent n&apos;a pas disparu.{" "}
              <span className="font-medium text-dark/65">
                Il a été absorbé par les marges de conversion de votre banque.
              </span>
            </p>
          </div>
        </div>

        {/* ── 3. THREE PAIN CARDS ────────────────────────────────────────── */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

          {/* Card 1 — L'opacité des Spreads Bancaires */}
          <div className="prob-card group relative overflow-hidden rounded-2xl border border-dark/[0.07] bg-[#FAFAFA] p-7 transition-all duration-400 hover:border-rose-200 hover:bg-white hover:shadow-md">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-rose-300/50 to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100" />

            {/* Icon */}
            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-dark/[0.07] bg-white shadow-sm">
              <svg className="h-5 w-5 text-dark/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.964-7.178z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>

            <span className="mb-3 inline-block font-sans text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-dark/30">
              Hémorragie 01
            </span>

            <h3 className="mb-3 font-sans text-[1.05rem] font-semibold leading-snug text-dark">
              L&apos;Opacité des Spreads Bancaires
            </h3>

            <p className="font-sans text-[0.88rem] leading-relaxed text-dark/55">
              Vos équipes traitent à l&apos;aveugle en salle des marchés, sans connaître le cours réel
              de la devise au moment T. L&apos;écart capturé par la banque reste invisible dans votre
              avis d&apos;opéré.
            </p>

            <div className="mt-6 flex items-center gap-2">
              <div className="h-1 w-1 rounded-full bg-rose-400" />
              <span className="font-sans text-[0.72rem] text-rose-500/80">Coût invisible & non auditable</span>
            </div>
          </div>

          {/* Card 2 — Le Couperet de l'Office des Changes */}
          <div className="prob-card group relative overflow-hidden rounded-2xl border border-dark/[0.07] bg-[#FAFAFA] p-7 transition-all duration-400 hover:border-amber-200 hover:bg-white hover:shadow-md">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-300/50 to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100" />

            {/* Icon */}
            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-dark/[0.07] bg-white shadow-sm">
              <svg className="h-5 w-5 text-dark/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
              </svg>
            </div>

            <span className="mb-3 inline-block font-sans text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-dark/30">
              Hémorragie 02
            </span>

            <h3 className="mb-3 font-sans text-[1.05rem] font-semibold leading-snug text-dark">
              Le Couperet de l&apos;Office des Changes
            </h3>

            <p className="font-sans text-[0.88rem] leading-relaxed text-dark/55">
              La réglementation de rapatriement des devises est d&apos;une rigueur extrême. Une
              instruction erronée, une échéance manquée ou un libellé inexact expose votre
              entreprise à un risque de redressement immédiat.
            </p>

            <div className="mt-6 flex items-center gap-2">
              <div className="h-1 w-1 rounded-full bg-amber-500" />
              <span className="font-sans text-[0.72rem] text-amber-600/80">Risque réglementaire majeur</span>
            </div>
          </div>

          {/* Card 3 — La Trésorerie Réactive */}
          <div className="prob-card group relative overflow-hidden rounded-2xl border border-dark/[0.07] bg-[#FAFAFA] p-7 transition-all duration-400 hover:border-[#A1B9D8]/50 hover:bg-white hover:shadow-md">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#A1B9D8]/50 to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100" />

            {/* Icon */}
            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-dark/[0.07] bg-white shadow-sm">
              <svg className="h-5 w-5 text-dark/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>

            <span className="mb-3 inline-block font-sans text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-dark/30">
              Hémorragie 03
            </span>

            <h3 className="mb-3 font-sans text-[1.05rem] font-semibold leading-snug text-dark">
              La Trésorerie Réactive
            </h3>

            <p className="font-sans text-[0.88rem] leading-relaxed text-dark/55">
              Faute d&apos;outils d&apos;anticipation, votre entreprise convertit les devises le jour même
              de l&apos;échéance fournisseur — subissant le cours du marché sans levier de
              négociation ni stratégie de couverture préalable.
            </p>

            <div className="mt-6 flex items-center gap-2">
              <div className="h-1 w-1 rounded-full bg-[#A1B9D8]" />
              <span className="font-sans text-[0.72rem] text-[#6B8FAD]">Absence totale d&apos;anticipation</span>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom border */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#A1B9D8]/30 to-transparent" />
    </section>
  );
}

