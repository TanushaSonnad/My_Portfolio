import { motion } from "motion/react";

export default function About() {
  return (
    <section id="about" className="py-24 bg-[#0A0A0A] border-b border-[rgba(229,229,229,0.15)] relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="border-b border-[rgba(229,229,229,0.1)] pb-4 mb-16 flex justify-between items-baseline">
          <h2 className="font-display text-3xl font-light text-white tracking-tight flex items-center gap-3">
            <span className="text-[#FF4D00] font-mono text-xs uppercase tracking-widest font-bold">[01]</span>
            About Me
          </h2>
          <span className="font-mono text-xs uppercase tracking-widest text-[#FF4D00]">The Narrative</span>
        </div>

        {/* Simplified High-Impact Typography Layout */}
        <div className="max-w-3xl py-8">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <p className="font-sans text-base sm:text-lg md:text-xl text-stone-200 leading-relaxed font-normal">
              "Enthusiastic Computer Science student with strong interest in Web Development. Worked on full-stack and AI based projects with a passion for learning new technologies."
            </p>
            <div className="w-16 h-[2px] bg-[#FF4D00]" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
