"use client"

import React, { useRef } from "react"
import { motion, useScroll, useTransform, useSpring } from "motion/react"

interface SectionHeaderProps {
  dayNumber: string
  dateLabel: string
  title: string
}

export default function SectionHeader({ dayNumber, dateLabel, title }: SectionHeaderProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  // Track scroll progress of the header section itself
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  // Create a smoothed parallax offset for the background big numeral
  const rawY = useTransform(scrollYProgress, [0, 1], [-80, 80])
  const parallaxY = useSpring(rawY, { stiffness: 80, damping: 25 })

  return (
    <div
      ref={containerRef}
      className="relative w-full mb-12 py-6 overflow-visible select-none"
    >
      {/* Parallax Background Numerial */}
      <motion.div
        style={{ y: parallaxY }}
        className="absolute right-0 top-0 text-[11rem] md:text-[16rem] font-display font-bold text-white/[0.025] leading-none pointer-events-none select-none -z-10 translate-y-[-20%]"
      >
        {dayNumber}
      </motion.div>

      <div className="flex flex-col gap-3 relative z-10">
        {/* Day Chip sliding from Left */}
        <div className="flex items-center gap-3">
          <motion.div
            initial={{ x: -30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="px-3 py-1 border border-marigold/30 text-marigold bg-marigold/5 font-mono text-[10px] tracking-[0.3em] uppercase rounded-sm"
          >
            DAY {dayNumber}
          </motion.div>
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.5 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="font-mono text-[10px] tracking-[0.25em] text-mist"
          >
            {dateLabel}
          </motion.span>
        </div>

        {/* Header Text Clip Wipe */}
        <motion.h2
          initial={{ clipPath: "inset(0% 100% 0% 0%)", opacity: 0 }}
          whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl md:text-5xl font-display font-medium text-ivory tracking-tight max-w-xl leading-[1.05]"
        >
          {title}
        </motion.h2>
      </div>
    </div>
  )
}
