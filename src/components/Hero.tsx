"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { trackCTAClick } from "@/lib/analytics";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden texture-overlay">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--background)] via-[var(--background-light)] to-[var(--background)]" />
      
      {/* Warm Ambient Glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[var(--accent-primary)] opacity-5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[var(--accent-secondary)] opacity-5 rounded-full blur-3xl" />

      <div className="section-container relative z-10 py-20">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden warm-glow bg-[var(--background-card)]">
              {/* Fallback initials - shown behind image or when image fails */}
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[var(--accent-primary)]/20 to-[var(--accent-secondary)]/20 z-0">
                <span className="font-[family-name:var(--font-crimson)] text-6xl md:text-7xl font-bold text-[var(--accent-primary)]">
                  OT
                </span>
              </div>
              <Image
                src="/images/headshot.jpg"
                alt="Omer Tal"
                fill
                className="object-cover relative z-10"
                priority
              />
            </div>
            {/* Decorative ring */}
            <div className="absolute inset-0 rounded-full border border-[var(--accent-primary)] opacity-30 scale-110" />
          </motion.div>

          {/* Content */}
          <div className="text-center lg:text-left max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-[var(--accent-primary)] text-sm md:text-base tracking-widest uppercase mb-4"
            >
              Welcome to my studio
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="font-[family-name:var(--font-crimson)] text-4xl md:text-6xl lg:text-7xl font-semibold mb-6"
            >
              <span className="text-[var(--foreground)]">I&apos;m </span>
              <span className="gradient-text">Omer Tal</span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-xl md:text-2xl text-[var(--foreground-muted)] mb-8"
            >
              Software Engineer · Tel Aviv
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-[var(--foreground-muted)] text-base md:text-lg leading-relaxed mb-10"
            >
              Crafting efficient, purposeful solutions with 8+ years of experience. 
              When I&apos;m not coding, you&apos;ll find me painting, playing piano, or exploring the world.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <a
                href="#contact"
                onClick={() => trackCTAClick("Get in Touch")}
                className="px-8 py-3 bg-[var(--accent-primary)] text-[var(--background)] font-medium rounded-lg hover:bg-[var(--accent-secondary)] transition-colors text-center"
              >
                Get in Touch
              </a>
              <a
                href="#projects"
                onClick={() => trackCTAClick("View My Work")}
                className="px-8 py-3 border border-[var(--border)] text-[var(--foreground)] rounded-lg hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors text-center"
              >
                View My Work
              </a>
            </motion.div>
          </div>
        </div>

      </div>

      {/* Scroll Indicator - positioned relative to section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:block z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-[var(--foreground-muted)]"
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}

