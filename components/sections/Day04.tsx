import React from "react"
import SectionHeader from "@/components/ui/SectionHeader"
import DayTimeline from "@/components/ui/DayTimeline"
import { itineraryData } from "@/lib/itinerary"

export default function Day04() {
  const day = itineraryData[3] // Day 04 data
  return (
    <section
      id="day-4"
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

      {/* Pressure-Valve Option Card */}
      {day.pressureValve && (
        <div className="mt-16 p-6 border border-white/[0.07] rounded-sm bg-white/[0.01] max-w-2xl relative overflow-hidden group select-none">
          <div className="absolute top-0 left-0 w-[2px] h-full bg-marigold/30" />
          <span className="text-[9px] text-marigold font-mono tracking-[0.25em] uppercase block mb-2 font-medium">
            SAFETY VALVE / ANCHOR OPTIONS
          </span>
          <p className="text-xs md:text-sm font-sans font-light text-mist italic leading-relaxed">
            &ldquo;{day.pressureValve}&rdquo;
          </p>
        </div>
      )}
    </section>
  )
}
