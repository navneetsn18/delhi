"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { tripKit } from "@/lib/itinerary"

type TabType = "carry" | "dosAndDonts" | "reminders"

export default function TripKit() {
  const [activeTab, setActiveTab] = useState<TabType>("carry")

  const tabs = [
    { id: "carry" as const, label: "THINGS TO CARRY" },
    { id: "dosAndDonts" as const, label: "DOS & DON'TS" },
    { id: "reminders" as const, label: "REMINDERS" }
  ]

  const containerVariants = {
    initial: {},
    animate: {
      transition: {
        staggerChildren: 0.05
      }
    }
  }

  const itemVariants = {
    initial: { opacity: 0, x: -10 },
    animate: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const }
    }
  }

  return (
    <section
      id="tripkit"
      className="py-28 px-6 md:px-12 max-w-4xl mx-auto border-b border-white/[0.06] relative z-10 select-none"
    >
      {/* Eyebrow & Header */}
      <div className="flex flex-col gap-3 mb-16">
        <span className="text-utility text-marigold font-semibold tracking-[0.3em] text-[10px]">
          LOGISTICS
        </span>
        <h2 className="text-4xl md:text-5xl font-display font-medium text-ivory tracking-tight max-w-xl leading-none">
          Trip Kit
        </h2>
        <p className="text-sm font-sans font-light text-mist leading-relaxed max-w-lg">
          Packing guides, local advice, and key alerts to keep our journey frictionless.
        </p>
      </div>

      {/* Tab Selectors */}
      <div className="flex flex-wrap gap-2 border-b border-white/[0.08] pb-4 mb-10 overflow-x-auto whitespace-nowrap scrollbar-none">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="relative px-4 py-2 text-[10px] font-mono tracking-[0.2em] transition-colors duration-300 focus:outline-none cursor-pointer"
            >
              <span className={isActive ? "text-marigold font-medium" : "text-mist hover:text-ivory"}>
                {tab.label}
              </span>
              {isActive && (
                <motion.div
                  layoutId="activeTabUnderline"
                  className="absolute bottom-[-17px] left-0 right-0 h-[2px] bg-marigold"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
            </button>
          )
        })}
      </div>

      {/* Content Area */}
      <div className="min-h-[250px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] as const }}
          >
            {activeTab === "carry" && (
              <motion.ul
                variants={containerVariants}
                initial="initial"
                animate="animate"
                className="flex flex-col gap-4 font-sans text-sm font-light text-mist"
              >
                {tripKit.carry.map((item, idx) => (
                  <motion.li key={idx} variants={itemVariants} className="flex items-start gap-3">
                    <span className="text-marigold text-xs mt-[3px] select-none">&#9670;</span>
                    <span>{item}</span>
                  </motion.li>
                ))}
              </motion.ul>
            )}

            {activeTab === "dosAndDonts" && (
              <motion.ul
                variants={containerVariants}
                initial="initial"
                animate="animate"
                className="flex flex-col gap-4 font-sans text-sm font-light text-mist"
              >
                {tripKit.dosAndDonts.map((item, idx) => {
                  const isDo = item.startsWith("DO ")
                  return (
                    <motion.li key={idx} variants={itemVariants} className="flex items-start gap-3">
                      <span className={`text-xs mt-[2px] font-semibold font-mono ${isDo ? "text-[#9fd0c9]" : "text-[#e2795c]"}`}>
                        {isDo ? "✓" : "✗"}
                      </span>
                      <span>{item}</span>
                    </motion.li>
                  )
                })}
              </motion.ul>
            )}

            {activeTab === "reminders" && (
              <motion.ul
                variants={containerVariants}
                initial="initial"
                animate="animate"
                className="flex flex-col gap-4 font-sans text-sm font-light text-mist"
              >
                {tripKit.reminders.map((item, idx) => {
                  const isBookNow = item.startsWith("Book NOW") || item.startsWith("Book Hosteller")
                  return (
                    <motion.li
                      key={idx}
                      variants={itemVariants}
                      className={`flex items-start gap-3 ${isBookNow ? "text-ivory font-normal" : ""}`}
                    >
                      <span className="text-marigold text-xs mt-[3px] select-none">&#9656;</span>
                      <span>{item}</span>
                    </motion.li>
                  )
                })}
              </motion.ul>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
