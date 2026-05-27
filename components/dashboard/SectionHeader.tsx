"use client";

import { motion } from "framer-motion";
import { Plus, SlidersHorizontal } from "lucide-react";
import { fadeUpVariants } from "@/utils/animations";

export function SectionHeader() {
  return (
    <motion.div
      variants={fadeUpVariants}
      initial="hidden"
      animate="visible"
      className="flex items-start justify-between mb-6"
    >
      <div>
        <p className="text-[11px] font-mono tracking-widest text-text-muted uppercase mb-1">
          Overview
        </p>
        <h2 className="font-display font-bold text-2xl lg:text-3xl text-text-primary tracking-tight">
          Dashboard
        </h2>
      </div>

      <div className="flex items-center gap-2">
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-bg-elevated border border-border-subtle text-text-secondary text-sm hover:text-text-primary hover:border-border-glow transition-colors duration-150"
          aria-label="Filter options"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Filter</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-accent-violet/15 border border-accent-violet/30 text-accent-violet text-sm font-medium hover:bg-accent-violet/20 transition-colors duration-150"
          aria-label="Add new course"
        >
          <Plus className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Add Course</span>
        </motion.button>
      </div>
    </motion.div>
  );
}
