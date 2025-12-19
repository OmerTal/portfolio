"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const skillCategories = [
  {
    title: "Current Stack",
    description: "What I work with daily",
    skills: ["Kotlin", "Go", "AWS", "Terraform"],
    accent: true,
  },
  {
    title: "Frontend",
    description: "Building user experiences",
    skills: ["React", "Next.js", "TypeScript", "Angular", "Vue.js", "HTML/CSS", "Tailwind"],
  },
  {
    title: "Backend",
    description: "Server-side solutions",
    skills: ["Node.js", "NestJS", "Python", "FastAPI", "Java", "Spring Boot", "C#", ".NET Core"],
  },
  {
    title: "DevOps & Cloud",
    description: "Infrastructure & deployment",
    skills: ["Docker", "Kubernetes", "AWS", "Azure", "GCP", "Terraform", "Ansible", "CI/CD"],
  },
  {
    title: "Databases",
    description: "Data management",
    skills: ["PostgreSQL", "MongoDB", "Redis", "Oracle", "SQL"],
  },
  {
    title: "Tools & Others",
    description: "Supporting technologies",
    skills: ["Git", "Linux", "Kafka", "GraphQL", "REST APIs", "Microservices"],
  },
];

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-24 md:py-32 relative">
      <div className="section-container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          {/* Section Header */}
          <div className="mb-6">
            <h2 className="font-[family-name:var(--font-crimson)] text-3xl md:text-4xl lg:text-5xl font-semibold mb-4">
              Technical <span className="gradient-text">Skills</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] rounded-full" />
          </div>

          {/* Philosophy Note */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[var(--foreground-muted)] text-lg mb-12 max-w-2xl"
          >
            Programming languages are tools—I pick up new ones quickly and use whatever best 
            serves the goal. Here&apos;s what I&apos;ve worked with over the years:
          </motion.p>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
                className={`p-6 rounded-xl border card-hover ${
                  category.accent
                    ? "bg-gradient-to-br from-[var(--accent-primary)]/10 to-[var(--accent-secondary)]/5 border-[var(--accent-primary)]/30"
                    : "bg-[var(--background-card)] border-[var(--border)]"
                }`}
              >
                <h3 className="font-[family-name:var(--font-crimson)] text-xl font-semibold mb-1">
                  {category.title}
                </h3>
                <p className="text-sm text-[var(--foreground-muted)] mb-4">
                  {category.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                        category.accent
                          ? "bg-[var(--accent-primary)]/20 text-[var(--accent-primary)] hover:bg-[var(--accent-primary)]/30"
                          : "bg-[var(--background-light)] text-[var(--foreground-muted)] hover:text-[var(--foreground)] hover:bg-[var(--accent-glow)]"
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}


