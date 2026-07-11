"use client"

import React from "react"
import { foodItems } from "@/lib/itinerary"

export default function FoodMarquee() {
  // Repeat the items list to ensure enough width for continuous scrolling
  const list1 = [...foodItems, ...foodItems, ...foodItems, ...foodItems]
  const list2 = [...foodItems, ...foodItems, ...foodItems, ...foodItems]

  return (
    <section
      id="food-marquee"
      className="py-24 overflow-hidden bg-white/[0.01] border-b border-white/[0.06] select-none marquee-container"
    >
      {/* Title Header */}
      <div className="max-w-4xl mx-auto px-6 md:px-12 mb-12 flex flex-col gap-2">
        <span className="text-utility text-marigold font-semibold tracking-[0.3em] text-[10px]">
          THE FEAST
        </span>
        <h2 className="text-3xl md:text-4xl font-display font-medium text-ivory tracking-tight leading-none">
          Chaat Crawls & Ramen Nights
        </h2>
      </div>

      {/* Marquee Tracks */}
      <div className="flex flex-col gap-5 md:gap-8 w-full">
        {/* Row 1: Scrolling Left */}
        <div className="relative flex overflow-x-hidden w-full py-2">
          {/* Faders */}
          <div className="absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-ink to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-ink to-transparent z-10 pointer-events-none" />

          <div className="flex whitespace-nowrap animate-marquee-left gap-8 md:gap-12 pr-8 md:pr-12">
            {list1.map((item, idx) => (
              <div key={idx} className="flex items-center gap-8 md:gap-12">
                <span className="text-2xl md:text-5xl font-display text-ivory/80 hover:text-marigold transition-colors duration-300 font-light italic">
                  {item}
                </span>
                <span className="text-marigold font-serif text-lg md:text-2xl select-none">
                  &#10059;
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: Scrolling Right */}
        <div className="relative flex overflow-x-hidden w-full py-2">
          {/* Faders */}
          <div className="absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-ink to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-ink to-transparent z-10 pointer-events-none" />

          <div className="flex whitespace-nowrap animate-marquee-right gap-8 md:gap-12 pr-8 md:pr-12">
            {list2.map((item, idx) => (
              <div key={idx} className="flex items-center gap-8 md:gap-12">
                <span className="text-2xl md:text-5xl font-display text-ivory/80 hover:text-marigold transition-colors duration-300 font-light">
                  {item}
                </span>
                <span className="text-marigold font-serif text-lg md:text-2xl select-none">
                  &#10059;
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
