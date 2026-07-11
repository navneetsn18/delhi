"use client"

import React, { useRef } from "react"
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react"
import TajSvg from "@/components/ui/TajSvg"
import SectionHeader from "@/components/ui/SectionHeader"
import DayTimeline from "@/components/ui/DayTimeline"
import { agraSunriseCaptions, itineraryData } from "@/lib/itinerary"

export default function AgraScene() {
  const containerRef = useRef<HTMLDivElement>(null)
  const shouldReduceMotion = useReducedMotion()
  const day = itineraryData[1] // Day 02 data

  // Scroll tracking across the 320vh space
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  })

  // 1. Sky Color Transition: pre-dawn -> rose twilight -> sandstone sunrise -> bright gold peak -> fade to midnight
  const skyBg = useTransform(
    scrollYProgress,
    [0, 0.25, 0.52, 0.75, 1],
    [
      "linear-gradient(to bottom, #03040c 0%, #070914 100%)", // pre-dawn
      "linear-gradient(to bottom, #0a0916 0%, #200f18 100%)", // twilight rose
      "linear-gradient(to bottom, #301421 0%, #e2795c 100%)", // sandstone rose (Day 2 start)
      "linear-gradient(to bottom, #4a1d27 0%, #e8b44c 100%)", // gold/peach peak
      "linear-gradient(to bottom, #0c0f21 0%, #0d1020 100%)", // transition back to dark theme
    ]
  )

  // 2. Sun Orb Rise
  const sunY = useTransform(scrollYProgress, [0.08, 0.58], ["100%", "36%"])
  const sunScale = useTransform(scrollYProgress, [0.08, 0.58], [0.3, 2.2])
  const sunOpacity = useTransform(scrollYProgress, [0.0, 0.08, 0.52, 0.72, 0.95], [0, 0, 0.95, 0.6, 0])

  // 3. Taj Mahal SVG path drawing progress
  const pathLength = useTransform(scrollYProgress, [0.05, 0.52], [0, 1])

  // 4. Caption opacities (bucketed crossfades)
  const opacity1 = useTransform(scrollYProgress, [0.0, 0.06, 0.16, 0.22], [0, 1, 1, 0])
  const opacity2 = useTransform(scrollYProgress, [0.20, 0.26, 0.36, 0.42], [0, 1, 1, 0])
  const opacity3 = useTransform(scrollYProgress, [0.40, 0.46, 0.56, 0.62], [0, 1, 1, 0])
  const opacity4 = useTransform(scrollYProgress, [0.60, 0.66, 0.76, 0.82], [0, 1, 1, 0])
  const opacity5 = useTransform(scrollYProgress, [0.80, 0.86, 0.94, 0.99], [0, 1, 1, 0])

  // Map opacities in array for cleaner loop
  const captionOpacities = [opacity1, opacity2, opacity3, opacity4, opacity5]

  // Render static view for prefers-reduced-motion
  if (shouldReduceMotion) {
    const staticCaption = agraSunriseCaptions[2] // Caption 3 (The Taj, before the world wakes)
    return (
      <>
        <section
          id="day-2"
          className="relative min-h-[80svh] flex flex-col justify-center items-center py-20 px-6 bg-gradient-to-b from-[#2d131f] to-[#e2795c] select-none text-center"
        >
          {/* Caption */}
          <div className="mb-12 max-w-xl">
            <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-marigold mb-2 block">
              DAY 02 · MON 20
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-medium text-ivory tracking-tight italic">
              &ldquo;{staticCaption.time}&rdquo;
            </h2>
            <p className="text-sm font-sans font-light text-ivory/80 mt-2 tracking-wide">
              {staticCaption.description}
            </p>
          </div>

          {/* Static Sun */}
          <div className="absolute w-56 h-56 rounded-full bg-radial from-[#e8b44c]/65 to-transparent blur-md -z-10 top-[40%] translate-y-[-50%]" />

          {/* Taj SVG (Fully drawn) */}
          <div className="w-full flex justify-center items-end mt-auto max-w-[420px]">
            <svg
              viewBox="0 0 400 300"
              className="w-full h-auto"
              fill="none"
              stroke="#f3edde"
              strokeWidth="1.75"
            >
              <path d="M 15 260 L 385 260 M 40 248 L 360 248 L 360 260 L 40 260 Z" />
              <path d="M 115 240 L 115 145 L 285 145 L 285 240 Z" />
              <path d="M 160 240 L 160 170 Q 200 138 240 170 L 240 240" />
              <path d="M 175 145 L 175 133 L 225 133 L 225 145" />
              <path d="M 175 133 C 160 115, 168 75, 200 75 C 232 75, 240 115, 225 133" />
              <path d="M 200 75 L 200 40 M 197 58 A 3 3 0 1 1 203 58 A 3 3 0 1 1 197 58" />
              <path d="M 45 240 L 48 70 L 53 70 L 56 240" />
              <path d="M 355 240 L 352 70 L 347 70 L 344 240" />
            </svg>
          </div>
        </section>

        {/* Day 2 Detailed Timeline */}
        <section
          id="day-2-timeline"
          className="py-24 px-6 md:px-12 max-w-4xl mx-auto border-b border-white/[0.06] relative z-10"
        >
          <SectionHeader
            dayNumber={day.dayNumber}
            dateLabel={day.dateLabel}
            title={day.title}
          />
          <p className="text-base md:text-lg font-sans font-light text-mist leading-relaxed mb-16 max-w-2xl">
            {day.intro}
          </p>
          <DayTimeline stops={day.stops} />
        </section>
      </>
    )
  }

  return (
    <>
      {/* Pinned Centerpiece Section */}
      <div ref={containerRef} id="day-2" className="relative h-[320vh] select-none">
        {/* Sticky Frame */}
        <motion.div
          className="sticky top-0 h-[100svh] overflow-hidden flex flex-col justify-between items-center py-16 px-6"
          style={{ background: skyBg }}
        >
          {/* Day Eyebrow */}
          <div className="relative z-30 text-center">
            <span className="text-[10px] text-white/40 font-mono tracking-[0.3em] uppercase">
              DAY 02 · MON 20 · CENTERPIECE
            </span>
          </div>

          {/* Rises Sun Orb behind the Taj Mahal */}
          <motion.div
            className="absolute left-1/2 -translate-x-1/2 w-64 h-64 md:w-80 md:h-80 rounded-full bg-gradient-to-b from-[#e8b44c] via-[#e2795c] to-transparent blur-[20px] md:blur-[30px] mix-blend-screen -z-10"
            style={{
              top: sunY,
              scale: sunScale,
              opacity: sunOpacity,
            }}
          />

          {/* Captions Crossfading Stack */}
          <div className="relative w-full max-w-xl h-24 flex items-center justify-center text-center px-4 mt-6 z-30">
            {agraSunriseCaptions.map((caption, i) => {
              return (
                <motion.div
                  key={caption.id}
                  className="absolute inset-x-0 mx-auto flex flex-col items-center gap-1.5"
                  style={{ opacity: captionOpacities[i] }}
                >
                  <span className="text-utility text-marigold font-semibold tracking-[0.25em] text-[10px]">
                    {caption.isItalic ? "" : "ITINERARY STOP"}
                  </span>
                  <h2
                    className={`text-2xl md:text-4xl font-display font-medium text-ivory tracking-tight leading-tight ${
                      caption.isItalic ? "italic text-marigold" : ""
                    }`}
                  >
                    {caption.isItalic ? `“${caption.time}”` : caption.time}
                  </h2>
                  <p className="text-xs md:text-sm font-sans font-light text-mist italic tracking-wide">
                    {caption.description}
                  </p>
                </motion.div>
              )
            })}
          </div>

          {/* Taj SVG (Bottom aligned, outline self-drawing) */}
          <div className="w-full flex justify-center items-end mt-auto z-20 h-[240px] md:h-[300px] pointer-events-none">
            <TajSvg pathLength={pathLength} />
          </div>
        </motion.div>
      </div>

      {/* Detailed Day 2 Timeline Section */}
      <section
        id="day-2-timeline"
        className="py-24 px-6 md:px-12 max-w-4xl mx-auto border-b border-white/[0.06] relative z-10"
      >
        <SectionHeader
          dayNumber={day.dayNumber}
          dateLabel={day.dateLabel}
          title={day.title}
        />
        <p className="text-base md:text-lg font-sans font-light text-mist leading-relaxed mb-16 max-w-2xl">
          {day.intro}
        </p>
        <DayTimeline stops={day.stops} />
      </section>
    </>
  )
}
