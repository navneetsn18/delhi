"use client"

import React from "react"
import { motion, useScroll, useSpring, useTransform, AnimatePresence } from "motion/react"
import { useActiveSection } from "@/lib/useSectionLabel"

const SECTION_IDS = [
  "hero",
  "day-1",
  "day-2",
  "day-2-timeline",
  "day-3",
  "day-4",
  "day-5",
  "checklist",
  "suggested",
  "tripkit",
  "footer"
]

export default function ProgressRail() {
  const { scrollYProgress } = useScroll()
  const activeSection = useActiveSection(SECTION_IDS)

  // Top progress bar (scaleX)
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  // Left vertical rail dot position
  const dotY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"])
  const smoothedDotY = useSpring(dotY, {
    stiffness: 90,
    damping: 28
  })

  // Map active section ID to display labels
  const getSectionLabel = (id: string) => {
    switch (id) {
      case "hero":
        return "START"
      case "day-1":
        return "DAY 01"
      case "day-2":
      case "day-2-timeline":
        return "DAY 02"
      case "day-3":
        return "DAY 03"
      case "day-4":
        return "DAY 04"
      case "day-5":
        return "DAY 05"
      case "checklist":
        return "READY"
      case "suggested":
        return "PLACES"
      case "tripkit":
        return "KIT"
      case "footer":
        return "DELHI"
      default:
        return "TRIP"
    }
  }

  const activeLabel = getSectionLabel(activeSection)

  return (
    <>
      {/* Top horizontal progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-marigold z-50 origin-left"
        style={{ scaleX }}
      />

      {/* Left side vertical navigation rail */}
      <div className="fixed left-8 top-1/4 bottom-1/4 w-[1px] bg-white/10 z-40 hidden md:block">
        {/* Day label displayed at the top of the rail */}
        <div className="absolute -top-14 left-1/2 -translate-x-1/2 flex flex-col items-center">
          <span className="text-[9px] text-mist tracking-[0.3em] font-mono mb-0.5">TRACK</span>
          <div className="h-6 flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.span
                key={activeLabel}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="text-[11px] text-marigold font-mono tracking-[0.3em] font-semibold whitespace-nowrap"
              >
                {activeLabel}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>

        {/* Traveling indicator dot */}
        <motion.div
          className="absolute w-2 h-2 bg-marigold rounded-full -left-[3.5px] shadow-[0_0_10px_#e8b44c]"
          style={{ top: smoothedDotY }}
        />

        {/* Start / End mini markers */}
        <div className="absolute top-0 w-1.5 h-1.5 bg-white/30 rounded-full left-1/2 -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 w-1.5 h-1.5 bg-white/30 rounded-full left-1/2 -translate-x-1/2 translate-y-1/2" />
      </div>
    </>
  )
}
