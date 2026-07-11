"use client"

import React from "react"
import { motion } from "motion/react"

export default function Footer() {
  const phrase = "Delhi, but ours."
  const chars = phrase.split("")

  const containerVariants = {
    initial: {},
    inView: {
      transition: {
        staggerChildren: 0.04,
      },
    },
  }

  const charVariants = {
    initial: { y: "100%", opacity: 0 },
    inView: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
    },
  }

  return (
    <section
      id="footer"
      className="relative py-28 px-6 md:px-12 text-center overflow-hidden z-10 bg-gradient-to-t from-[#050714] to-transparent"
    >
      <div className="max-w-4xl mx-auto flex flex-col items-center gap-12">
        {/* Animated Phrase & Heart */}
        <motion.div
          variants={containerVariants}
          initial="initial"
          whileInView="inView"
          viewport={{ once: true, amount: 0.4 }}
          className="flex flex-wrap justify-center items-center h-16 md:h-24 overflow-visible font-display text-4xl md:text-7xl font-light tracking-tight italic select-none"
        >
          {chars.map((char, index) => {
            const isSpace = char === " "
            return (
              <span key={index} className="relative block h-full overflow-hidden">
                <motion.span
                  variants={charVariants}
                  className={`inline-block text-ivory ${isSpace ? "w-3 md:w-5" : ""}`}
                >
                  {char}
                </motion.span>
              </span>
            )
          })}

          {/* Pulsing Heart Symbol */}
          <motion.span
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{
              scale: [0, 1.4, 0.95, 1.05, 1],
              opacity: 1,
            }}
            viewport={{ once: true }}
            transition={{
              delay: 0.95,
              duration: 0.7,
              ease: "easeInOut",
            }}
            className="inline-block text-marigold ml-3 md:ml-5 text-3xl md:text-6xl drop-shadow-[0_0_8px_rgba(232,180,76,0.4)]"
          >
            ♥
          </motion.span>
        </motion.div>

        {/* Footer Meta Credits */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="flex flex-col items-center gap-2 border-t border-white/[0.08] w-full pt-8 select-none"
        >
          <span className="text-[10px] text-mist font-mono tracking-[0.25em] uppercase">
            19–23 JULY 2026
          </span>
          <span className="text-xs font-sans font-light text-mist/60">
            planned with love (and a spreadsheet brain)
          </span>
        </motion.div>
      </div>
    </section>
  )
}
