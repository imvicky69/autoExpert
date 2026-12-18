"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout";
import { Button } from "@/components/ui";
import { AUTOMOTIVE_EASE } from "@/components/motion";
import { siteConfig } from "@/lib/site";
import { HeroBrandStrip } from "./hero-brand-strip";
import { HeroMapBackdrop } from "./hero-map-backdrop";

const HERO_LINKS = [
  { label: "Booking", href: "#whatsapp-booking" },
  { label: "Fleet", href: "#fleet" },
  { label: "Features", href: "#features" },
  { label: "Contact", href: "#contact" },
] as const;

/**
 * Minimal, automotive-inspired hero section for Varanasi with wordmark branding,
 * Framer Motion scroll parallax, and responsive layout.
 */
export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.4,
  });

  const carScrollX = useTransform(smoothProgress, [0, 1], [0, -48]);
  const carScrollScale = useTransform(smoothProgress, [0, 1], [1, 1.025]);
  const mapScrollY = useTransform(smoothProgress, [0, 1], [0, 28]);
  const copyScrollY = useTransform(smoothProgress, [0, 1], [0, -18]);

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    }
  };

  return (
    <section
      ref={heroRef}
      aria-label="Auto Expert Self Drive Varanasi Hero"
      className="relative overflow-x-clip bg-background"
    >
      {/* Minimal single-row navbar with official logo wordmark */}
      <header className="pt-5 pb-3 sm:pt-7 sm:pb-4">
        <Container className="flex items-center justify-between gap-4 sm:gap-6">
          <a
            href="#"
            aria-label={`${siteConfig.name} home`}
            className="inline-flex shrink-0 items-center rounded-button focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            <Image
              src="/logo.png"
              alt={siteConfig.name}
              width={2048}
              height={683}
              priority
              className="h-9 w-auto object-contain sm:h-11 dark:invert dark:hue-rotate-180"
            />
          </a>

          <nav
            aria-label="Primary sections"
            className="hidden items-center gap-8 md:flex"
          >
            {HERO_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-muted transition-colors duration-150 hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <Button
            variant="secondary"
            size="sm"
            onClick={() => scrollToSection("contact")}
          >
            Contact Us
          </Button>
        </Container>
      </header>

      {/* Main split hero */}
      <Container className="pt-5 pb-8 sm:pt-8 sm:pb-10 lg:pt-10 lg:pb-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-6">
          {/* Left column: Bold display headline, concise SEO copy, CTAs */}
          <motion.div
            style={prefersReducedMotion ? undefined : { y: copyScrollY }}
            className="relative z-10 lg:col-span-6"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: AUTOMOTIVE_EASE }}
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1 text-xs font-medium tracking-wide text-muted"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              <span>{siteConfig.region}</span>
            </motion.div>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.06, ease: AUTOMOTIVE_EASE }}
              className="font-heading text-4xl font-extrabold tracking-[-0.035em] text-foreground sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06] xl:text-[3.85rem]"
            >
              Premium Self-Drive Car Rentals in{" "}
              <span className="text-accent">Varanasi</span>
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.14, ease: AUTOMOTIVE_EASE }}
              className="mt-5 max-w-lg text-base leading-relaxed text-muted sm:text-[1.05rem]"
            >
              Drive Varanasi on your own schedule with clean, well-maintained
              self-drive cars—ready for Babatpur Airport pickups, city travel,
              and outstation trips.
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: AUTOMOTIVE_EASE }}
              className="mt-7 flex flex-wrap items-center gap-3.5"
            >
              <Button
                variant="primary"
                size="lg"
                onClick={() => scrollToSection("whatsapp-booking")}
                rightIcon={<ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
              >
                Book a Car
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => scrollToSection("fleet")}
              >
                Explore Fleet
              </Button>
            </motion.div>
          </motion.div>

          {/* Right column: Minimal Varanasi map backdrop + tightly framed SUV PNG */}
          <div className="relative flex items-center justify-center lg:col-span-6 lg:justify-end">
            <motion.div
              style={prefersReducedMotion ? undefined : { y: mapScrollY }}
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.1, ease: AUTOMOTIVE_EASE }}
              className="pointer-events-none absolute top-1/2 right-0 w-full max-w-[620px] -translate-y-1/2 opacity-90 lg:-right-4"
            >
              <HeroMapBackdrop className="h-auto w-full" />
            </motion.div>

            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : { x: carScrollX, scale: carScrollScale }
              }
              initial={prefersReducedMotion ? false : { opacity: 0, x: 48 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.16, ease: AUTOMOTIVE_EASE }}
              className="relative z-10 w-full max-w-[640px] lg:translate-x-4 xl:translate-x-8"
            >
              <Image
                src="/images/hero-indian-car.png"
                alt="Metallic silver Indian SUV for self-drive car rental in Varanasi"
                width={1416}
                height={596}
                priority
                className="h-auto w-full select-none object-contain"
              />
            </motion.div>
          </div>
        </div>

        {/* Bottom monochrome Indian automotive brand selector */}
        <div id="fleet" className="mt-8 sm:mt-10">
          <HeroBrandStrip />
        </div>
      </Container>
    </section>
  );
}
