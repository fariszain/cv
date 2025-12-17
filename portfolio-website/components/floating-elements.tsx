"use client"

import { motion, useMotionValue, useSpring } from "framer-motion"
import { useEffect } from "react"

export function FloatingElements() {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springX = useSpring(mouseX, { stiffness: 30, damping: 20 })
  const springY = useSpring(mouseY, { stiffness: 30, damping: 20 })

  const bubblesTransforms = [0, 0, 0, 0, 0]
  const glassCardsTransforms = [0, 0, 0]

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - window.innerWidth / 2)
      mouseY.set(e.clientY - window.innerHeight / 2)
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [mouseX, mouseY])

  // Floating glass bubbles matching the reference image
  const bubbles = [
    { x: "5%", y: "25%", size: 80, delay: 0 },
    { x: "8%", y: "70%", size: 60, delay: 1 },
    { x: "85%", y: "20%", size: 100, delay: 0.5 },
    { x: "90%", y: "55%", size: 70, delay: 1.5 },
    { x: "80%", y: "80%", size: 50, delay: 2 },
  ]

  // Floating 3D glass cards matching reference
  const glassCards = [
    { x: "88%", y: "35%", width: 60, height: 80, rotate: 15, delay: 0 },
    { x: "92%", y: "65%", width: 50, height: 70, rotate: -10, delay: 0.3 },
    { x: "82%", y: "75%", width: 45, height: 60, rotate: 20, delay: 0.6 },
  ]

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-20">
      {/* Floating liquid bubbles */}
      {bubbles.map((bubble, i) => (
        <motion.div
          key={`bubble-${i}`}
          className="absolute rounded-full"
          style={{
            left: bubble.x,
            top: bubble.y,
            width: bubble.size,
            height: bubble.size,
            background: `radial-gradient(circle at 30% 30%, rgba(0, 212, 255, 0.4), rgba(168, 85, 247, 0.2) 50%, transparent 70%)`,
            boxShadow: `
              inset 0 0 ${bubble.size / 4}px rgba(255, 255, 255, 0.1),
              inset ${bubble.size / 8}px ${bubble.size / 8}px ${bubble.size / 4}px rgba(255, 255, 255, 0.15),
              0 0 ${bubble.size / 2}px rgba(0, 212, 255, 0.2)
            `,
            x: bubblesTransforms[i],
            y: bubblesTransforms[i],
          }}
          animate={{
            y: [0, -20, 0],
            x: [0, 10, 0],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 6 + i,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: bubble.delay,
          }}
        />
      ))}

      {/* Floating 3D glass cards */}
      {glassCards.map((card, i) => (
        <motion.div
          key={`card-${i}`}
          className="absolute rounded-2xl"
          style={{
            left: card.x,
            top: card.y,
            width: card.width,
            height: card.height,
            background: `linear-gradient(135deg, rgba(0, 212, 255, 0.15), rgba(168, 85, 247, 0.1))`,
            border: "1px solid rgba(0, 212, 255, 0.3)",
            backdropFilter: "blur(10px)",
            boxShadow: `
              0 8px 32px rgba(0, 0, 0, 0.3),
              inset 0 1px 0 rgba(255, 255, 255, 0.1),
              0 0 20px rgba(0, 212, 255, 0.1)
            `,
            x: glassCardsTransforms[i],
            y: glassCardsTransforms[i],
          }}
          animate={{
            rotateX: [0, 5, 0],
            rotateY: [card.rotate, card.rotate + 10, card.rotate],
            y: [0, -15, 0],
          }}
          transition={{
            duration: 5 + i,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: card.delay,
          }}
        />
      ))}
    </div>
  )
}
