"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// Enregistrement du plugin pour les animations au scroll
gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    // Animation de l'en-tête et des cartes avec la classe "reveal-item"
    gsap.from(".reveal-item", {
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.2, // Délai entre chaque apparition
      ease: "power3.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 75%", // Déclenche l'animation quand le haut de la section atteint 75% de l'écran
      },
    });
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="py-24 px-6 bg-white border-t border-dark/[0.06]"
      id="about"
    >
      <div className="max-w-5xl mx-auto">

      </div>
    </section>
  );
}