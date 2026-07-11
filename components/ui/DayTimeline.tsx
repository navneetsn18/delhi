"use client"

import React from "react"
import Image from "next/image"
import { motion } from "motion/react"
import { Stop } from "@/lib/itinerary"
import Pill from "./Pill"
import TrainAnimation from "./TrainAnimation"
import AttractionGallery from "./AttractionGallery"

interface DayTimelineProps {
  stops: Stop[]
}

function DepartureTimestamp({ time }: { time: string }) {
  const characters = time.split("")
  return (
    <div className="flex items-center overflow-hidden h-[18px]">
      {characters.map((char, index) => {
        const isColon = char === ":"
        return (
          <span
            key={index}
            className={`relative block h-full overflow-hidden text-center text-marigold font-mono font-semibold text-xs tracking-wider ${
              isColon ? "w-[6px]" : "w-[9px]"
            }`}
          >
            <motion.span
              custom={index}
              variants={{
                initial: { y: "100%" },
                inView: (i: number) => ({
                  y: 0,
                  transition: {
                    duration: 0.65,
                    delay: i * 0.05 + 0.1,
                    ease: [0.22, 1, 0.36, 1] as const,
                  },
                }),
              }}
              className="absolute inset-0 block text-center"
            >
              {char}
            </motion.span>
          </span>
        )
      })}
    </div>
  )
}

export default function DayTimeline({ stops }: DayTimelineProps) {
  return (
    <div className="relative pl-8 md:pl-10 select-none">
      {/* Dashed vertical rail connecting stops, draws downward when timeline is scrolled in */}
      <motion.div
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] as const }}
        style={{ originY: 0 }}
        className="absolute left-[18px] top-6 bottom-6 w-[1px] border-l border-dashed border-white/20 pointer-events-none"
      />

      <div className="flex flex-col gap-10">
        {stops.map((stop, index) => {
          return (
            <motion.div
              key={index}
              initial="initial"
              whileInView="inView"
              viewport={{ once: true, amount: 0.2 }}
              className="relative flex flex-col md:flex-row md:items-start gap-3 md:gap-8 group"
            >
              {/* Outer timeline dot representing each stop */}
              <motion.div
                variants={{
                  initial: { scale: 0 },
                  inView: {
                    scale: 1,
                    transition: { type: "spring", stiffness: 220, damping: 25, delay: 0.15 },
                  },
                }}
                className="absolute left-[-23px] md:left-[-25px] top-[3px] w-[11px] h-[11px] rounded-full border border-marigold bg-ink z-20 group-hover:scale-125 transition-transform duration-350 shadow-[0_0_8px_rgba(232,180,76,0.3)]"
              />

              {/* Timestamp and Category Pill Block */}
              <div className="flex items-center gap-3 min-w-[130px] h-6 flex-shrink-0">
                <DepartureTimestamp time={stop.time} />
                {stop.category && <Pill category={stop.category} />}
              </div>

              {/* Stop Title and Description Detail */}
              <motion.div
                variants={{
                  initial: { opacity: 0, y: 15 },
                  inView: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const, delay: 0.05 },
                  },
                }}
                className="flex flex-col gap-1 md:pt-[2px] w-full"
              >
                <h3 className="text-[17px] font-sans font-medium text-ivory tracking-tight group-hover:text-marigold transition-colors duration-300">
                  {stop.title}
                </h3>
                <p className="text-sm font-sans font-light text-mist leading-relaxed max-w-xl">
                  {stop.description}
                </p>

                {/* Interactive Google Map Link */}
                {stop.mapLink && (
                  <a
                    href={stop.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[10px] font-mono text-marigold/70 hover:text-marigold tracking-[0.15em] uppercase mt-1.5 w-max group/map hover:underline"
                  >
                    <svg className="w-3 h-3 fill-current transition-transform duration-300 group-hover/map:scale-110" viewBox="0 0 24 24">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5s2.5 1.12 2.5 2.5s-1.12 2.5-2.5 2.5z" />
                    </svg>
                    View Map
                  </a>
                )}

                {/* Attraction Polaroid Gallery Carousel */}
                {stop.images && stop.images.length > 0 ? (
                  <AttractionGallery images={stop.images} title={stop.title} />
                ) : (
                  /* Scenic Place Image Card (Fallback) */
                  stop.image && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.15 }}
                      className="relative mt-4 w-full max-w-lg h-52 md:h-64 rounded-sm overflow-hidden border border-white/[0.08] group-hover:border-marigold/20 transition-all duration-500 shadow-[0_0_20px_rgba(0,0,0,0.3)]"
                    >
                      <Image
                        src={stop.image}
                        alt={stop.title}
                        fill
                        sizes="(min-width: 768px) 512px, 100vw"
                        className="object-cover transition-transform duration-750 group-hover:scale-[1.025]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0c0f21]/40 via-transparent to-transparent pointer-events-none" />
                    </motion.div>
                  )
                )}

                {/* Train Track Animation */}
                {stop.trainLabel && (
                  <TrainAnimation label={stop.trainLabel} />
                )}
              </motion.div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
