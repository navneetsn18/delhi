"use client"

import React, { useRef } from "react"
import Image from "next/image"
import { motion, useScroll, useTransform, useSpring } from "motion/react"

interface AttractionGalleryProps {
  images: string[]
  title: string
}

export default function AttractionGallery({ images, title }: AttractionGalleryProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  // Track the vertical scroll position of this gallery container in the viewport
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  // Calculate the horizontal sliding range based on the number of images
  // Card width is 200px + gap is 24px (approx 224px per card)
  const cardSpacing = 224
  const startX = 40
  const endX = -Math.max(0, images.length * cardSpacing - 340)

  // Create a smoothed spring-based horizontal translation scroll animation
  const xRaw = useTransform(scrollYProgress, [0.08, 0.92], [startX, endX])
  const x = useSpring(xRaw, { stiffness: 45, damping: 20 })

  // Pre-generate rotation and offset values for deterministic layout rendering (avoids SSR hydration mismatch)
  const cardRotations = [
    -2.5, 1.8, -1.2, 2.2, -1.8, 3.0, -2.0, 1.5, -3.2, 2.0, -1.0, 2.8, -2.2, 1.2, -1.5,
  ]
  const cardYOffsets = [
    4, -6, 5, -3, 6, -4, 2, -5, 3, -6, 4, -2, 5, -4, 3,
  ]

  if (!images || images.length === 0) return null

  return (
    <div
      ref={containerRef}
      className="relative w-full my-6 overflow-hidden py-4"
    >
      {/* Horizontal Scroll Track linked to page scroll */}
      <motion.div
        style={{ x }}
        className="flex gap-6 w-max px-4 pointer-events-none"
      >
        {images.map((src, index) => {
          // Deterministic styling based on index
          const baseRotation = cardRotations[index % cardRotations.length]
          const baseTranslateY = cardYOffsets[index % cardYOffsets.length]

          return (
            <motion.div
              key={src}
              className="flex-shrink-0"
              initial={{ opacity: 0, y: 40, scale: 0.95, rotate: baseRotation * 2 }}
              whileInView={{
                opacity: 1,
                y: baseTranslateY,
                scale: 1,
                rotate: baseRotation,
                transition: {
                  type: "spring",
                  stiffness: 140,
                  damping: 18,
                  delay: Math.min(index * 0.05, 0.35),
                },
              }}
              viewport={{ once: true, amount: 0.05 }}
            >
              {/* Polaroid Outer Container (no text caption, just standard blank Polaroid bottom border) */}
              <div className="w-[200px] p-3 pb-8 bg-[#f3edde] border border-black/10 rounded-sm shadow-[0_4px_16px_rgba(0,0,0,0.4)]">
                
                {/* Polaroid Image Area */}
                <div className="w-full aspect-[4/3] relative rounded-sm overflow-hidden bg-neutral-800 border border-black/5">
                  <Image
                    src={src}
                    alt={`${title} photo ${index + 1}`}
                    fill
                    sizes="200px"
                    className="object-cover grayscale-[15%]"
                  />
                  {/* Subtle inner shadow overlay */}
                  <div className="absolute inset-0 shadow-[inset_0_0_12px_rgba(0,0,0,0.2)] pointer-events-none" />
                </div>

              </div>
            </motion.div>
          )
        })}
      </motion.div>
    </div>
  )
}
