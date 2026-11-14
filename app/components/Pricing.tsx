"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Calculator, Coins, TrendingUp, Calendar } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Pricing() {
  const sectionRef = useRef<HTMLElement>(null);
  const [volume, setVolume] = useState<number>(25000000);

  // Year 1: Special fixed rate of 0.60% applied to selected volume
  const year1Rate = 0.006;
  const year1Fee = volume * year1Rate;
  const quarterlyFee = year1Fee / 4;

  // Determine current active bracket for Year 2+
  let activeBracketIndex = 0;
  if (volume < 25000000) {
    activeBracketIndex = 0;
  } else if (volume >= 25000000 && volume < 50000000) {
    activeBracketIndex = 1;
  } else if (volume >= 50000000 && volume <= 100000000) {
    activeBracketIndex = 2;
  } else {
    activeBracketIndex = 3;
  }

  const brackets = [
    { label: "Volume < 25M MAD", rate: "0,60%", desc: "Maintien du taux préférentiel" },
    { label: "Volume 25M - 50M MAD", rate: "0,80%", desc: "Taux intermédiaire de croissance" },
    { label: "Volume 50M - 100M MAD", rate: "1,00%", desc: "Taux cible de consolidation" },
    { label: "Volume > 100M MAD", rate: "À négocier", desc: "Formule sur-mesure grand volume" },
  ];

  const formatNumber = (num: number) => {
    return Math.round(num).toLocaleString("fr-FR");
  };

  useGSAP(
    () => {
      // Header Animation
      gsap.fromTo(
        ".pricing-header",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );

      // Cards Animation (Bento Grid cards)
      gsap.fromTo(
        ".pricing-card",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".pricing-card",
            start: "top 80%",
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
      id="pricing"
      className="relative bg-white px-6 py-20 md:py-28 overflow-hidden"
    >
      {/* Ambient background glows matching WhyUs */}
      <div className="pointer-events-none absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-[#C5A880]/3 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-blue-500/3 blur-[120px]" />

      <div className="mx-auto max-w-5xl relative z-10">
        
        {/* ── SECTION HEADER ── */}
        <div className="pricing-header mb-16 max-w-3xl">
          {/* Mini-tag inspired by WhyUs */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-[#C5A880]/30 bg-[#C5A880]/5 relative">
              <div className="absolute inset-1 rounded-full border border-dashed border-[#C5A880]/20 animate-[spin_25s_linear_infinite]"></div>
              <div className="w-2 h-2 bg-[#C5A880] rotate-45" />
            </div>
            <div>
              <span className="block font-sans text-xs font-semibold uppercase tracking-[0.25em] text-[#B68E56]">
                Modèle Économique
              </span>
            </div>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-gray-900 tracking-wide font-normal mb-6">
            Proposition tarifaire & Projections.
          </h2>
          <p className="font-sans text-sm md:text-base leading-relaxed text-gray-500 max-w-2xl">
            En considération du volume actuel et du potentiel de croissance de la Société X, EVOLFIN propose une tarification transparente pour la première année de collaboration, assise exclusivement sur le volume géré.
          </p>
        </div>

        {/* ── INTERACTIVE DASHBOARD GRID ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-10">
          
          {/* COLONNE GAUCHE : Simulateur interactif */}
          <div className="pricing-card lg:col-span-7 bg-[#FBF9F6] border border-gray-200/60 rounded-3xl p-6 md:p-10 flex flex-col justify-between transition-all duration-300 hover:shadow-sm hover:border-gray-300">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-[#B68E56]/10 flex items-center justify-center text-[#B68E56]">
                  <Calculator className="w-5 h-5" />
                </div>
                <h3 className="font-sans text-xl font-bold text-gray-900">
                  Simulateur de Flux & Honoraires
                </h3>
              </div>
              
              <p className="font-sans text-xs md:text-sm text-gray-600 mb-8 leading-relaxed">
                Faites glisser le curseur pour simuler vos honoraires de l'Année 1 sur la base de votre volume annuel géré de devises (USD + EUR).
              </p>

              {/* Slider Box */}
              <div className="space-y-4 mb-8 bg-white border border-gray-150 rounded-2xl p-6 shadow-sm">
                <div className="flex justify-between items-baseline flex-wrap gap-2">
                  <span className="font-sans text-[10px] font-bold uppercase tracking-wider text-gray-400">
                    Volume Annuel Estimé
                  </span>
                  <span className="font-sans text-2xl font-bold text-black tracking-tight">
                    {formatNumber(volume)} <span className="text-xs font-semibold text-gray-400">MAD</span>
                  </span>
                </div>

                <div className="relative pt-2">
                  <input
                    type="range"
                    min="10000000"
                    max="150000000"
                    step="5000000"
                    value={volume}
                    onChange={(e) => setVolume(Number(e.target.value))}
                    className="w-full h-2 bg-gray-250 rounded-lg appearance-none cursor-pointer accent-[#B68E56] focus:outline-none focus:ring-2 focus:ring-[#B68E56]/30 transition-all"
                  />
                  <div className="flex justify-between text-[10px] text-gray-400 mt-2 font-mono">
                    <span>10M MAD</span>
                    <span>50M MAD</span>
                    <span>100M MAD</span>
                    <span>150M+ MAD</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Dynamic Results Card */}
            <div className="bg-white border border-gray-150 rounded-2xl p-6 shadow-sm space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-gray-150">
                {/* Annual projection */}
                <div className="pb-4 sm:pb-0">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B68E56]" />
                    <span className="font-sans text-[10px] font-bold uppercase tracking-wider text-gray-450">
                      Honoraires Année 1
                    </span>
                  </div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-sans text-3xl font-extrabold text-gray-900 tracking-tight">
                      {formatNumber(year1Fee)}
                    </span>
                    <span className="font-sans text-xs font-semibold text-gray-400">
                      MAD / an
                    </span>
                  </div>
                  <p className="font-sans text-[11px] text-gray-500 mt-1.5">
                    Sur la base d'un taux fixe préférentiel de 0,60%
                  </p>
                </div>

                {/* Quarterly billing */}
                <div className="pt-4 sm:pt-0 sm:pl-6">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="font-sans text-[10px] font-bold uppercase tracking-wider text-gray-450">
                      Facturation Trimestrielle
                    </span>
                  </div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-sans text-2xl font-extrabold text-gray-900 tracking-tight">
                      {formatNumber(quarterlyFee)}
                    </span>
                    <span className="font-sans text-xs font-semibold text-gray-400">
                      MAD
                    </span>
                  </div>
                  <p className="font-sans text-[11px] text-gray-500 mt-1.5">
                    Soit 4 versements par an (au choix)
                  </p>
                </div>
              </div>

              {/* Savings indicator */}
              <div className="border-t border-gray-100 pt-4 flex items-center justify-between flex-wrap gap-2 text-xs text-gray-500">
                <span className="flex items-center gap-1.5 font-medium text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                  <Coins className="w-3.5 h-3.5" />
                  Optimisation moyenne : ~ -45%
                </span>
                <span className="font-mono text-[10px] text-gray-400">
                  Économies de spreads vs banques
                </span>
              </div>
            </div>
          </div>

          {/* COLONNE DROITE: Clause de croissance et notes */}
          <div className="pricing-card lg:col-span-5 flex flex-col gap-6">
            
            {/* Clause de Croissance Card */}
            <div className="bg-white border border-gray-200/80 rounded-3xl p-6 md:p-8 flex-1 transition-all duration-300 hover:shadow-sm hover:border-gray-300">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-full bg-[#B68E56]/5 border border-[#B68E56]/10 flex items-center justify-center text-[#B68E56]">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-sans text-base font-bold text-gray-900 leading-tight">
                    Grille de révision tarifaire
                  </h4>
                  <p className="text-[10px] font-sans text-[#B68E56] font-bold uppercase tracking-wider">
                    Année 2 & Suivantes (Croissance)
                  </p>
                </div>
              </div>

              <p className="font-sans text-xs leading-relaxed text-gray-500 mb-6">
                À compter de l'année 2, les honoraires seront révisés sur la base du volume réellement géré au cours de l'exercice précédent. Votre tranche active est mise en avant :
              </p>

              {/* Dynamic highlights based on slider value */}
              <div className="space-y-3">
                {brackets.map((bracket, index) => {
                  const isActive = activeBracketIndex === index;
                  return (
                    <div
                      key={index}
                      className={`relative flex items-center justify-between p-3.5 rounded-xl border transition-all duration-300 ${
                        isActive
                          ? "bg-gradient-to-r from-[#B68E56]/5 to-transparent border-[#B68E56] shadow-[0_2px_10px_-3px_rgba(182,142,86,0.15)]"
                          : "bg-gray-50 border-gray-250/60 opacity-60 hover:opacity-90"
                      }`}
                    >
                      {isActive && (
                        <div className="absolute -left-1 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#B68E56]" />
                      )}
                      <div>
                        <p className={`font-sans text-xs font-bold ${isActive ? 'text-gray-900' : 'text-gray-700'}`}>
                          {bracket.label}
                        </p>
                        <p className="font-sans text-[10px] text-gray-400">
                          {bracket.desc}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className={`font-sans text-xs sm:text-sm font-extrabold ${isActive ? 'text-[#B68E56]' : 'text-gray-950'}`}>
                          {bracket.rate}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Note & Legal Frame */}
            <div className="bg-gray-900 text-white rounded-3xl p-6 md:p-8 space-y-4 transition-all duration-300 hover:bg-black">
              <h4 className="font-sans text-xs font-bold uppercase tracking-widest text-[#C5A880]">
                Conditions de collaboration
              </h4>
              
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center shrink-0 mt-0.5 text-white">
                    <Calendar className="w-3 h-3" />
                  </div>
                  <p className="font-sans text-xs text-gray-300 leading-relaxed">
                    <strong>Facturation flexible</strong> : trimestrielle ou mensuelle au choix du client pour optimiser les flux de trésorerie.
                  </p>
                </li>
                
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center shrink-0 mt-0.5 text-white">
                    <svg className="w-3 h-3 text-[#C5A880]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <p className="font-sans text-xs text-gray-300 leading-relaxed">
                    <strong>Ajustement de fin d'exercice</strong> : régularisation à la hausse ou à la baisse basée sur le volume de change effectivement traité.
                  </p>
                </li>
              </ul>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[10px] text-gray-400 font-mono">
                <span>Sans commissions cachées</span>
                <span>Honoraires au volume géré</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}