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
	{ label: "Missions", href: "#mission", hasCaret: true },
	{ label: "Notre Méthode", href: "#methode", hasCaret: true },
	{ label: "Services", href: "#services", hasCaret: true },
	{ label: "Pourquoi Nous", href: "#pourquoi-nous" },
	{ label: "Secteurs", href: "#secteurs", hasCaret: true },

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
	const [isVisible, setIsVisible] = useState(true);
	const [introComplete, setIntroComplete] = useState(false);

	const headerRef = useRef<HTMLElement>(null);
	const mobileMenuRef = useRef<HTMLDivElement>(null);

	// 1. GSAP animations on load
	useGSAP(() => {
		// Intro timeline
		const tl = gsap.timeline({
			defaults: { ease: "power3.out" },
			onComplete: () => setIntroComplete(true),
		});

		// Animate header container sliding down from top
		tl.fromTo(
			headerRef.current,
			{ y: -100, opacity: 0 },
			{ y: 0, opacity: 1, duration: 1 }
		);

		// Stagger animate the logo
		tl.from(
			".logo-anim",
			{ x: -20, opacity: 0, duration: 0.6 },
			"-=0.6"
		);

		// Stagger animate desktop nav links
		tl.from(
			".nav-item",
			{ y: -12, opacity: 0, duration: 0.5, stagger: 0.08 },
			"-=0.4"
		);

		// Animate mobile burger button
		tl.from(
			".burger-anim",
			{ x: 20, opacity: 0, duration: 0.5 },
			"-=0.4"
		);

		// 2. Scroll Indicator Progress Bar (at the bottom of the header)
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

	// 3. Scroll Behavior (Hide on Scroll Down, Show on Scroll Up) with GSAP
	useEffect(() => {
		if (!introComplete) return;

		const handleRouteChange = () => setMenuOpen(false);
		window.addEventListener("hashchange", handleRouteChange);

		let lastScrollY = window.scrollY;
		let ticking = false;

		const updateVisibility = () => {
			const currentScrollY = window.scrollY;
			const isNearTop = currentScrollY < 8;
			const isScrollingDown = currentScrollY > lastScrollY;

			if (isNearTop || !isScrollingDown) {
				setIsVisible(true);
				gsap.to(headerRef.current, {
					y: 0,
					duration: 0.4,
					ease: "power2.out",
					overwrite: "auto",
				});
			} else if (currentScrollY > 72) {
				setIsVisible(false);
				setMenuOpen(false);
				gsap.to(headerRef.current, {
					y: -85,
					duration: 0.4,
					ease: "power2.out",
					overwrite: "auto",
				});
			}

			lastScrollY = currentScrollY;
			ticking = false;
		};

		const onScroll = () => {
			if (ticking) {
				return;
			}

			ticking = true;
			window.requestAnimationFrame(updateVisibility);
		};

		window.addEventListener("scroll", onScroll, { passive: true });
		updateVisibility();

		return () => {
			window.removeEventListener("hashchange", handleRouteChange);
			window.removeEventListener("scroll", onScroll);
		};
	}, [introComplete]);

	// 4. Mobile Menu Drawer Animation with GSAP
	useEffect(() => {
		if (!mobileMenuRef.current) return;

		if (menuOpen) {
			// Show and animate open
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
			// Animate closed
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



	// 6. Navigation Link Slide Underline Hover Handlers
	const handleNavMouseEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
		const line = e.currentTarget.querySelector(".nav-line");
		if (!line) return;

		gsap.killTweensOf(line);
		gsap.fromTo(
			line,
			{ width: "0%", left: "0%" },
			{ width: "100%", duration: 0.35, ease: "power2.out" }
		);
	};

	const handleNavMouseLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
		const line = e.currentTarget.querySelector(".nav-line");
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

	return (
		<header
			ref={headerRef}
			className="fixed left-0 top-0 z-50 w-full border-b border-dark/5 bg-white/90 backdrop-blur-xl will-change-transform"
		>
			<div className="mx-auto flex h-20 w-full max-w-[1400px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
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
							className="nav-item relative inline-flex items-center gap-1 py-2 text-[0.98rem] font-medium text-dark/70 transition-colors hover:text-dark"
						>
							<span className="relative z-10">{item.label}</span>
							{item.hasCaret ? (
								<span aria-hidden="true" className="relative z-10 text-[0.8em] transition-transform duration-200">
									↓
								</span>
							) : null}
							<span className="nav-line absolute bottom-1 left-0 h-[2px] w-0 bg-gradient-to-r from-brand-start to-brand-end rounded-full" />
						</a>
					))}
				</nav>

				<div className="flex items-center gap-3 sm:gap-4">
					<a
						href="#about"
						className="hidden sm:inline-flex items-center justify-center h-10 px-5 rounded-full bg-sky-300 text-dark hover:brightness-95 transition-all duration-200 text-sm font-semibold tracking-[-0.01em] shadow-sm hover:shadow-md cursor-pointer"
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

			{/* Progress Scroll Indicator */}
			<div className="scroll-progress-bar absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-brand-start to-brand-end" />

			{/* Mobile menu (always mounted, animated with GSAP height & display) */}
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

					{/* Mobile CTA Button */}
					<div className="mobile-nav-item mt-4 px-4">
						<a
							href="#about"
							onClick={() => setMenuOpen(false)}
							className="flex h-11 items-center justify-center rounded-full bg-gradient-to-r from-brand-start to-brand-end text-dark font-semibold text-sm hover:brightness-95 transition-all shadow-sm cursor-pointer"
						>
							Demander un Audit
						</a>
					</div>
				</nav>
			</div>
		</header>
	);
}
