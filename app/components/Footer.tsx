"use client";

import { useRef, useState, useEffect, FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Globe, Mail, ArrowUp, Check } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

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

function LinkedinIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function TwitterIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
      <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
    </svg>
  );
}

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);

  useGSAP(
    () => {
      gsap.fromTo(
        ".footer-fade",
        {
          opacity: 0,
          y: 20,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out",
          stagger: 0.08,
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 92%",
            once: true,
          },
        }
      );
    },
    { scope: footerRef }
  );

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Effet de survol GSAP pour le bouton de retour en haut (harmonie sky)
  const handleScrollTopMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = e.currentTarget;
    const icon = btn.querySelector(".arrow-icon");

    gsap.to(btn, {
      scale: 1.05,
      backgroundColor: "#38bdf8", // sky-400
      boxShadow: "0 10px 25px rgba(56,189,248,0.3)",
      duration: 0.3,
      ease: "power2.out",
    });

    if (icon) {
      gsap.to(icon, { y: -3, duration: 0.2, yoyo: true, repeat: 1, ease: "power2.inOut" });
    }
  };

  const handleScrollTopMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = e.currentTarget;

    gsap.to(btn, {
      scale: 1,
      backgroundColor: "#000000",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      duration: 0.3,
      ease: "power2.out",
    });
  };

  return (
    <footer
      ref={footerRef}
      id="footer"
      className="relative bg-[#EAECEF] text-black font-sans border-t border-black/5 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6 pt-16 pb-12 relative z-10">
        
        {/* ── LIGNE SUPÉRIEURE : Logo/Copyright + Menu + Réseaux Sociaux ── */}
        <div className="footer-fade flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10 pb-12 border-b border-black/10">
          
          {/* Bloc 1 : Logo & Copyright */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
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
            <div className="hidden sm:block h-4 w-[1px] bg-black/20" />
            <span className="text-[12px] tracking-wider uppercase font-medium text-black/60">
              © 2026 Tous droits réservés
            </span>
          </div>

          {/* Bloc 2 : Menu / Navigation horizontale */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-500" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-black/50">
                Menu
              </span>
            </div>
            <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-black/80">
              <a href="#about" className="hover:text-sky-600 transition-colors">À propos</a>
              <a href="#section-why-us" className="hover:text-sky-600 transition-colors">Pourquoi Evolfin</a>
              <a href="#section-missions" className="hover:text-sky-600 transition-colors">Missions</a>
              <a href="#section-secteurs" className="hover:text-sky-600 transition-colors">Secteurs</a>
              <a href="#section-process" className="hover:text-sky-600 transition-colors">Méthode</a>
            </nav>
          </div>

          {/* Bloc 3 : Réseaux Sociaux */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-500" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-black/50">
                Social Network
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-10 h-10 rounded-full border border-black/10 bg-white hover:border-sky-300 hover:text-sky-600 transition-all text-black shadow-sm"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-10 h-10 rounded-full border border-black/10 bg-white hover:border-sky-300 hover:text-sky-600 transition-all text-black shadow-sm"
                aria-label="X (Twitter)"
              >
                <TwitterIcon className="w-4 h-4" />
              </a>
              <a
                href="mailto:contact@evolfin.com"
                className="flex items-center justify-center w-10 h-10 rounded-full border border-black/10 bg-white hover:border-sky-300 hover:text-sky-600 transition-all text-black shadow-sm"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="https://evolfin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-10 h-10 rounded-full border border-black/10 bg-white hover:border-sky-300 hover:text-sky-600 transition-all text-black shadow-sm"
                aria-label="Website"
              >
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* ── LIGNE INFÉRIEURE : Texte descriptif de la marque + Bouton Retour en haut ── */}
        <div className="footer-fade pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-xs text-black/50 max-w-2xl leading-relaxed text-center md:text-left font-light">
            Expertise de salle des marchés et indépendance : nous accompagnons les entreprises marocaines dans la sécurisation de leurs flux en devises et l'optimisation de leur résultat financier. Votre succès est notre priorité.
          </p>

          {/* Bouton retour en haut avec effet Magnet et GSAP */}
          <div>
            <Magnet padding={50} magnetStrength={3}>
              <button
                onClick={scrollToTop}
                onMouseEnter={handleScrollTopMouseEnter}
                onMouseLeave={handleScrollTopMouseLeave}
                className="bg-black text-white w-11 h-11 rounded-full flex items-center justify-center shadow-md cursor-pointer"
                aria-label="Retour en haut de page"
              >
                <ArrowUp className="arrow-icon w-4 h-4 inline-block" />
              </button>
            </Magnet>
          </div>
        </div>

      </div>
    </footer>
  );
}