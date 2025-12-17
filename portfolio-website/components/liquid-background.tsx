"use client"

import { useEffect, useRef } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"

function LiquidBlob({
  size,
  color,
  delay,
  x,
  y,
  index,
  springX,
  springY,
}: {
  size: number
  color: string
  delay: number
  x: string
  y: string
  index: number
  springX: ReturnType<typeof useSpring>
  springY: ReturnType<typeof useSpring>
}) {
  return (
    <motion.div
      className="absolute rounded-full liquid-blob"
      style={{
        width: size,
        height: size,
        left: x,
        top: y,
        backgroundColor: color,
        filter: "blur(80px)",
      }}
      animate={{
        x: [0, 40, -30, 20, 0],
        y: [0, -30, 40, -20, 0],
        scale: [1, 1.15, 0.9, 1.1, 1],
      }}
      transition={{
        duration: 20 + delay * 3,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeInOut",
        delay: delay,
      }}
    />
  )
}

export function LiquidBackground() {
  const containerRef = useRef<HTMLDivElement>(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 })
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 })

  const blobs = [
    { size: 500, color: "rgba(0, 212, 255, 0.15)", delay: 0, x: "10%", y: "15%" },
    { size: 450, color: "rgba(168, 85, 247, 0.12)", delay: 2, x: "70%", y: "55%" },
    { size: 400, color: "rgba(0, 180, 216, 0.1)", delay: 4, x: "80%", y: "10%" },
    { size: 350, color: "rgba(147, 51, 234, 0.1)", delay: 1, x: "20%", y: "65%" },
    { size: 300, color: "rgba(0, 212, 255, 0.08)", delay: 3, x: "50%", y: "35%" },
    { size: 280, color: "rgba(168, 85, 247, 0.08)", delay: 5, x: "35%", y: "80%" },
    { size: 250, color: "rgba(0, 180, 216, 0.06)", delay: 2.5, x: "65%", y: "25%" },
  ]

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [mouseX, mouseY])

  return (
    <div ref={containerRef} className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-background" />

      {/* Animated mesh gradient effect */}
      <motion.div
        className="absolute inset-0 opacity-30"
        style={{
          background: `
            radial-gradient(ellipse 50% 50% at 20% 30%, rgba(0, 212, 255, 0.15), transparent),
            radial-gradient(ellipse 40% 40% at 80% 70%, rgba(168, 85, 247, 0.1), transparent),
            radial-gradient(ellipse 45% 45% at 50% 50%, rgba(0, 180, 216, 0.08), transparent)
          `,
        }}
        animate={{
          backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
        }}
        transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
      />

      {/* Animated liquid blobs */}
      {blobs.map((blob, i) => (
        <LiquidBlob key={i} {...blob} index={i} springX={springX} springY={springY} />
      ))}

      {/* Noise texture overlay */}
      <div className="absolute inset-0 opacity-[0.015] mix-blend-overlay">
        <svg className="w-full h-full">
          <filter id="noise">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" />
          </filter>
          <rect width="100%" height="100%" filter="url(#noise)" />
        </svg>
      </div>
    </div>
  )
}
