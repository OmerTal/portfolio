"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { trackProjectClick } from "@/lib/analytics";

const projects = [
  {
    title: "react-hook-use-async",
    description:
      "A custom React hook for any asynchronous usages, including interacting with server side in the most efficient way.",
    technologies: ["React", "TypeScript", "Hooks"],
    github: "https://github.com/OmerTal/react-hook-use-async",
    image: null, // Placeholder
    featured: true,
  },
  {
    title: "ReactExpandedPanelWrapper",
    description:
      "A Panel expander wrapper for React with TypeScript support. Makes creating expandable/collapsible panels simple and elegant.",
    technologies: ["React", "TypeScript", "UI Components"],
    github: "https://github.com/OmerTal/ReactExpandedPanelWrapper",
    image: null,
  },
  {
    title: "BeatSteamGamesFocus",
    description:
      "Track how long to beat each game in your Steam library and achieve that goal. Perfect for tackling that backlog!",
    technologies: ["TypeScript", "Steam API", "Gaming"],
    github: "https://github.com/OmerTal/BeatSteamGamesFocus",
    image: null,
  },
  {
    title: "Coming Soon",
    description:
      "More projects from my IDF experience and personal work will be added here. Some are classified, but I can describe the technologies and challenges involved.",
    technologies: ["Various"],
    github: null,
    image: null,
    placeholder: true,
  },
];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-24 md:py-32 bg-[var(--background-light)] relative">
      <div className="absolute inset-0 texture-overlay opacity-50" />
      
      <div className="section-container relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          {/* Section Header */}
          <div className="mb-16">
            <h2 className="font-[family-name:var(--font-crimson)] text-3xl md:text-4xl lg:text-5xl font-semibold mb-4">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] rounded-full" />
            <p className="text-[var(--foreground-muted)] mt-6 max-w-2xl">
              A selection of open-source projects and personal work. Many of my professional 
              projects from IDF are classified, but these showcase my approach and skills.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className={`group relative overflow-hidden rounded-xl border card-hover ${
                  project.featured
                    ? "md:col-span-2 bg-gradient-to-br from-[var(--background-card)] to-[var(--background)]"
                    : "bg-[var(--background-card)]"
                } ${project.placeholder ? "border-dashed" : ""} border-[var(--border)]`}
              >
                {/* Image Placeholder */}
                <div
                  className={`relative overflow-hidden bg-[var(--background)] ${
                    project.featured ? "h-48 md:h-64" : "h-40"
                  }`}
                >
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[var(--accent-primary)]/5 to-[var(--accent-secondary)]/5">
                      {project.placeholder ? (
                        <div className="text-center">
                          <svg
                            className="w-12 h-12 mx-auto text-[var(--accent-tertiary)] mb-2"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={1.5}
                              d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                            />
                          </svg>
                          <span className="text-[var(--foreground-muted)] text-sm">
                            More coming soon
                          </span>
                        </div>
                      ) : (
                        <div className="text-center">
                          <svg
                            className="w-16 h-16 mx-auto text-[var(--accent-tertiary)]"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={1}
                              d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                            />
                          </svg>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-[family-name:var(--font-crimson)] text-xl md:text-2xl font-semibold mb-2 group-hover:text-[var(--accent-primary)] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-[var(--foreground-muted)] text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 text-xs bg-[var(--background)] text-[var(--foreground-muted)] rounded border border-[var(--border)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackProjectClick(project.title)}
                      className="inline-flex items-center gap-2 text-[var(--accent-primary)] hover:text-[var(--accent-secondary)] transition-colors text-sm"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path
                          fillRule="evenodd"
                          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                          clipRule="evenodd"
                        />
                      </svg>
                      View on GitHub
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}


