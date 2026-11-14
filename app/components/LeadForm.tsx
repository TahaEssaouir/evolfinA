"use client";

import { useRef, useState, useEffect, FormEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Mail, CheckCircle2, ShieldCheck } from "lucide-react";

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

export default function LeadForm() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  // Form states
  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    volumeRange: "",
    email: "",
    phone: "",
  });
 
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useGSAP(
    () => {
      // Emergence animation for the content
      gsap.fromTo(
        cardRef.current,
        {
          y: 40,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (
      !formData.fullName ||
      !formData.companyName ||
      !formData.volumeRange ||
      !formData.email ||
      !formData.phone
    ) {
      alert("Veuillez remplir tous les champs obligatoires.");
      return;
    }

    setIsSubmitting(true);
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      // Reset form
      setFormData({
        fullName: "",
        companyName: "",
        volumeRange: "",
        email: "",
        phone: "",
      });
    }, 1200);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  //  Mise à jour des animations GSAP pour le nouveau style 
  const handleCTAMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = e.currentTarget;
    const icon = btn.querySelector(".cta-icon");

    gsap.to(btn, {
      scale: 1.04,
      backgroundColor: "#0ea5e9", // bg-sky-500
      color: "#ffffff", // Texte blanc
      boxShadow: "0 12px 35px rgba(14,165,233,0.3)", // Ombre bleutée
      duration: 0.3,
      ease: "power2.out",
    });

    if (icon) {
      gsap.to(icon, { 
        rotation: 25, 
        duration: 0.15, 
        yoyo: true, 
        repeat: 3, 
        ease: "power1.inOut",
        transformOrigin: "bottom right"
      });
    }
  };

  const handleCTAMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = e.currentTarget;
    const icon = btn.querySelector(".cta-icon");

    gsap.to(btn, {
      scale: 1,
      backgroundColor: "#E7EAED", // Gris clair de base
      color: "#000000", // Texte noir de base
      boxShadow: "0 10px 30px rgba(15,23,42,0.08)", // Ombre discrète
      duration: 0.3,
      ease: "power2.out",
    });

    if (icon) {
      gsap.to(icon, { rotation: 0, duration: 0.3, ease: "power2.out" });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="lead-magnet"
      className="relative w-full px-4 py-16 sm:px-6 sm:py-24 lg:py-28 overflow-hidden bg-white"
    >
      {/* Soft decorative background elements matching Evolfin's style */}
      <div className="pointer-events-none absolute top-1/4 left-1/10 h-[400px] w-[400px] rounded-full bg-sky-400/5 blur-[100px]" />
      <div className="pointer-events-none absolute bottom-1/4 right-1/10 h-[400px] w-[400px] rounded-full bg-[#C5A880]/5 blur-[100px]" />

      <div className="mx-auto max-w-6xl">
        {/* Surtitre de section centré */}
        <h3 className="text-2xl sm:text-3xl font-bold text-black text-center mb-16 tracking-tight">
          Le bon partenaire au bon moment change tout.
        </h3>

        {/* Conteneur principal */}
        <div ref={cardRef} className="w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

            {/* Colonne Gauche — La Promesse d'Audit */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                {/* Badge supérieur */}
              {/*  <div className="flex items-center gap-2 mb-6">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0" />
                  <span className="font-mono text-[11px] font-bold tracking-widest text-gray-800 uppercase">
                    ACCÈS DIRECT SALLE DES MARCHÉS
                  </span>
                </div>*/}

                {/* Grand H2 */}
             {/*   <h2 className="font-serif text-3xl sm:text-4xl text-gray-900 tracking-wide font-normal mb-6 leading-tight">
                  Demandez votre Étude d'Exposition Confidentielle.
                </h2> */}

                {/* Paragraphe explicatif */}
                <p className="font-sans text-sm md:text-base leading-relaxed text-gray-500">
                  Recevez sous 48 heures une cartographie préliminaire de vos flux en devises (EUR/USD) ainsi qu'une proposition de collaboration chiffrée, strictement sur-mesure.
                </p>
              </div>

              {/* Bloc de réassurance en bas */}
              <div className="bg-[#F8F9FA] p-6 rounded-2xl border border-gray-100 mt-8 lg:mt-12">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-full bg-sky-100 flex items-center justify-center text-sky-600">
                    <Mail className="w-4 h-4" />
                  </div>
                  <span className="font-mono text-sm font-bold text-black select-all">
                    contact@evolfin.com
                  </span>
                </div>

                <ul className="space-y-2 text-xs md:text-sm text-gray-600 font-sans">
                  <li className="flex items-center gap-2">
                    <span className="text-sky-500 font-bold">✓</span>
                    <span>Réponse sous 24h à 48h</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-sky-500 font-bold">✓</span>
                    <span>Accord de confidentialité (NDA) inclus</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Colonne Droite — Le Formulaire de Qualification B2B */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="max-w-lg mx-auto w-full">
                {isSubmitted ? (
                  <div className="bg-[#F8F9FA] border border-sky-100 rounded-3xl p-8 text-center flex flex-col items-center justify-center py-16 transition-all">
                    <div className="w-16 h-16 rounded-full bg-sky-50 flex items-center justify-center text-sky-500 mb-6">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h4 className="font-sans text-xl font-bold text-gray-900 mb-2">
                      Demande transmise avec succès
                    </h4>
                    <p className="font-sans text-sm text-gray-500 max-w-sm mb-6">
                      Nos analystes étudient votre dossier. Vous recevrez un accord de confidentialité et votre diagnostic préliminaire sous 24h à 48h.
                    </p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="text-xs font-bold text-black border-b border-black hover:text-sky-500 hover:border-sky-500 transition-colors"
                    >
                      Soumettre une nouvelle demande
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Champ 1 */}
                    <div className="flex flex-col space-y-1.5">
                      <label htmlFor="fullName" className="text-xs font-semibold text-gray-700 font-sans">
                        Nom complet & Fonction (ex: Directeur Financier)
                      </label>
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        required
                        value={formData.fullName}
                        onChange={handleInputChange}
                        placeholder="Nom complet & Fonction"
                        className="bg-[#F8F9FA] border border-gray-200 focus:border-sky-400 focus:ring-1 focus:ring-sky-400 focus:bg-white focus:outline-none rounded-xl p-4 text-sm text-black transition-all"
                      />
                    </div>

                    {/* Champ 2 */}
                    <div className="flex flex-col space-y-1.5">
                      <label htmlFor="companyName" className="text-xs font-semibold text-gray-700 font-sans">
                        Nom de la Société
                      </label>
                      <input
                        type="text"
                        id="companyName"
                        name="companyName"
                        required
                        value={formData.companyName}
                        onChange={handleInputChange}
                        placeholder="Nom de la Société"
                        className="bg-[#F8F9FA] border border-gray-200 focus:border-sky-400 focus:ring-1 focus:ring-sky-400 focus:bg-white focus:outline-none rounded-xl p-4 text-sm text-black transition-all"
                      />
                    </div>

                    {/* Champ 3 */}
                    <div className="flex flex-col space-y-1.5">
                      <label htmlFor="volumeRange" className="text-xs font-semibold text-gray-700 font-sans">
                        Volume annuel estimé en devises :
                      </label>
                      <div className="relative">
                        <select
                          id="volumeRange"
                          name="volumeRange"
                          required
                          value={formData.volumeRange}
                          onChange={handleInputChange}
                          className="w-full appearance-none bg-[#F8F9FA] border border-gray-200 focus:border-sky-400 focus:ring-1 focus:ring-sky-400 focus:bg-white focus:outline-none rounded-xl p-4 pr-10 text-sm text-black transition-all cursor-pointer"
                        >
                          <option value="" disabled>
                            Sélectionnez votre tranche d'exposition...
                          </option>
                          <option value="A">Inférieur à 30 Millions MAD</option>
                          <option value="B">Entre 30 et 50 Millions MAD</option>
                          <option value="C">Entre 50 et 100 Millions MAD</option>
                          <option value="D">Supérieur à 100 Millions MAD</option>
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                          <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                            <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                          </svg>
                        </div>
                      </div>
                    </div>

                    {/* Champ 4 */}
                    <div className="flex flex-col space-y-1.5">
                      <label htmlFor="email" className="text-xs font-semibold text-gray-700 font-sans">
                        Email professionnel (@entreprise.com)
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Email professionnel"
                        className="bg-[#F8F9FA] border border-gray-200 focus:border-sky-400 focus:ring-1 focus:ring-sky-400 focus:bg-white focus:outline-none rounded-xl p-4 text-sm text-black transition-all"
                      />
                    </div>

                    {/* Champ 5 */}
                    <div className="flex flex-col space-y-1.5">
                      <label htmlFor="phone" className="text-xs font-semibold text-gray-700 font-sans">
                        Numéro de téléphone
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="Numéro de téléphone"
                        autoComplete="tel"
                        className="bg-[#F8F9FA] border border-gray-200 focus:border-sky-400 focus:ring-1 focus:ring-sky-400 focus:bg-white focus:outline-none rounded-xl p-4 text-sm text-black transition-all"
                      />
                    </div>

                    {/* Bouton de validation unifié avec le Hero */}
                    <div className="mt-4 flex justify-center">
                      <Magnet padding={60} magnetStrength={3}>
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          onMouseEnter={handleCTAMouseEnter}
                          onMouseLeave={handleCTAMouseLeave}
                          className="bg-[#E7EAED] text-black font-semibold py-4 px-8 rounded-full text-sm tracking-[-0.01em] shadow-[0_10px_30px_rgba(15,23,42,0.08)] cursor-pointer flex items-center justify-center gap-2 group disabled:opacity-75 disabled:cursor-not-allowed"
                        >
                          <span>
                            {isSubmitting
                              ? "Transmission sécurisée..."
                              : "Envoyer ma demande"}
                          </span>
                        
                        </button>
                      </Magnet>
                    </div>

                    {/* Mention légale de sécurité */}
                    <p className="font-mono text-[10px] text-gray-400 text-center leading-normal mt-4 flex items-center justify-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-gray-400 shrink-0 inline-block mr-1" />
                      <span>
                        Données strictement confidentielles. Établi exclusivement à l'attention de la direction financière. Aucune transmission à des tiers.
                      </span>
                    </p>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}