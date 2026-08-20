"use client";

import { Fragment, useRef, useState, useEffect } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const heroStats = [
  "AUDIT FX ET MARGE",
  "COUVERTURE SUR MESURE",
  "PROTECTION DES MARGES",
  "SUIVI DE L'EXPOSITION",
];

// Composant Magnet intégré pour le bouton
interface MagnetProps {
  children: React.ReactNode;
  padding?: number;
  disabled?: boolean;
  magnetStrength?: number;
  activeTransition?: string;
  inactiveTransition?: string;
  wrapperClassName?: string;
  innerClassName?: string;
}

function Magnet({
  children,
  padding = 100,
  disabled = false,
  magnetStrength = 2,
  activeTransition = "transform 0.3s ease-out",
  inactiveTransition = "transform 0.5s ease-in-out",
  wrapperClassName = "",
  innerClassName = "",
  ...props
}: MagnetProps) {
  const [isActive, setIsActive] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const magnetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (disabled) {
      setPosition({ x: 0, y: 0 });
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      if (!magnetRef.current) return;

      const { left, top, width, height } = magnetRef.current.getBoundingClientRect();
      const centerX = left + width / 2;
      const centerY = top + height / 2;

      const distX = Math.abs(centerX - e.clientX);
      const distY = Math.abs(centerY - e.clientY);

      if (distX < width / 2 + padding && distY < height / 2 + padding) {
        setIsActive(true);

        const offsetX = (e.clientX - centerX) / magnetStrength;
        const offsetY = (e.clientY - centerY) / magnetStrength;
        setPosition({ x: offsetX, y: offsetY });
      } else {
        setIsActive(false);
        setPosition({ x: 0, y: 0 });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [padding, disabled, magnetStrength]);

  const transitionStyle = isActive ? activeTransition : inactiveTransition;

  return (
    <div
      ref={magnetRef}
      className={wrapperClassName}
      style={{ position: "relative", display: "inline-block" }}
      {...props}
    >
      <div
        className={innerClassName}
        style={{
          transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
          transition: transitionStyle,
          willChange: "transform",
        }}
      >
        {children}
      </div>
    </div>
  );
}

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // Animation d'apparition en cascade du titre principal
      tl.fromTo(
        ".hero-title",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out" },
        0.1
      );

      // Animation du paragraphe explicatif
      tl.fromTo(
        ".hero-summary",
        { y: 25, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" },
        "-=0.5"
      );

      // Animation du bouton d'appel à l'action avec rebond
      tl.fromTo(
        ".hero-cta",
        { y: 20, scale: 0.95, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, duration: 0.8, ease: "back.out(1.5)" },
        "-=0.4"
      );

      // Animation de la section ticker / stats en bas
      tl.fromTo(
        ".hero-scroll",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: "power2.out" },
        "-=0.3"
      );

      tl.fromTo(
        ".hero-stat",
        { y: 15, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: "power2.out",
        },
        "-=0.2"
      );

      // Animation d'ambiance lumineuse en arrière-plan
      gsap.to(".hero-ambient", {
        opacity: 0.6,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    },
    { scope: containerRef }
  );

  // Effet de survol GSAP pour le bouton CTA (agrandissement + animation de l'icône)
  const handleCTAMouseEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const btn = e.currentTarget;
    const icon = btn.querySelector(".cta-icon");

    gsap.to(btn, {
      scale: 1.04,
      backgroundColor: "#e0e4e8",
      boxShadow: "0 12px 35px rgba(14,165,233,0.15)",
      duration: 0.3,
      ease: "power2.out",
    });

    if (icon) {
      gsap.to(icon, { x: 5, duration: 0.2, yoyo: true, repeat: 1, ease: "power2.inOut" });
    }
  };

  const handleCTAMouseLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const btn = e.currentTarget;

    gsap.to(btn, {
      scale: 1,
      backgroundColor: "#E7EAED",
      boxShadow: "0 10px 30px rgba(15,23,42,0.08)",
      duration: 0.3,
      ease: "power2.out",
    });
  };

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden bg-white px-6 pb-8 pt-24 text-black md:px-12 md:pt-28 lg:px-20 lg:pt-32"
    >
      <div className="hero-ambient pointer-events-none absolute -left-24 top-10 h-[28rem] w-[28rem] rounded-full bg-sky-400/[0.04] blur-3xl" />
      <div className="hero-ambient pointer-events-none absolute -right-24 top-32 h-[24rem] w-[24rem] rounded-full bg-sky-500/[0.03] blur-3xl" />

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-7rem)] w-full max-w-6xl flex-col justify-between">
        <div className="flex flex-1 items-center justify-center py-10 md:py-14">
          <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
            
            <h1 className="hero-title font-sans text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-black leading-[1.1]">
              Protéger vos <span className="text-sky-500 font-semibold">marges</span>, <br />
              maîtriser votre <span className="text-sky-500 font-semibold">exposition</span> <br />
              au risque de <span className="text-sky-500 font-semibold">change</span>.
            </h1>

            <p className="hero-summary mt-6 max-w-2xl text-pretty text-[0.98rem] leading-7 text-black/60 sm:text-[1.02rem] md:text-[1.08rem]">
              Issu de la salle des marchés, nous apportons une expertise opérationnelle directe à vos équipes financières : stratégie de couverture,
              optimisation du résultat de change, conformité réglementaire et accompagnement sur les opérations internationales.
            </p>

            <div className="hero-cta mt-9">
              <Magnet padding={60} magnetStrength={3}>
                <Link
                  href="#lead-magnet"
                  onMouseEnter={handleCTAMouseEnter}
                  onMouseLeave={handleCTAMouseLeave}
                  className="inline-flex items-center gap-2 rounded-full bg-[#E7EAED] px-6 py-3.5 text-[0.95rem] font-semibold tracking-[-0.01em] text-black shadow-[0_10px_30px_rgba(15,23,42,0.08)] cursor-pointer"
                >
                  <span>Demander un Audit</span>
                  <span className="cta-icon inline-block" aria-hidden="true">👋</span>
                </Link>
              </Magnet>
            </div>
          </div>
        </div>

        <div className="hero-scroll flex flex-col items-center gap-8 pb-2 pt-4 sm:gap-10">
          <div className="w-full overflow-hidden border-t border-black/10 pt-4 sm:pt-5">
            <div className="animate-ticker flex w-max items-center gap-10 text-[clamp(1.35rem,2.5vw,2.6rem)] font-medium leading-none tracking-[-0.06em] text-black sm:gap-14 lg:gap-16">
              {[0, 1].map((loopIndex) => (
                <div
                  key={loopIndex}
                  className="flex flex-none items-center gap-5 whitespace-nowrap sm:gap-8 lg:gap-10"
                  aria-hidden={loopIndex === 1}
                >
                  {heroStats.map((stat, index) => (
                    <Fragment key={`${loopIndex}-${stat}`}>
                      {index > 0 ? <span className="text-black/25">/</span> : null}
                      <span className="hero-stat flex-none uppercase">{stat}</span>
                    </Fragment>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}