"use client";

import { motion } from "framer-motion";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 border-t border-[var(--border)]">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <p className="text-[var(--foreground-muted)] text-sm">
            © {currentYear} Omer Tal. Built with Next.js & Tailwind CSS.
          </p>
          
          <p className="text-[var(--foreground-muted)] text-sm">
            Crafted with{" "}
            <span className="text-[var(--accent-primary)]">☕</span> and{" "}
            <span className="text-[var(--accent-primary)]">🎵</span> in Tel Aviv
          </p>
        </motion.div>
      </div>
    </footer>
  );
}


