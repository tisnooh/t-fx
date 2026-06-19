import React from "react";
import { motion } from "framer-motion";

/**
 * Reusable section header with fade-up reveal and consistent spacing.
 */
export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  testId,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}
      data-testid={testId}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11.5px] mono tracking-wider uppercase text-[#93C5FD] bg-[#0B1120] border border-[rgba(59,130,246,0.3)]">
          <span className="w-1 h-1 rounded-full bg-[#3B82F6]" />
          {eyebrow}
        </span>
      )}
      <h2 className="mt-5 text-3xl sm:text-4xl lg:text-[52px] leading-[1.05] tracking-tight font-semibold text-white">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-[15.5px] sm:text-[17px] leading-relaxed text-[#94A3B8]">
          {description}
        </p>
      )}
    </motion.div>
  );
}
