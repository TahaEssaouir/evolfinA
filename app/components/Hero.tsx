"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const ctaContainerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // 1. Badge "MAROC · INTERNATIONAL" : fade-in + slide-down
      tl.fromTo(
        badgeRef.current,
        { y: -20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" },
        0
      );

      // 2. SVG path (change curve) drawing animation
      if (pathRef.current) {
        const pathLength = pathRef.current.getTotalLength();
        gsap.set(pathRef.current, {
          strokeDasharray: pathLength,
          strokeDashoffset: pathLength,
        });

        tl.to(
          pathRef.current,
          {
            strokeDashoffset: 0,
            duration: 2.2,
            ease: "power2.inOut",
          },
          0.2
        );
      }

      // 3. Titre H1: reveal by lines
      tl.fromTo(
        ".hero-title-line",
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, stagger: 0.2, ease: "power3.out" },
        0.2
      );

      // 4. Sous-titre (paragraph with vertical border): fade-in + slide-up
      tl.fromTo(
        ".hero-subtitle-container",
        { x: -30, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.9, ease: "power3.out" },
        "-=0.4"
      );

      // 5. CTA container: fade-in + scale
      tl.fromTo(
        ctaContainerRef.current,
        { scale: 0.95, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.8, ease: "back.out(1.2)" },
        "-=0.3"
      );

      // Extra ambient pulse on the gold line decoration
      gsap.to(".gold-line-glow", {
        opacity: 0.6,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-screen flex-col bg-white text-slate-900 overflow-hidden px-6 pt-28 md:pt-32 lg:pt-36 pb-24 md:px-12 lg:px-20"
    >
      {/* ── BACKGROUND GRAPHICS ── */}
      {/* Subtle radial ambient glows */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-[600px] w-[600px] rounded-full bg-[#C9A24B]/5 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-[600px] w-[600px] rounded-full bg-blue-500/5 blur-[120px]" />

      {/* SVG change curve that draws itself */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1920 1080"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="curve-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C9A24B" stopOpacity="0.25" />
            <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#C9A24B" stopOpacity="0.05" />
          </linearGradient>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path
          ref={pathRef}
          d="M -100,650 C 300,450 450,850 850,550 C 1250,250 1400,750 1800,450 C 1950,300 2050,500 2100,400"
          fill="none"
          stroke="url(#curve-gradient)"
          strokeWidth="3.5"
          filter="url(#glow)"
        />
      </svg>

      {/* ── HEADER NAVIGATION ── */}
      <div className="relative z-10 w-full max-w-7xl mx-auto flex items-end justify-between border-b border-white/10 pb-6 pt-4">
        <div className="flex flex-col">
     
         {/*  <span className="text-[9px] sm:text-[10px] font-mono font-bold tracking-[0.25em] text-sky-600 mt-1.5">
            CONSEIL · CHANGE · TRADE FINANCE
          </span> */}
        </div>

        <div ref={badgeRef} className="shrink-0 mb-1">
         {/*  <div className="bg-indigo-500 text-[#0B1220] font-mono text-[9px] sm:text-[11px] font-black tracking-widest px-3.5 py-1.5 sm:px-5 sm:py-2.5 rounded-sm shadow-md">
            MAROC · INTERNATIONAL
          </div> */}
        </div>
      </div>

      {/* ── HERO CONTENT BODY ── */}
      <div className="relative z-10 flex-1 flex flex-col justify-center w-full max-w-7xl mx-auto mt-12 md:mt-0">
        <div className="max-w-4xl text-left space-y-6">


          {/* H1 Main Headline */}
          <h1 className="font-serif text-slate-900 tracking-wide leading-[1.12] text-4xl sm:text-5xl md:text-6.5xl lg:text-7xl max-w-4xl text-left">
            <span className="block overflow-hidden pb-1">
              <span className="hero-title-line block">Protéger vos marges,</span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span className="hero-title-line block italic text-sky-600">maîtriser votre exposition</span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span className="hero-title-line block">au risque de change.</span>
            </span>
          </h1>

          {/* Subtitle description with gold border */}
          <div className="hero-subtitle-container flex items-stretch gap-5 max-w-2.5xl pt-4">
            {/* Vertical gold decorative bar */}
            <div className="w-[3px] bg-indigo-500 shrink-0 relative">
              <div className="absolute inset-0 bg-[#C9A24B] blur-sm gold-line-glow opacity-30" />
            </div>

            <p className="font-sans text-sm sm:text-base md:text-[1.05rem] leading-relaxed text-slate-600">
              Issu de la salle des marchés, nous apportons une expertise opérationnelle directe à vos équipes financières : stratégie de couverture, optimisation du résultat de change, conformité réglementaire et accompagnement sur les opérations internationales.
            </p>
          </div>

          {/* CTA Buttons */}
          <div ref={ctaContainerRef} className="flex flex-col sm:flex-row items-start sm:items-center gap-6 pt-8">
            <Link
              href="#lead-magnet"
              className="bg-sky-600 hover:bg-[#b08b3e] text-[#0B1220] font-sans font-bold px-8 py-4 rounded-xl text-sm tracking-wide transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 duration-200 cursor-pointer flex items-center gap-2 group"
            >
              <span>Demander un audit gratuit</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              href="#missions"
              className="font-sans text-slate-600 hover:text-slate-900 font-bold py-3 text-sm tracking-wide transition-all cursor-pointer border-b border-slate-200 hover:border-slate-900 flex items-center gap-2"
            >
              <span>Voir nos missions</span>
              <Sparkles className="w-3.5 h-3.5 text-[#C9A24B]" />
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
