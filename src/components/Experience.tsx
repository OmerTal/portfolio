"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const experiences = [
  {
    company: "Apono",
    role: "Backend Developer",
    period: "Sep 2024 - Present",
    location: "Tel Aviv, Israel",
    description:
      "Building backend systems for cloud access management and security solutions. Working with Kotlin, Go, and AWS services including IAM management.",
    technologies: ["Kotlin", "Go", "AWS", "IAM", "Terraform"],
    current: true,
  },
  {
    company: "J6 & Cyber Defense Directorate, IDF",
    role: "Senior Software Developer Team Lead",
    period: "Oct 2023 - Feb 2024",
    location: "Israel",
    description:
      "Engineered a real-time impact system from the ground up. Leveraged Kafka for data streaming and Redis for caching, continuously integrating customer feedback to refine the system.",
    technologies: ["Kafka", "Redis", "Real-time Systems", "Microservices"],
  },
  {
    company: "J6 & Cyber Defense Directorate, IDF",
    role: "Programming Course Officer",
    period: "May 2023 - Oct 2023",
    location: "Israel",
    description:
      "Designed and carried out a 26-week ZTH (Zero to Hero) programming course for IDF's computer academy. Led 13 instructors and guided 60 students.",
    technologies: ["Teaching", "Curriculum Design", "Leadership"],
  },
  {
    company: "J6 & Cyber Defense Directorate, IDF",
    role: "Software Architect",
    period: "Nov 2021 - May 2023",
    location: "Israel",
    description:
      "Led the technological direction of cloud computing services platform. Designed IDF's Cloud Portal and public-facing APIs for disaster recovery and auditing.",
    technologies: ["Cloud Architecture", "API Design", "DevOps"],
  },
  {
    company: "J6 & Cyber Defense Directorate, IDF",
    role: "Software Development Team Lead",
    period: "Jun 2020 - Nov 2021",
    location: "Israel",
    description:
      "Led a team of 7 (5 developers, 2 QA). Executed migration from monolithic to microservices architecture on cloud with zero downtime. Implemented Agile methodologies.",
    technologies: ["React", ".NET Core", "Node.js", "Kubernetes", "CI/CD"],
  },
  {
    company: "J6 & Cyber Defense Directorate, IDF",
    role: "Full Stack Engineer",
    period: "Aug 2019 - Jun 2020",
    location: "Israel",
    description:
      "Developed systems using .NET Framework and AngularJS, implementing React features and migrating monolithic projects to microservices architecture.",
    technologies: [".NET", "AngularJS", "React", "Microservices"],
  },
  {
    company: "J6 & Cyber Defense Directorate, IDF",
    role: "Programming Course Instructor",
    period: "Jun 2017 - Aug 2019",
    location: "Israel",
    description:
      "Professionally taught Java, Web development, OOP, Python, and databases. Developed applications to automate daily tasks.",
    technologies: ["Java", "Python", "Web Development", "Teaching"],
  },
];

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-24 md:py-32 bg-[var(--background-light)] relative">
      {/* Subtle texture */}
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
              Professional <span className="gradient-text">Journey</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] rounded-full" />
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-[var(--border)] transform md:-translate-x-1/2" />

            {experiences.map((exp, index) => (
              <motion.div
                key={`${exp.company}-${exp.role}`}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative mb-12 md:mb-16 ${
                  index % 2 === 0 ? "md:pr-[50%] md:text-right" : "md:pl-[50%] md:ml-auto"
                }`}
              >
                {/* Timeline Dot */}
                <div
                  className={`absolute top-0 w-4 h-4 rounded-full border-2 border-[var(--accent-primary)] bg-[var(--background)] transform -translate-x-1/2 ${
                    index % 2 === 0 ? "left-0 md:left-auto md:right-0 md:translate-x-1/2" : "left-0 md:left-0 md:-translate-x-1/2"
                  } md:left-1/2 md:right-auto md:-translate-x-1/2`}
                >
                  {exp.current && (
                    <div className="absolute inset-0 rounded-full bg-[var(--accent-primary)] animate-ping opacity-50" />
                  )}
                </div>

                {/* Card */}
                <div
                  className={`ml-8 md:ml-0 ${
                    index % 2 === 0 ? "md:mr-12" : "md:ml-12"
                  } p-6 bg-[var(--background-card)] rounded-xl border border-[var(--border)] card-hover`}
                >
                  <div className={`flex flex-col ${index % 2 === 0 ? "md:items-end" : "md:items-start"}`}>
                    {/* Period Badge */}
                    <span className="inline-block px-3 py-1 text-xs font-medium bg-[var(--accent-glow)] text-[var(--accent-primary)] rounded-full mb-3">
                      {exp.period}
                    </span>

                    {/* Company & Role */}
                    <h3 className="font-[family-name:var(--font-crimson)] text-xl font-semibold text-[var(--foreground)] mb-1">
                      {exp.role}
                    </h3>
                    <p className="text-[var(--accent-primary)] font-medium mb-3">
                      {exp.company}
                    </p>

                    {/* Description */}
                    <p className={`text-[var(--foreground-muted)] text-sm leading-relaxed mb-4 ${index % 2 === 0 ? "md:text-right" : ""}`}>
                      {exp.description}
                    </p>

                    {/* Technologies */}
                    <div className={`flex flex-wrap gap-2 ${index % 2 === 0 ? "md:justify-end" : ""}`}>
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 text-xs bg-[var(--background)] text-[var(--foreground-muted)] rounded border border-[var(--border)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}


