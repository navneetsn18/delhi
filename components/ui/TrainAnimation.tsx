"use client"

import React from "react"
import { motion } from "motion/react"

interface TrainAnimationProps {
  label: string
}

function SmokePuff({ delay }: { delay: number }) {
  return (
    <motion.circle
      cx={9}
      cy={1.5}
      r={1.2}
      fill="#8b90a6"
      initial={{ y: 0, opacity: 0, scale: 0.6 }}
      animate={{
        y: -10,
        x: [0, 2, -1, 1],
        opacity: [0, 0.5, 0.3, 0],
        scale: [0.6, 1.3, 1.8, 2.2],
      }}
      transition={{
        duration: 2.8,
        delay,
        repeat: Infinity,
        ease: "easeOut",
      }}
    />
  )
}

export default function TrainAnimation({ label }: TrainAnimationProps) {
  // Generate 6 trailing passenger coaches
  const coachesCount = 6

  return (
    <div className="w-full max-w-md my-4 relative h-12 flex items-center overflow-hidden border-t border-b border-white/[0.04] bg-white/[0.01] rounded-sm select-none">
      {/* Train Track Lines */}
      <div className="absolute bottom-3.5 left-0 right-0 h-[2px] bg-white/10" />
      <div className="absolute bottom-3 left-0 right-0 h-[1px] border-b border-dashed border-white/25" />

      {/* Train label */}
      <span className="absolute top-1.5 right-3 text-[8px] font-mono text-mist/60 tracking-[0.2em] uppercase">
        {label}
      </span>

      {/* Scrolling Train SVG Container */}
      {/* We apply scale-x-[-1] to flip the left-facing assets: the engine is now on the right facing right, and the carriages trail to its left. */}
      <motion.div
        initial={{ left: "-300px" }}
        animate={{ left: "100%" }}
        transition={{
          duration: 11,
          ease: "linear",
          repeat: Infinity,
        }}
        className="absolute bottom-3.5 flex items-end overflow-visible scale-x-[-1]"
      >
        {/* Steam Engine / Locomotive (viewBox 0 0 32 16) */}
        <svg className="w-8 h-8 text-marigold fill-current overflow-visible flex-shrink-0" viewBox="0 0 32 16">
          {/* Animated Steam Smoke Puffs */}
          <SmokePuff delay={0} />
          <SmokePuff delay={0.9} />
          <SmokePuff delay={1.8} />

          {/* Engine Body */}
          {/* Boiler */}
          <path d="M 6 6 H 20 V 12 H 6 Z" />
          {/* Cabin */}
          <path d="M 20 4 H 28 V 12 H 20 Z" />
          {/* Cab Roof */}
          <path d="M 19 3.5 H 29 V 5.5 H 19 Z" />
          {/* Window cutout */}
          <rect x="22" y="6" width="4" height="3.5" rx="0.5" fill="#0c0f21" />
          {/* Cowcatcher */}
          <path d="M 2 12.5 L 6 9 L 6 12.5 Z" />
          {/* Smokestack / Chimney */}
          <path d="M 8.5 6 V 3 H 10.5 V 6 Z" />
          {/* Steam Dome */}
          <path d="M 14 6 C 14 4.5, 17 4.5, 17 6 Z" />
          
          {/* Wheels */}
          <circle cx="7.5" cy="13.5" r="1.5" fill="#e8b44c" />
          <circle cx="15" cy="13" r="2.2" fill="#e8b44c" />
          <circle cx="23" cy="13" r="2.2" fill="#e8b44c" />
          {/* Piston Connection Rod */}
          <line x1="11" y1="13.2" x2="24" y2="13.2" stroke="#0c0f21" strokeWidth="0.8" />
        </svg>

        {/* Coordinated Loop for Passenger Coaches */}
        {Array.from({ length: coachesCount }).map((_, idx) => (
          <React.Fragment key={idx}>
            {/* Connection Link */}
            <div className="w-1.5 h-[1.5px] bg-white/40 mb-1 flex-shrink-0" />

            {/* Passenger Carriage (viewBox 0 0 24 16) */}
            <svg className="w-7 h-7 text-ivory/60 fill-current flex-shrink-0" viewBox="0 0 24 16">
              {/* Carriage Frame */}
              <path d="M 1 5 H 23 V 12.5 H 1 Z" />
              {/* Roof */}
              <path d="M 0.5 4 H 23.5 V 5.2 H 0.5 Z" />
              {/* Window cutouts */}
              <rect x="3.5" y="7" width="3.5" height="3" rx="0.5" fill="#0c0f21" />
              <rect x="10.25" y="7" width="3.5" height="3" rx="0.5" fill="#0c0f21" />
              <rect x="17" y="7" width="3.5" height="3" rx="0.5" fill="#0c0f21" />
              {/* Wheels */}
              <circle cx="6" cy="13.5" r="1.5" fill="#f3edde" />
              <circle cx="18" cy="13.5" r="1.5" fill="#f3edde" />
            </svg>
          </React.Fragment>
        ))}
      </motion.div>
    </div>
  )
}
