"use client"

import React from "react"
import { motion } from "motion/react"
import { suggestedPlaces } from "@/lib/itinerary"

export default function SuggestedPlaces() {
  const containerVariants = {
    initial: {},
    inView: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  }

  const cardVariants = {
    initial: { opacity: 0, y: 30 },
    inView: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
    },
  }

  return (
    <section
      id="suggested"
      className="py-28 px-6 md:px-12 max-w-5xl mx-auto border-b border-white/[0.06] relative z-10 select-none"
    >
      {/* Eyebrow & Header */}
      <div className="flex flex-col gap-3 mb-16 max-w-4xl">
        <span className="text-utility text-marigold font-semibold tracking-[0.3em] text-[10px]">
          EXPLORE MORE
        </span>
        <h2 className="text-4xl md:text-5xl font-display font-medium text-ivory tracking-tight max-w-xl leading-none">
          Suggested Places
        </h2>
        <p className="text-sm font-sans font-light text-mist leading-relaxed max-w-lg">
          Additional spots we can easily swap into our schedule if we have extra energy or want a change of pace.
        </p>
      </div>

      {/* Grid of Places */}
      <motion.div
        variants={containerVariants}
        initial="initial"
        whileInView="inView"
        viewport={{ once: true, amount: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {suggestedPlaces.map((place, index) => (
          <motion.div
            key={index}
            variants={cardVariants}
            whileHover={{
              y: -6,
              rotateX: 2,
              rotateY: -2,
              borderColor: "rgba(232, 180, 76, 0.25)",
              boxShadow: "0 10px 30px -15px rgba(232,180,76,0.1)",
              transition: { duration: 0.3, ease: "easeOut" }
            }}
            className="p-6 border border-white/[0.08] rounded-sm bg-white/[0.015] flex flex-col justify-between min-h-[180px] transition-all duration-300 relative group"
          >
            {/* Corner Decorative Accent */}
            <div className="absolute top-0 right-0 w-0.5 h-0 bg-marigold group-hover:h-3 transition-all duration-300" />
            <div className="absolute top-0 right-0 w-0 h-0.5 bg-marigold group-hover:w-3 transition-all duration-300" />

            <div className="flex flex-col gap-2">
              <h3 className="text-lg font-sans font-medium text-ivory group-hover:text-marigold transition-colors duration-300">
                {place.name}
              </h3>
              <p className="text-xs md:text-sm font-sans font-light text-mist leading-relaxed">
                {place.description}
              </p>
            </div>

            {/* Mono Where It Fits label */}
            <div className="border-t border-white/[0.06] pt-4 mt-6">
              <span className="text-[9px] text-marigold/80 font-mono tracking-[0.2em] uppercase block">
                FITS: {place.fits}
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
