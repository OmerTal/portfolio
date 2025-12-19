"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const highlights = [
  { number: "8+", label: "Years of Experience" },
  { number: "3", label: "Languages Spoken" },
  { number: "16", label: "Years Playing Piano" },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 md:py-32 relative">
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
              About <span className="gradient-text">Me</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] rounded-full" />
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Text Content */}
            <div className="space-y-6">
              <p className="text-lg text-[var(--foreground-muted)] leading-relaxed">
                My journey in tech began over 8 years ago in the IDF, where I went through the 
                prestigious Mamram programming course and rose through the ranks—from instructor to 
                full-stack developer, team lead, and eventually software architect.
              </p>

              <p className="text-lg text-[var(--foreground-muted)] leading-relaxed">
                Today, I work as a Backend Engineer at{" "}
                <a
                  href="https://apono.io"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--accent-primary)] hover:text-[var(--accent-secondary)] transition-colors"
                >
                  Apono
                </a>
                , where I continue to build scalable, efficient systems that solve real problems.
              </p>

              <p className="text-lg text-[var(--foreground-muted)] leading-relaxed">
                What sets me apart is my approach: I don&apos;t chase perfection or the &quot;best&quot; 
                solution—I seek the <em className="text-[var(--foreground)]">right</em> one. 
                Technology is a tool, and the big picture matters more than the stack. This 
                pragmatic mindset, combined with genuine critical thinking, helps me deliver 
                solutions that actually move the needle.
              </p>

              <blockquote className="border-l-2 border-[var(--accent-primary)] pl-6 py-2 italic text-[var(--foreground)]">
                &quot;Tech tools and software stacks are only tools—a means to accomplish business goals. 
                I work on what&apos;s appropriate, not what&apos;s trendy.&quot;
              </blockquote>
            </div>

            {/* Highlights & Languages */}
            <div className="space-y-10">
              {/* Number Highlights */}
              <div className="grid grid-cols-3 gap-6">
                {highlights.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                    className="text-center p-4 bg-[var(--background-card)] rounded-xl border border-[var(--border)]"
                  >
                    <div className="font-[family-name:var(--font-crimson)] text-3xl md:text-4xl font-bold text-[var(--accent-primary)] mb-2">
                      {item.number}
                    </div>
                    <div className="text-sm text-[var(--foreground-muted)]">
                      {item.label}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Languages */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="p-6 bg-[var(--background-card)] rounded-xl border border-[var(--border)]"
              >
                <h3 className="font-[family-name:var(--font-crimson)] text-xl font-semibold mb-4">
                  Languages I Speak
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-[var(--foreground)]">🇮🇱 Hebrew</span>
                    <span className="text-[var(--foreground-muted)] text-sm">Native</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[var(--foreground)]">🇬🇧 English</span>
                    <span className="text-[var(--foreground-muted)] text-sm">Bilingual / Native</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[var(--foreground)]">🇯🇵 Japanese</span>
                    <span className="text-[var(--foreground-muted)] text-sm">Pre-Intermediate (~N3)</span>
                  </div>
                </div>
                <p className="text-sm text-[var(--foreground-muted)] mt-4">
                  Currently in my 3rd year of Japanese studies
                </p>
              </motion.div>

              {/* Education */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="p-6 bg-[var(--background-card)] rounded-xl border border-[var(--border)]"
              >
                <h3 className="font-[family-name:var(--font-crimson)] text-xl font-semibold mb-4">
                  Education
                </h3>
                <div className="space-y-4">
                  <div>
                    <div className="text-[var(--foreground)]">Mamram Programming Course</div>
                    <div className="text-sm text-[var(--foreground-muted)]">Basmach, IDF · 2017</div>
                  </div>
                  <div>
                    <div className="text-[var(--foreground)]">Practical Engineer Diploma</div>
                    <div className="text-sm text-[var(--foreground-muted)]">Computer Science · ORT Hermlin · 2017</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}


