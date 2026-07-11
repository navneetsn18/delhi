"use client"

import React from "react"
import { motion } from "motion/react"
import { heroMeta } from "@/lib/itinerary"

export default function Hero() {
  const words = ["Five", "days,", "one", "city,", "us."]

  // Stagger variants for the words
  const wordVariants = {
    initial: { y: 35, opacity: 0, filter: "blur(6px)" },
    animate: (i: number) => ({
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        duration: 0.85,
        delay: i * 0.08 + 0.35,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    }),
  }

  // Fade up variants for other metadata elements
  const fadeUpVariants = {
    initial: { y: 15, opacity: 0 },
    animate: (delay: number) => ({
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        delay,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    }),
  }

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex flex-col justify-between items-center py-12 px-6 text-center select-none overflow-hidden z-10"
    >
      {/* Top Spacer */}
      <div />

      {/* Hero Content */}
      <div className="flex flex-col items-center max-w-2xl gap-8 my-auto pt-16">
        {/* Animated SVG Route Map: DEL -> AGR -> DEL */}
        <div className="relative h-[65px] flex items-center justify-center">
          <svg viewBox="0 0 320 60" className="w-full max-w-[280px] h-auto overflow-visible">
            {/* Curved dashed route line */}
            <motion.path
              d="M 25 35 Q 160 -15 295 35"
              fill="none"
              stroke="url(#routeGradient)"
              strokeWidth="2"
              strokeDasharray="4 4"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            />
            {/* Defs for gradients */}
            <defs>
              <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#f3edde" />
                <stop offset="50%" stopColor="#e8b44c" />
                <stop offset="100%" stopColor="#f3edde" />
              </linearGradient>
            </defs>

            {/* Delhi Node 1 */}
            <motion.circle
              cx="25"
              cy="35"
              r="4.5"
              fill="#f3edde"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.1 }}
            />
            <text x="25" y="55" textAnchor="middle" fill="#8b90a6" className="text-[10px] font-mono tracking-[0.25em] font-medium">DEL</text>

            {/* Agra Node (Sunrise Centerpiece) */}
            <motion.circle
              cx="160"
              cy="23"
              r="5"
              fill="#e8b44c"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="shadow-[0_0_10px_#e8b44c]"
              transition={{ type: "spring", delay: 0.9 }}
            />
            <text x="160" y="43" textAnchor="middle" fill="#e8b44c" className="text-[10px] font-mono tracking-[0.25em] font-semibold">AGR</text>

            {/* Delhi Node 2 */}
            <motion.circle
              cx="295"
              cy="35"
              r="4.5"
              fill="#f3edde"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 1.7 }}
            />
            <text x="295" y="55" textAnchor="middle" fill="#8b90a6" className="text-[10px] font-mono tracking-[0.25em] font-medium">DEL</text>
          </svg>
        </div>

        {/* Title Headline */}
        <h1 className="text-5xl md:text-7xl font-display font-medium tracking-tight leading-[0.95] text-ivory">
          {words.map((word, index) => {
            const isUs = word.toLowerCase().includes("us.")
            return (
              <span key={index} className="inline-block overflow-hidden mr-[0.18em]">
                <motion.span
                  custom={index}
                  variants={wordVariants}
                  initial="initial"
                  animate="animate"
                  className={`inline-block ${
                    isUs ? "text-marigold font-display italic font-semibold" : ""
                  }`}
                >
                  {word}
                </motion.span>
              </span>
            )
          })}
        </h1>

        {/* Subline Description */}
        <motion.p
          custom={0.8}
          variants={fadeUpVariants}
          initial="initial"
          animate="animate"
          className="text-base md:text-lg font-sans font-light text-mist leading-relaxed max-w-lg mt-2 px-4"
        >
          {heroMeta.subline}
        </motion.p>
      </div>

      {/* Hero Footer Meta & Scroll Cue */}
      <div className="flex flex-col items-center w-full max-w-4xl gap-10 mt-auto pt-8">
        {/* Meta Grid */}
        <motion.div
          custom={1.1}
          variants={fadeUpVariants}
          initial="initial"
          animate="animate"
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-12 w-full border-t border-b border-white/[0.08] py-8 px-4"
        >
          <div className="flex flex-col items-center sm:items-start gap-1">
            <span className="text-[9px] text-mist font-mono tracking-[0.3em] uppercase">JOURNEY DATES</span>
            <span className="text-sm font-sans font-medium text-ivory">{heroMeta.dates}</span>
          </div>

          <div className="flex flex-col items-center sm:items-center gap-1 border-t border-b sm:border-t-0 sm:border-b-0 border-white/[0.08] py-4 sm:py-0">
            <span className="text-[9px] text-mist font-mono tracking-[0.3em] uppercase">HOSTEL BASE</span>
            <span className="text-sm font-sans font-medium text-ivory text-center">{heroMeta.base}</span>
          </div>

          <div className="flex flex-col items-center sm:items-end gap-1">
            <span className="text-[9px] text-mist font-mono tracking-[0.3em] uppercase">FORECAST</span>
            <span className="text-sm font-sans font-medium text-ivory">{heroMeta.weather}</span>
          </div>
        </motion.div>

        {/* Animated Scroll Cue */}
        <motion.div
          custom={1.4}
          variants={fadeUpVariants}
          initial="initial"
          animate="animate"
          className="flex flex-col items-center gap-2 cursor-pointer group select-none relative"
          onClick={() => {
            document.getElementById("day-1")?.scrollIntoView({ behavior: "smooth" })
          }}
        >
          {/* Text with linear shimmer styling */}
          <span className="text-[10px] text-mist font-mono tracking-[0.25em] uppercase transition-all duration-500 group-hover:text-marigold group-hover:tracking-[0.32em] select-none">
            SCROLL TO TRAVEL
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="w-1.5 h-6 rounded-full bg-white/10 flex justify-center p-[2px] mt-1 group-hover:bg-marigold/20 transition-colors duration-300"
          >
            <div className="w-1 h-1 bg-marigold rounded-full" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
