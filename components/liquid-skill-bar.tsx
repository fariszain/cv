"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

interface LiquidSkillBarProps {
  skill: {
    name: string
    level: number
    color: string
  }
  delay?: number
}

export function LiquidSkillBar({ skill, delay = 0 }: LiquidSkillBarProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex justify-between text-sm">
        <span>{skill.name}</span>
        <span className="text-muted-foreground">{skill.level}%</span>
      </div>
      <div className="h-3 rounded-full bg-background/50 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${skill.level}%` } : {}}
          transition={{
            duration: 1.5,
            delay,
            ease: [0.34, 1.56, 0.64, 1],
          }}
          className="h-full rounded-full relative overflow-hidden"
          style={{ backgroundColor: skill.color }}
        >
          {/* Liquid wave effect */}
          <motion.div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)`,
            }}
            animate={{
              x: ["-100%", "100%"],
            }}
            transition={{
              duration: 2,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
              delay: delay + 1,
            }}
          />

          {/* Bubble effect */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 rounded-full bg-white/40"
                initial={{ bottom: 0, left: `${20 + i * 30}%` }}
                animate={{
                  bottom: ["0%", "100%"],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Number.POSITIVE_INFINITY,
                  delay: i * 0.5,
                  ease: "easeOut",
                }}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
