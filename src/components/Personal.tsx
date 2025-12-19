"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const hobbies = [
  {
    title: "Piano",
    description: "16 years of playing. Music is my meditation.",
    icon: "🎹",
    years: "16 years",
    hasPhoto: false,
  },
  {
    title: "Guitar",
    description: "Proud owner of a beautiful Telecaster.",
    icon: "🎸",
    years: null,
    hasPhoto: false,
  },
  {
    title: "Watercolor Painting",
    description: "Currently my main artistic focus. Love the unpredictability of the medium.",
    icon: "🎨",
    years: null,
    hasPhoto: false,
  },
  {
    title: "Crochet",
    description: "Creating cozy things with yarn. It's surprisingly relaxing.",
    icon: "🧶",
    years: null,
    hasPhoto: false,
  },
  {
    title: "Gaming",
    description: "832 games on Steam and counting. Always chasing that backlog.",
    icon: "🎮",
    years: null,
    hasPhoto: false,
  },
  {
    title: "Cocktails",
    description: "Mixing spirits and creating new concoctions. Both art and science.",
    icon: "🍸",
    years: null,
    hasPhoto: false,
  },
  {
    title: "Board Games",
    description: "Love the social aspect and strategic depth.",
    icon: "🎲",
    years: null,
    hasPhoto: false,
  },
  {
    title: "Traveling",
    description: "Exploring the world, one country at a time.",
    icon: "✈️",
    years: null,
    hasPhoto: false,
  },
];

const artisticInfluences = [
  "Monet",
  "Velázquez",
  "Delacroix",
];

export default function Personal() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="personal" className="py-24 md:py-32 relative">
      <div className="section-container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          {/* Section Header */}
          <div className="mb-16">
            <h2 className="font-[family-name:var(--font-crimson)] text-3xl md:text-4xl lg:text-5xl font-semibold mb-4">
              Beyond <span className="gradient-text">Code</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] rounded-full" />
            <p className="text-[var(--foreground-muted)] mt-6 max-w-2xl">
              My real passion behind professionalism is art—in all its glory. From classical 
              paintings to video games, from piano to cocktails, I believe creativity fuels 
              better engineering.
            </p>
          </div>

          {/* Artistic Influences */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-12 p-6 bg-[var(--background-card)] rounded-xl border border-[var(--border)]"
          >
            <h3 className="font-[family-name:var(--font-crimson)] text-xl font-semibold mb-4">
              Artistic Influences
            </h3>
            <p className="text-[var(--foreground-muted)] mb-4">
              I&apos;m deeply inspired by the masters—the interplay of light and color, 
              the emotion captured in brushstrokes.
            </p>
            <div className="flex flex-wrap gap-3">
              {artisticInfluences.map((artist) => (
                <span
                  key={artist}
                  className="px-4 py-2 bg-[var(--accent-glow)] text-[var(--accent-primary)] rounded-lg font-medium"
                >
                  {artist}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Hobbies Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {hobbies.map((hobby, index) => (
              <motion.div
                key={hobby.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + index * 0.05 }}
                className="group p-6 bg-[var(--background-card)] rounded-xl border border-[var(--border)] card-hover"
              >
                {/* Icon */}
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {hobby.icon}
                </div>

                {/* Title with Years */}
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-[family-name:var(--font-crimson)] text-lg font-semibold">
                    {hobby.title}
                  </h3>
                  {hobby.years && (
                    <span className="text-xs px-2 py-0.5 bg-[var(--accent-primary)]/20 text-[var(--accent-primary)] rounded-full">
                      {hobby.years}
                    </span>
                  )}
                </div>

                {/* Description */}
                <p className="text-[var(--foreground-muted)] text-sm leading-relaxed">
                  {hobby.description}
                </p>

                {/* Photo Placeholder */}
                {hobby.hasPhoto && (
                  <div className="mt-4 h-32 bg-[var(--background)] rounded-lg flex items-center justify-center border border-dashed border-[var(--border)]">
                    <span className="text-[var(--foreground-muted)] text-xs">
                      Photo coming soon
                    </span>
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Photo Gallery Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-16"
          >
            <h3 className="font-[family-name:var(--font-crimson)] text-2xl font-semibold mb-6">
              Gallery
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "My Paintings", icon: "🎨" },
                { label: "Travel Photos", icon: "📸" },
                { label: "Crochet Works", icon: "🧶" },
                { label: "Music Corner", icon: "🎵" },
              ].map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.7 + index * 0.1 }}
                  className="aspect-square bg-[var(--background-card)] rounded-xl border border-dashed border-[var(--border)] flex flex-col items-center justify-center gap-3 hover:border-[var(--accent-primary)]/50 transition-colors cursor-pointer"
                >
                  <span className="text-3xl">{item.icon}</span>
                  <span className="text-[var(--foreground-muted)] text-sm text-center px-2">
                    {item.label}
                  </span>
                  <span className="text-xs text-[var(--accent-tertiary)]">Coming soon</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}


