"use client"

import { useEffect } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"

export function CustomCursor() {
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)

  const springConfig = { damping: 25, stiffness: 300 }
  const cursorXSpring = useSpring(cursorX, springConfig)
  const cursorYSpring = useSpring(cursorY, springConfig)

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 12)
      cursorY.set(e.clientY - 12)
    }
    window.addEventListener("mousemove", moveCursor)
    return () => window.removeEventListener("mousemove", moveCursor)
  }, [cursorX, cursorY])

  return (
    <>
      {/* Main cursor */}
      <motion.div
        className="custom-cursor"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
        }}
      >
        <div className="w-6 h-6 rounded-full bg-cyan/80 backdrop-blur-sm liquid-blob" />
      </motion.div>

      {/* Trailing cursor */}
      <motion.div
        className="custom-cursor"
        style={{
          x: useSpring(cursorX, { damping: 35, stiffness: 200 }),
          y: useSpring(cursorY, { damping: 35, stiffness: 200 }),
        }}
      >
        <div className="w-6 h-6 rounded-full border border-purple/50" />
      </motion.div>
    </>
  )
}
