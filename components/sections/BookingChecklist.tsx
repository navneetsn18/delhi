"use client"

import React, { useEffect, useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import Link from "next/link"
import { bookingChecklist } from "@/lib/itinerary"

export default function BookingChecklist() {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({})
  const [isLoaded, setIsLoaded] = useState(false)

  // Initialize checks from localStorage on mount, defaulting trains to true (booked)
  useEffect(() => {
    const saved = localStorage.getItem("delhi-trip-bookings")
    let checkedState: Record<string, boolean> = {
      "train-out": true,
      "train-back": true,
    }
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        checkedState = { ...checkedState, ...parsed }
      } catch (e) {
        console.error(e)
      }
    } else {
      localStorage.setItem("delhi-trip-bookings", JSON.stringify(checkedState))
    }
    setCheckedItems(checkedState)
    setIsLoaded(true)
  }, [])

  // Update localStorage when checked items change
  const toggleItem = (id: string) => {
    const nextState = { ...checkedItems, [id]: !checkedItems[id] }
    setCheckedItems(nextState)
    localStorage.setItem("delhi-trip-bookings", JSON.stringify(nextState))
  }

  // Stagger reveal container variants
  const containerVariants = {
    initial: {},
    inView: {
      transition: {
        staggerChildren: 0.12,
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
      id="checklist"
      className="py-28 px-6 md:px-12 max-w-4xl mx-auto border-b border-white/[0.06] relative z-10 select-none"
    >
      {/* Eyebrow & Header */}
      <div className="flex flex-col gap-3 mb-16">
        <span className="text-utility text-marigold font-semibold tracking-[0.3em] text-[10px]">
          PREPARATION
        </span>
        <h2 className="text-4xl md:text-5xl font-display font-medium text-ivory tracking-tight max-w-xl leading-none">
          Booking Checklist
        </h2>
        <p className="text-sm font-sans font-light text-mist leading-relaxed max-w-lg">
          Essential bookings to lock down. Toggle items once they are secured to keep track of our prep.
        </p>
      </div>

      {/* Checklist Grid */}
      <motion.div
        variants={containerVariants}
        initial="initial"
        whileInView="inView"
        viewport={{ once: true, amount: 0.15 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-5"
      >
        {bookingChecklist.map((item) => {
          const isChecked = isLoaded && !!checkedItems[item.id]

          return (
            <motion.div
              key={item.id}
              variants={cardVariants}
              onClick={() => toggleItem(item.id)}
              whileHover={{ y: -5 }}
              className={`p-6 border rounded-sm bg-white/[0.015] flex gap-4 items-start cursor-pointer select-none transition-all duration-300 ${
                isChecked
                  ? "border-marigold/30 shadow-[0_0_15px_rgba(232,180,76,0.06)]"
                  : "border-white/[0.08] hover:border-white/[0.18] hover:shadow-[0_0_20px_rgba(255,255,255,0.02)]"
              }`}
            >
              {/* Custom Springy Checkbox */}
              <div className="w-5 h-5 rounded-[4px] border border-white/20 flex-shrink-0 flex items-center justify-center relative mt-[3px] transition-colors duration-300 hover:border-marigold/50 bg-ink">
                <AnimatePresence>
                  {isChecked && (
                    <motion.svg
                      viewBox="0 0 20 20"
                      className="w-4 h-4 absolute inset-0 m-auto"
                      fill="none"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      transition={{ type: "spring", stiffness: 350, damping: 20 }}
                    >
                      <motion.path
                        d="M 4 10 L 8 14 L 16 5"
                        stroke="#e8b44c"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                      />
                    </motion.svg>
                  )}
                </AnimatePresence>
              </div>

              {/* Title & Info */}
              <div className="flex flex-col gap-1 w-full">
                <h3
                  className={`text-[15px] font-sans font-medium leading-snug transition-colors duration-300 ${
                    isChecked ? "text-marigold/90 line-through decoration-marigold/45" : "text-ivory"
                  }`}
                >
                  {item.title}
                </h3>
                <p
                  className={`text-xs font-sans font-light leading-relaxed transition-colors duration-300 ${
                    isChecked ? "text-mist/50" : "text-mist"
                  }`}
                >
                  {item.description}
                </p>

                {/* E-Ticket download buttons */}
                {item.id === "train-out" && (
                  <Link
                    href="/tickets/outbound"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 text-[10px] font-mono text-marigold hover:text-marigold/80 tracking-[0.12em] uppercase mt-3 w-max group/ticket hover:underline border border-marigold/20 px-2.5 py-1.5 bg-marigold/5 rounded-sm transition-all duration-200"
                  >
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                      <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM17 13l-5 5-5-5h3V9h4v4h3z" />
                    </svg>
                    Download E-Ticket
                  </Link>
                )}
                {item.id === "train-back" && (
                  <Link
                    href="/tickets/return"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 text-[10px] font-mono text-marigold hover:text-marigold/80 tracking-[0.12em] uppercase mt-3 w-max group/ticket hover:underline border border-marigold/20 px-2.5 py-1.5 bg-marigold/5 rounded-sm transition-all duration-200"
                  >
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                      <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM17 13l-5 5-5-5h3V9h4v4h3z" />
                    </svg>
                    Download E-Ticket
                  </Link>
                )}
              </div>
            </motion.div>
          )
        })}
      </motion.div>
    </section>
  )
}
