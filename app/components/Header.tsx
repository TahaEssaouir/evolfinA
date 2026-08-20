"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const navigation = [
  { label: "Home", href: "#top" },
  { label: "Missions", href: "#section-missions", hasCaret: true },
  { label: "Pourquoi Nous", href: "#section-why-us" },
  { label: "Secteurs", href: "#section-secteurs" },
  { label: "Notre Méthode", href: "#section-process", hasCaret: true },
];

function MenuIcon({ open }: { open: boolean }) {
  return open ? (
    <span className="relative block h-4 w-4">
      <span className="absolute left-0 top-1/2 h-px w-4 -translate-y-1/2 rotate-45 rounded-full bg-current" />
      <span className="absolute left-0 top-1/2 h-px w-4 -translate-y-1/2 -rotate-45 rounded-full bg-current" />
    </span>
  ) : (
    <span className="flex h-4 w-4 flex-col items-center justify-center gap-[3px]">
      <span className="h-px w-4 rounded-full bg-current" />
      <span className="h-px w-3 rounded-full bg-current" />
      <span className="h-px w-4 rounded-full bg-current" />
    </span>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [introComplete, setIntroComplete] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  // 1. Animation d'introduction au chargement
  useGSAP(() => {
    const tl = gsap.timeline({
      defaults: { ease: "power3.out" },
      onComplete: () => setIntroComplete(true),
    });

    tl.fromTo(
      headerRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1 }
    );

    tl.from(
      ".logo-anim",
      { x: -20, opacity: 0, duration: 0.6 },
      "-=0.6"
    );

    tl.from(
      ".nav-item",
      { y: -12, opacity: 0, duration: 0.5, stagger: 0.08 },
      "-=0.4"
    );

    tl.from(
      ".burger-anim",
      { x: 20, opacity: 0, duration: 0.5 },
      "-=0.4"
    );

    gsap.to(".scroll-progress-bar", {
      width: "100%",
      ease: "none",
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.3,
      },
    });
  }, { scope: headerRef });

  // 2. Logique Sticky avec Shrink/Fade du logo au scroll
  useEffect(() => {
    if (!introComplete) return;

    const handleRouteChange = () => setMenuOpen(false);
    window.addEventListener("hashchange", handleRouteChange);

    const shrinkST = ScrollTrigger.create({
      start: "top -50",
      onEnter: () => {
        gsap.to(".header-inner", { height: "64px", duration: 0.4, ease: "power2.out" });
        gsap.to(".logo-anim", { 
          scale: 0.85, 
          opacity: 0.7, 
          transformOrigin: "left center", 
          duration: 0.4, 
          ease: "power2.out" 
        });
        gsap.to(headerRef.current, { backgroundColor: "rgba(255, 255, 255, 0.98)", duration: 0.4 });
      },
      onLeaveBack: () => {
        gsap.to(".header-inner", { height: "80px", duration: 0.4, ease: "power2.out" });
        gsap.to(".logo-anim", { 
          scale: 1, 
          opacity: 1, 
          transformOrigin: "left center", 
          duration: 0.4, 
          ease: "power2.out" 
        });
        gsap.to(headerRef.current, { backgroundColor: "rgba(255, 255, 255, 0.9)", duration: 0.4 });
      }
    });

    return () => {
      window.removeEventListener("hashchange", handleRouteChange);
      shrinkST.kill();
    };
  }, [introComplete]);

  // 3. Animation du menu mobile
  useEffect(() => {
    if (!mobileMenuRef.current) return;

    if (menuOpen) {
      gsap.killTweensOf([mobileMenuRef.current, ".mobile-nav-item"]);
      gsap.set(mobileMenuRef.current, { display: "block" });
      gsap.to(mobileMenuRef.current, {
        height: "auto",
        opacity: 1,
        duration: 0.45,
        ease: "power2.out",
      });

      gsap.fromTo(
        ".mobile-nav-item",
        { x: -20, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.35,
          stagger: 0.05,
          ease: "power2.out",
          delay: 0.05,
        }
      );
    } else {
      gsap.killTweensOf([mobileMenuRef.current, ".mobile-nav-item"]);
      gsap.to(mobileMenuRef.current, {
        height: 0,
        opacity: 0,
        duration: 0.35,
        ease: "power2.inOut",
        onComplete: () => {
          gsap.set(mobileMenuRef.current, { display: "none" });
        },
      });
    }
  }, [menuOpen]);

  // 4. Hover effect sur les liens de navigation
  const handleNavMouseEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const link = e.currentTarget;
    const line = link.querySelector(".nav-line");
    
    // NOUVEAU : Animation GSAP de l'ensemble du lien (léger rebond vers le haut)
    gsap.to(link, {
      y: -2,
      duration: 0.3,
      ease: "back.out(1.5)",
    });

    if (!line) return;
    gsap.killTweensOf(line);
    gsap.fromTo(
      line,
      { width: "0%", left: "0%" },
      { width: "100%", duration: 0.35, ease: "power2.out" }
    );
  };

  const handleNavMouseLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const link = e.currentTarget;
    const line = link.querySelector(".nav-line");

    // NOUVEAU : Retour à la position initiale
    gsap.to(link, {
      y: 0,
      duration: 0.3,
      ease: "power2.out",
    });

    if (!line) return;
    gsap.killTweensOf(line);
    gsap.to(line, {
      width: "0%",
      left: "100%",
      duration: 0.35,
      ease: "power2.out",
      onComplete: () => {
        gsap.set(line, { left: "0%" });
      },
    });
  };

  // 5. Hover effect GSAP pour le bouton CTA
  const handleCTAMouseEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
    gsap.to(e.currentTarget, {
      scale: 1.05,
      duration: 0.4,
      ease: "back.out(2)",
    });
  };

  const handleCTAMouseLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    gsap.to(e.currentTarget, {
      scale: 1,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  return (
    <header
      ref={headerRef}
      className="fixed left-0 top-0 z-50 w-full border-b border-dark/5 bg-white/90 backdrop-blur-xl will-change-transform"
    >
      <div className="header-inner mx-auto flex h-[80px] w-full max-w-[1400px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        <Link href="#top" className="logo-anim flex items-center gap-3 text-dark font-medium">
          <Image
            src="/evolfin.png"
            alt="evolfin"
            width={147}
            height={32}
            className="h-8 w-auto object-contain"
            style={{ width: "auto", filter: "invert(1) hue-rotate(180deg)" }}
            priority
          />
        </Link>

        <nav className="hidden items-center gap-4 lg:flex xl:gap-8">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onMouseEnter={handleNavMouseEnter}
              onMouseLeave={handleNavMouseLeave}
              // J'ai retiré 'transition-colors' et 'hover:text-dark' pour laisser le plein contrôle à l'animation
              className="nav-item relative inline-flex items-center gap-1 py-2 text-[0.98rem] font-medium text-dark/70 hover:text-black"
            >
              <span className="relative z-10">{item.label}</span>
              <span className="nav-line absolute bottom-1 left-0 h-[2px] w-0 bg-sky-300 rounded-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 sm:gap-4">
          <a
            href="#lead-magnet"
            onMouseEnter={handleCTAMouseEnter}
            onMouseLeave={handleCTAMouseLeave}
            className="hidden sm:inline-flex items-center justify-center h-10 px-5 rounded-full bg-sky-300 text-dark text-sm font-semibold tracking-[-0.01em] shadow-sm cursor-pointer"
          >
            Demander un Audit
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            className="burger-anim inline-flex h-11 w-11 items-center justify-center rounded-full border border-dark/20 bg-white text-dark transition hover:border-dark/40 hover:bg-slate-50 lg:hidden"
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>
      </div>

      <div className="scroll-progress-bar absolute bottom-0 left-0 h-[2px] w-0 bg-sky-300" />

      <div
        ref={mobileMenuRef}
        className="border-t border-dark/5 bg-white px-5 pb-5 lg:hidden sm:px-8 overflow-hidden"
        style={{ display: "none", height: 0, opacity: 0 }}
      >
        <nav className="mx-auto flex max-w-[1400px] flex-col gap-2 pt-4">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="mobile-nav-item flex items-center justify-between rounded-2xl px-4 py-3 text-base font-medium text-dark transition hover:bg-slate-50"
            >
              <span>{item.label}</span>
              {item.hasCaret ? <span aria-hidden="true">↓</span> : null}
            </a>
          ))}

          <div className="mobile-nav-item mt-4 px-4">
            <a
              href="#lead-magnet"
              onClick={() => setMenuOpen(false)}
              className="flex h-11 items-center justify-center rounded-full bg-sky-300 text-dark font-semibold text-sm hover:brightness-95 transition-all shadow-sm cursor-pointer"
            >
              Demander un Audit
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}