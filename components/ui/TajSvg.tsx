"use client"

import React from "react"
import { motion, MotionValue } from "motion/react"

interface TajSvgProps {
  pathLength: MotionValue<number>
}

export default function TajSvg({ pathLength }: TajSvgProps) {
  return (
    <svg
      viewBox="0 0 400 300"
      className="w-full max-w-[420px] md:max-w-[480px] h-auto overflow-visible select-none drop-shadow-[0_0_15px_rgba(243,237,222,0.15)]"
      fill="none"
      stroke="#f3edde"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* 1. Ground & Base Plinth */}
      <motion.path
        d="M 15 260 L 385 260"
        style={{ pathLength }}
      />
      <motion.path
        d="M 40 248 L 360 248 L 360 260 L 40 260 Z"
        style={{ pathLength }}
      />
      <motion.path
        d="M 55 240 L 345 240 L 345 248 L 55 248 Z"
        style={{ pathLength }}
      />

      {/* 2. Main Central Structure */}
      <motion.path
        d="M 115 240 L 115 145 L 285 145 L 285 240 Z"
        style={{ pathLength }}
      />

      {/* 3. Central Arched Iwan */}
      <motion.path
        d="M 160 240 L 160 170 Q 200 138 240 170 L 240 240"
        style={{ pathLength }}
      />
      <motion.path
        d="M 172 240 L 172 185 Q 200 162 228 185 L 228 240"
        style={{ pathLength }}
      />

      {/* 4. Main Central Onion Dome */}
      {/* Neck */}
      <motion.path
        d="M 175 145 L 175 133 L 225 133 L 225 145"
        style={{ pathLength }}
      />
      {/* Onion Bulb */}
      <motion.path
        d="M 175 133 C 160 115, 168 75, 200 75 C 232 75, 240 115, 225 133"
        style={{ pathLength }}
      />
      {/* Finial / Spire */}
      <motion.path
        d="M 200 75 L 200 40"
        style={{ pathLength }}
      />
      {/* Small Crescent / Circle on Finial */}
      <motion.path
        d="M 197 58 A 3 3 0 1 1 203 58 A 3 3 0 1 1 197 58"
        style={{ pathLength }}
      />

      {/* 5. Left Side Chhatri (Small Dome) */}
      <motion.path
        d="M 125 145 L 125 125 L 147 125 L 147 145"
        style={{ pathLength }}
      />
      <motion.path
        d="M 125 125 C 125 110, 147 110, 147 125"
        style={{ pathLength }}
      />
      <motion.path
        d="M 136 113 L 136 102"
        style={{ pathLength }}
      />

      {/* 6. Right Side Chhatri (Small Dome) */}
      <motion.path
        d="M 253 145 L 253 125 L 275 125 L 275 145"
        style={{ pathLength }}
      />
      <motion.path
        d="M 253 125 C 253 110, 275 110, 275 125"
        style={{ pathLength }}
      />
      <motion.path
        d="M 264 113 L 264 102"
        style={{ pathLength }}
      />

      {/* 7. Outer Left Minaret */}
      {/* Shaft */}
      <motion.path
        d="M 45 240 L 48 70 L 53 70 L 56 240"
        style={{ pathLength }}
      />
      {/* Balconies */}
      <motion.path
        d="M 43 185 L 57 185"
        style={{ pathLength }}
      />
      <motion.path
        d="M 45 130 L 55 130"
        style={{ pathLength }}
      />
      {/* Top cupola (Chhatri) */}
      <motion.path
        d="M 46 70 L 55 70"
        style={{ pathLength }}
      />
      <motion.path
        d="M 47 70 L 47 62 M 54 70 L 54 62"
        style={{ pathLength }}
      />
      <motion.path
        d="M 47 62 C 47 54, 54 54, 54 62"
        style={{ pathLength }}
      />
      <motion.path
        d="M 50.5 54 L 50.5 48"
        style={{ pathLength }}
      />

      {/* 8. Outer Right Minaret */}
      {/* Shaft */}
      <motion.path
        d="M 355 240 L 352 70 L 347 70 L 344 240"
        style={{ pathLength }}
      />
      {/* Balconies */}
      <motion.path
        d="M 357 185 L 343 185"
        style={{ pathLength }}
      />
      <motion.path
        d="M 355 130 L 345 130"
        style={{ pathLength }}
      />
      {/* Top cupola (Chhatri) */}
      <motion.path
        d="M 354 70 L 345 70"
        style={{ pathLength }}
      />
      <motion.path
        d="M 353 70 L 353 62 M 346 70 L 346 62"
        style={{ pathLength }}
      />
      <motion.path
        d="M 346 62 C 346 54, 353 54, 353 62"
        style={{ pathLength }}
      />
      <motion.path
        d="M 349.5 54 L 349.5 48"
        style={{ pathLength }}
      />
    </svg>
  )
}
