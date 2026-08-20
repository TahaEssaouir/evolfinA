"use client";

import React, { useEffect, useRef, useState, Fragment } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Building, Factory, Heart, Hotel, Monitor, Package, Plane, Truck } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

// ⬇️ Composant Magnet ⬇️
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
// ⬆️ Fin du composant Magnet ⬆️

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

function SparkleIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
    </svg>
  );
}

export default function Sectors() {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const bottomLabelRef = useRef<HTMLSpanElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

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
    ).fromTo(
      textRef.current,
      { y: 25, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
      "-=0.4"
    ).fromTo(
      bottomLabelRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.6, ease: "power2.out" },
      "-=0.2"
    ).fromTo(
      marqueeRef.current,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
      "-=0.4"
    ).fromTo(
      ctaRef.current,
      { y: 15, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
      "-=0.4"
    );

    if (marqueeRef.current) {
      const marqueeAnim = gsap.to(marqueeRef.current, {
        xPercent: -50,
        ease: "none",
        duration: 35,
        repeat: -1,
      });

      marqueeRef.current.addEventListener("mouseenter", () => marqueeAnim.pause());
      marqueeRef.current.addEventListener("mouseleave", () => marqueeAnim.play());

      return () => {
        marqueeAnim.kill();
      };
    }
  }, []);

  // ⬇️ Mise à jour de l'animation pour la couleur SKY ⬇️
  const handleCTAMouseEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const btn = e.currentTarget;
    const icon = btn.querySelector(".cta-icon");

    gsap.to(btn, {
      scale: 1.04,
      backgroundColor: "#0ea5e9", // Tailwind sky-500
      color: "#ffffff", // Texte blanc pour que ça reste lisible sur le bleu
      boxShadow: "0 12px 35px rgba(14,165,233,0.3)", // Ombre sky légèrement accentuée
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

  const handleCTAMouseLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const btn = e.currentTarget;
    const icon = btn.querySelector(".cta-icon");

    gsap.to(btn, {
      scale: 1,
      backgroundColor: "#E7EAED", // Gris clair original
      color: "#000000", // Retour au texte noir original
      boxShadow: "0 10px 30px rgba(15,23,42,0.08)", // Retour à l'ombre discrète
      duration: 0.3,
      ease: "power2.out",
    });

    if (icon) {
      gsap.to(icon, { rotation: 0, duration: 0.3, ease: "power2.out" });
    }
  };

  const renderSectorList = (keyPrefix: string) => (
    <>
      {sectorsData.map((sector) => {
        const Icon = iconMap[sector.icon];
        return (
          <Fragment key={`${keyPrefix}-${sector.id}`}>
            <div className="group flex cursor-pointer items-center gap-3 transition-colors duration-300 ml-8 sm:ml-12">
              <Icon className="h-[1.1rem] w-[1.1rem] text-black/40 transition-colors duration-300 group-hover:text-sky-400" />
              <span className="whitespace-nowrap font-sans text-[1.05rem] font-medium text-black/50 transition-colors duration-300 group-hover:text-sky-600 sm:text-[1.2rem]">
                {sector.label}
              </span>
            </div>
            <div className="ml-8 sm:ml-12 h-1.5 w-1.5 shrink-0 bg-black/20" />
          </Fragment>
        );
      })}
    </>
  );

  return (
    <section
      ref={sectionRef}
      className="relative w-full px-4 py-6 md:px-8 md:py-8 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl w-full px-4 py-6 md:px-10 md:py-8 lg:py-10">
        
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10 mb-16 lg:mb-20">
          <div className="lg:col-span-4">
            <div ref={labelRef} className="flex items-center gap-2.5 mt-2 lg:mt-3">
              <SparkleIcon className="h-[1.125rem] w-[1.125rem] text-sky-500 shrink-0" />
              <span className="font-medium text-sky-600 tracking-widest text-[0.9rem] uppercase">
                Entreprises que nous accompagnons
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <h2
              ref={textRef}
              className="font-sans text-[1.6rem] font-normal tracking-tight text-black leading-[1.2] sm:text-[2rem] lg:text-[2.4rem]"
            >
              Nous intervenons auprès de toute entreprise marocaine exposée aux devises dans son activité — import, export, tourisme ou financement international.
            </h2>
          </div>
        </div>

        <div className="flex flex-col items-center w-full relative">
          <span
            ref={bottomLabelRef}
            className="mb-6 font-sans text-[0.75rem] font-medium uppercase tracking-[0.2em] text-sky-600"
          >
            NOS CLIENTS
          </span>

          <div className="relative w-full overflow-hidden flex items-center h-16 pointer-events-auto">
            <div ref={marqueeRef} className="flex w-max flex-nowrap items-center">
              {renderSectorList("list1")}
              {renderSectorList("list2")}
            </div>
          </div>

          <div ref={ctaRef} className="mt-8 text-center">
            <Magnet padding={60} magnetStrength={3}>
              <a
                href="#lead-magnet"
                onMouseEnter={handleCTAMouseEnter}
                onMouseLeave={handleCTAMouseLeave}
                // Ajout de transition-colors si on voulait faire en CSS pur, 
                // mais puisque c'est géré par GSAP c'est bon.
                className="inline-flex items-center gap-2 rounded-full bg-[#E7EAED] px-6 py-3.5 text-[0.95rem] font-semibold tracking-[-0.01em] text-black shadow-[0_10px_30px_rgba(15,23,42,0.08)] cursor-pointer"
              >
                <span>Votre secteur n&apos;est pas listé ? Contactez-nous</span>
                <span className="cta-icon inline-block origin-bottom-right" aria-hidden="true">
                  👋
                </span>
              </a>
            </Magnet>
          </div>
          
        </div>
      </div>
    </section>
  );
}