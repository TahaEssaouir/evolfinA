"use client";

import { useRef, useState, FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Globe, Mail, ArrowRight, ArrowUp, Check } from "lucide-react";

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
      {/* Modern X logo layout */}
      <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
      <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
    </svg>
  );
}

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);

  useGSAP(
    () => {
      // Soft fade-in animation for footer elements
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

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubscribed(true);
      setEmail("");
    }, 1000);
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer
      ref={footerRef}
      id="footer"
      className="relative bg-[#EAECEF] text-black font-sans border-t border-black/5 overflow-hidden"
    >
      {/* Light subtle glows for premium depth */}
      <div className="pointer-events-none absolute bottom-0 left-1/4 h-[300px] w-[300px] rounded-full bg-blue-500/5 blur-[80px]" />
      <div className="pointer-events-none absolute top-0 right-1/4 h-[300px] w-[300px] rounded-full bg-[#C5A880]/5 blur-[80px]" />

      <div className="max-w-7xl mx-auto px-6 pt-20 pb-12 relative z-10">
        
        {/* ── GRILLE PRINCIPALE ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-16">
          
          {/* Colonne 1 : Cabinet */}
          <div className="lg:col-span-2 space-y-4 footer-fade">
            <span className="block font-bold text-sm text-black">
              Cabinet :
            </span>
            <ul className="space-y-2.5 text-[13px] text-black/75">
              <li>
                <a href="#about" className="hover:text-black transition-colors duration-200">
                  À propos
                </a>
              </li>
              <li>
                <a href="#pourquoi-nous" className="hover:text-black transition-colors duration-200">
                  Pourquoi Evolfin
                </a>
              </li>
              <li>
                <a href="#lead-magnet" className="hover:text-black transition-colors duration-200">
                  Salle des Marchés
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-black transition-colors duration-200">
                  Grille Tarifaire
                </a>
              </li>
              <li>
                <a href="#methode" className="hover:text-black transition-colors duration-200">
                  Méthodologie
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-black transition-colors duration-200">
                  Notre Engagement
                </a>
              </li>
              <li>
                <a href="#lead-magnet" className="hover:text-black transition-colors duration-200">
                  Confidentialité & Sécurité
                </a>
              </li>
              <li>
                <a href="#lead-magnet" className="hover:text-black transition-colors duration-200">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Colonne 2 : Services */}
          <div className="lg:col-span-3 space-y-4 footer-fade">
            <span className="block font-bold text-sm text-black">
              Services :
            </span>
            <ul className="space-y-2.5 text-[13px] text-black/75">
              <li>
                <a href="#mission" className="hover:text-black transition-colors duration-200">
                  Diagnostic Risque de Change
                </a>
              </li>
              <li>
                <a href="#mission" className="hover:text-black transition-colors duration-200">
                  Stratégie de Couverture
                </a>
              </li>
              <li>
                <a href="#mission" className="hover:text-black transition-colors duration-200">
                  Optimisation des Cours
                </a>
              </li>
              <li>
                <a href="#mission" className="hover:text-black transition-colors duration-200">
                  Trade Finance & L/C
                </a>
              </li>
              <li>
                <a href="#mission" className="hover:text-black transition-colors duration-200">
                  Cautions & Garanties
                </a>
              </li>
              <li>
                <a href="#mission" className="hover:text-black transition-colors duration-200">
                  Conformité Office des Changes
                </a>
              </li>
              <li>
                <a href="#mission" className="hover:text-black transition-colors duration-200">
                  Formations Trésorerie
                </a>
              </li>
              <li>
                <a href="#mission" className="hover:text-black transition-colors duration-200">
                  Retainer Continu
                </a>
              </li>
            </ul>
          </div>

          {/* Colonne 3 : Secteurs */}
          <div className="lg:col-span-3 space-y-4 footer-fade">
            <span className="block font-bold text-sm text-black">
              Secteurs :
            </span>
            <ul className="space-y-2.5 text-[13px] text-black/75 select-none">
              <li className="hover:text-black transition-colors duration-200 cursor-default">
                Hôtellerie & Tourisme
              </li>
              <li className="hover:text-black transition-colors duration-200 cursor-default">
                Industrie & Importateurs
              </li>
              <li className="hover:text-black transition-colors duration-200 cursor-default">
                Tech & Éditeurs de logiciels
              </li>
              <li className="hover:text-black transition-colors duration-200 cursor-default">
                Santé & Dispositifs Médicaux
              </li>
              <li className="hover:text-black transition-colors duration-200 cursor-default">
                Transitaires & Logistique
              </li>
              <li className="hover:text-black transition-colors duration-200 cursor-default">
                BTP & Infrastructures
              </li>
              <li className="hover:text-black transition-colors duration-200 cursor-default">
                Agroalimentaire & Export
              </li>
              <li className="hover:text-black transition-colors duration-200 cursor-default">
                Retail & E-commerce
              </li>
              <li className="hover:text-black transition-colors duration-200 cursor-default">
                Énergies & Ressources
              </li>
            </ul>
          </div>

          {/* Colonne 4 : Newsletter / Formulaire de contact */}
          <div className="lg:col-span-4 space-y-6 footer-fade">
            <div className="space-y-4">
              <span className="block font-bold text-sm text-black leading-tight">
                S'abonner à nos analyses & actualités
              </span>
              
              {subscribed ? (
                <div className="flex items-center gap-2 text-emerald-600 text-sm font-semibold py-2">
                  <Check className="w-4 h-4" />
                  <span>Merci pour votre inscription !</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="relative flex items-center border-b border-black/20 focus-within:border-black transition-colors duration-200 py-1">
                  <input
                    type="email"
                    required
                    disabled={loading}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Votre email professionnel"
                    className="bg-transparent placeholder:text-black/40 pr-10 py-1.5 text-sm text-black w-full focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="absolute right-0 p-1.5 hover:translate-x-0.5 transition-transform duration-200 cursor-pointer text-black disabled:opacity-55"
                    aria-label="S'inscrire"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
              
              <p className="text-[11px] text-black/50 leading-relaxed">
                En vous inscrivant, vous acceptez notre Politique de Confidentialité. Nous respectons votre vie privée. Désabonnement en un clic.
              </p>
            </div>

            {/* Réseaux Sociaux */}
            <div className="space-y-3">
              <span className="block font-bold text-xs uppercase text-black/40 tracking-wider">
                Suivez-nous :
              </span>
              <div className="flex items-center gap-3">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-10 h-10 rounded-full border border-black/10 bg-white/20 hover:bg-white hover:border-black/30 transition-all text-black"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-10 h-10 rounded-full border border-black/10 bg-white/20 hover:bg-white hover:border-black/30 transition-all text-black"
                  aria-label="X (Twitter)"
                >
                  <TwitterIcon className="w-4 h-4" />
                </a>
                <a
                  href="mailto:contact@evolfin.com"
                  className="flex items-center justify-center w-10 h-10 rounded-full border border-black/10 bg-white/20 hover:bg-white hover:border-black/30 transition-all text-black"
                  aria-label="Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
                <a
                  href="https://evolfin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-10 h-10 rounded-full border border-black/10 bg-white/20 hover:bg-white hover:border-black/30 transition-all text-black"
                  aria-label="Website"
                >
                  <Globe className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* ── BARRE DE COPYRIGHT ET LOGO ── */}
        <div className="footer-fade border-t border-black/10 mt-16 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo gauche */}
          <div className="flex items-center gap-3">
            <Link href="#top" className="flex items-center">
              <Image
                src="/evolfin.png"
                alt="evolfin"
                width={110}
                height={24}
                className="h-6 w-auto object-contain"
                style={{ width: "auto" }}
                priority
              />
            </Link>
          </div>

          {/* Copyright centre */}
          <div className="text-[12px] text-black/55 font-medium text-center md:text-left">
            <span>© 2026 EVOLFIN. Tous droits réservés.</span>
            <span className="mx-2">•</span>
            <a href="#privacy" className="hover:underline hover:text-black transition-colors duration-200">
              Politique de Confidentialité
            </a>
          </div>

          {/* Bouton retour en haut à droite */}
          <div>
            <button
              onClick={scrollToTop}
              className="bg-black text-white hover:bg-gray-800 transition-all w-11 h-11 rounded-full flex items-center justify-center shadow-md hover:shadow-lg cursor-pointer"
              aria-label="Retour en haut de page"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
