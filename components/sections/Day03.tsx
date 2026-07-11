import React from "react"
import SectionHeader from "@/components/ui/SectionHeader"
import DayTimeline from "@/components/ui/DayTimeline"
import { itineraryData } from "@/lib/itinerary"

export default function Day03() {
  const day = itineraryData[2] // Day 03 data
  return (
    <section
      id="day-3-timeline"
      className="py-24 px-6 md:px-12 max-w-4xl mx-auto border-b border-white/[0.06] relative z-10"
    >
      <SectionHeader
        dayNumber={day.dayNumber}
        dateLabel={day.dateLabel}
        title="The Journey Beyond Sunrise"
      />
      <p className="text-base md:text-lg font-sans font-light text-mist leading-relaxed mb-16 max-w-2xl">
        {day.intro}
      </p>
      <DayTimeline stops={day.stops} />
    </section>
  )
}
