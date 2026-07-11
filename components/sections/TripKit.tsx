"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { tripKit } from "@/lib/itinerary"

type TabType = "carry" | "dosAndDonts" | "reminders" | "prices"

export default function TripKit() {
  const [activeTab, setActiveTab] = useState<TabType>("carry")

  const tabs = [
    { id: "carry" as const, label: "THINGS TO CARRY" },
    { id: "dosAndDonts" as const, label: "DOS & DON'TS" },
    { id: "reminders" as const, label: "REMINDERS" },
    { id: "prices" as const, label: "ESTIMATED PRICES" }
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
          Packing guides, local advice, key alerts, and estimated costs to keep our journey frictionless.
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
      <div className="min-h-[350px]">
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
                  const isBookNow = item.startsWith("Book NOW")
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

            {activeTab === "prices" && (
              <div className="font-mono text-xs border border-white/[0.08] rounded-sm p-6 bg-white/[0.005] max-w-xl mx-auto shadow-inner">
                {/* Receipt Header */}
                <div className="text-center border-b border-dashed border-white/20 pb-4 mb-6">
                  <h3 className="text-sm font-semibold tracking-wider text-ivory">DELHI · AGRA EXPENSES</h3>
                  <p className="text-[9px] text-mist/60 mt-1">JULY 2026 · ESTIMATED RATES</p>
                </div>

                {/* Receipt Table Items */}
                <motion.div
                  variants={containerVariants}
                  initial="initial"
                  animate="animate"
                  className="flex flex-col gap-3"
                >
                  {tripKit.prices.map((item, idx) => (
                    <motion.div
                      key={idx}
                      variants={itemVariants}
                      className="flex justify-between items-end gap-4"
                    >
                      <span className="text-mist/80 truncate">{item.item}</span>
                      <div className="flex-grow border-b border-dotted border-white/10 mx-2 h-0 mb-1" />
                      <span className="text-marigold font-medium flex-shrink-0">{item.price}</span>
                    </motion.div>
                  ))}
                </motion.div>

                {/* Receipt Footer */}
                <div className="border-t border-dashed border-white/20 pt-4 mt-6 text-center">
                  <p className="text-[8px] text-mist/50 tracking-widest uppercase">PLEASE VERIFY ALL RATES PRIOR TO DEPARTURE</p>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
