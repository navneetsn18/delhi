import React from "react"
import SkyBackdrop from "@/components/ui/SkyBackdrop"
import ProgressRail from "@/components/ui/ProgressRail"
import Hero from "@/components/sections/Hero"
import Day01 from "@/components/sections/Day01"
import AgraScene from "@/components/sections/AgraScene"
import Day03 from "@/components/sections/Day03"
import Day04 from "@/components/sections/Day04"
import Day05 from "@/components/sections/Day05"
import BookingChecklist from "@/components/sections/BookingChecklist"
import SuggestedPlaces from "@/components/sections/SuggestedPlaces"
import TripKit from "@/components/sections/TripKit"
import FoodMarquee from "@/components/sections/FoodMarquee"
import Footer from "@/components/sections/Footer"

export default function Home() {
  return (
    <div className="relative min-h-screen text-ivory selection:bg-marigold/30 selection:text-ivory">
      {/* Fixed Ambient Sky Backdrop (scroll-morphing radial gradient and stars) */}
      <SkyBackdrop />

      {/* Fixed Noise Overlay Texture */}
      <div className="noise-overlay" />

      {/* Fixed Progress Overlays (horizontal bar + vertical sidebar dot & day label) */}
      <ProgressRail />

      {/* Primary Scrollable Sections */}
      <main className="relative w-full z-10 flex flex-col">
        <Hero />
        <Day01 />
        <AgraScene />
        <Day03 />
        <Day04 />
        <Day05 />
        <BookingChecklist />
        <SuggestedPlaces />
        <TripKit />
        <FoodMarquee />
        <Footer />
      </main>
    </div>
  )
}
