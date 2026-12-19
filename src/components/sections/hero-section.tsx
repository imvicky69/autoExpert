"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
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

/**
 * Minimal, automotive-inspired hero section for Varanasi with Framer Motion
 * scroll parallax and responsive layout.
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

  const scrollToFleet = () => {
    const target = document.getElementById("fleet");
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
      {/* Main split hero */}
      <Container className="pt-8 pb-8 sm:pt-12 sm:pb-10 lg:pt-14 lg:pb-12">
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
              Drive Varanasi on your own schedule with{" "}
              <span className="font-medium text-foreground">
                {siteConfig.name}
              </span>
              —clean, well-maintained cars from our 24×7 Pandeypur hub with
              minimal documentation and instant airport pickup.
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: AUTOMOTIVE_EASE }}
              className="mt-7 flex flex-wrap items-center gap-3.5"
            >
              <Link
                href="/contact"
                className="inline-flex h-12 items-center justify-center gap-2.5 rounded-button bg-accent px-6 text-base font-medium tracking-tight text-accent-foreground transition-colors duration-150 hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <span>Book a Car</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Button variant="outline" size="lg" onClick={scrollToFleet}>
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
        <div className="mt-8 sm:mt-10">
          <HeroBrandStrip />
        </div>
      </Container>
    </section>
  );
}
