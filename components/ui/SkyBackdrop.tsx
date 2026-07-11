"use client"

import React, { useRef, useEffect } from "react"
import { motion, useScroll, useTransform } from "motion/react"

export default function SkyBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { scrollYProgress } = useScroll()

  // Background color gradient transition representing the trip chronology
  const bgTint = useTransform(
    scrollYProgress,
    [0, 0.12, 0.22, 0.35, 0.45, 0.6, 0.78, 1.0],
    [
      "#070918", // Night (Hero)
      "#0c0d20", // Arrival dusk (Day 1)
      "#03040c", // Deep night train (Day 1 end)
      "#1a0b12", // Taj Sunrise sandstone deep dawn (Day 2 start)
      "#2d131f", // Taj Sunrise bright peach peak
      "#0d1020", // Daytime gold (Day 3 & 4)
      "#160a0f", // Qutub sunset rose (Day 4 end)
      "#070918", // Final night (Footer)
    ]
  )

  // Orb gradient stop colors
  const orbColor1 = useTransform(
    scrollYProgress,
    [0, 0.12, 0.22, 0.35, 0.45, 0.6, 0.78, 1.0],
    [
      "rgba(88, 70, 168, 0.12)",   // Deep purple
      "rgba(226, 121, 92, 0.15)",   // Dusk rose-orange
      "rgba(40, 50, 110, 0.08)",    // Night train dark silver-blue
      "rgba(226, 121, 92, 0.45)",   // Taj Sunrise (bright rose-peach)
      "rgba(232, 180, 76, 0.35)",   // Taj Sunrise (bright gold)
      "rgba(232, 180, 76, 0.22)",   // Daytime gold
      "rgba(226, 121, 92, 0.28)",   // Sunset amber-rose
      "rgba(88, 70, 168, 0.10)",   // Footer deep midnight
    ]
  )

  const orbColor2 = useTransform(
    scrollYProgress,
    [0, 0.12, 0.22, 0.35, 0.45, 0.6, 0.78, 1.0],
    [
      "rgba(12, 15, 33, 0)",
      "rgba(12, 15, 33, 0)",
      "rgba(12, 15, 33, 0)",
      "rgba(232, 180, 76, 0.25)",  // Additional gold core for sunrise
      "rgba(232, 180, 76, 0.35)",  // Gold core peak
      "rgba(12, 15, 33, 0)",
      "rgba(12, 15, 33, 0)",
      "rgba(12, 15, 33, 0)",
    ]
  )

  // Orb center coordinates
  const orbX = useTransform(
    scrollYProgress,
    [0, 0.12, 0.22, 0.35, 0.45, 0.6, 0.78, 1.0],
    ["70%", "50%", "20%", "50%", "50%", "85%", "35%", "70%"]
  )

  const orbY = useTransform(
    scrollYProgress,
    [0, 0.12, 0.22, 0.35, 0.45, 0.6, 0.78, 1.0],
    ["25%", "45%", "85%", "50%", "36%", "30%", "65%", "40%"]
  )

  // Orb size
  const orbRadius = useTransform(
    scrollYProgress,
    [0, 0.12, 0.22, 0.35, 0.45, 0.6, 0.78, 1.0],
    ["45%", "55%", "30%", "65%", "70%", "50%", "55%", "40%"]
  )

  // Particle drift layer on canvas
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationFrameId: number
    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const handleResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }
    window.addEventListener("resize", handleResize, { passive: true })

    const numParticles = 40
    const particles: Array<{
      x: number
      y: number
      size: number
      speedY: number
      speedX: number
      opacity: number
      fadeSpeed: number
    }> = []

    for (let i = 0; i < numParticles; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.2 + 0.4,
        speedY: -(Math.random() * 0.12 + 0.04), // Soft upwards drift
        speedX: Math.random() * 0.08 - 0.04,
        opacity: Math.random() * 0.4 + 0.1,
        fadeSpeed: (Math.random() * 0.004 + 0.001) * (Math.random() > 0.5 ? 1 : -1),
      })
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height)
      ctx.fillStyle = "#f3edde"

      particles.forEach((p) => {
        // Update positions
        p.y += p.speedY
        p.x += p.speedX

        // Pulse opacities
        p.opacity += p.fadeSpeed
        if (p.opacity > 0.65 || p.opacity < 0.08) {
          p.fadeSpeed = -p.fadeSpeed
        }
        p.opacity = Math.max(0.08, Math.min(0.65, p.opacity))

        // Reset off-screen particles
        if (p.y < 0) {
          p.y = height
          p.x = Math.random() * width
        }
        if (p.x < 0) p.x = width
        if (p.x > width) p.x = 0

        ctx.globalAlpha = p.opacity * 0.25 // Extremely subtle starlight
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fill()
      })

      animationFrameId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener("resize", handleResize)
    }
  }, [])

  return (
    <motion.div
      className="fixed inset-0 w-full h-full -z-20 pointer-events-none transition-colors duration-1000 ease-out"
      style={{ backgroundColor: bgTint }}
    >
      {/* Moving Ambient Orb */}
      <motion.div
        className="absolute inset-0 w-full h-full filter blur-[100px] md:blur-[140px] opacity-90 mix-blend-screen"
        style={{
          background: useTransform(
            [orbColor1, orbColor2, orbX, orbY, orbRadius],
            ([c1, c2, x, y, r]) => {
              return `radial-gradient(${r} circle at ${x} ${y}, ${c1} 0%, ${c2} 50%, rgba(12, 15, 33, 0) 100%)`
            }
          ),
        }}
      />

      {/* Floating Star Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full mix-blend-screen" />
    </motion.div>
  )
}
