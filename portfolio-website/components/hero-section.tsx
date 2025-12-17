"use client"

import { useEffect, useState, useRef } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"
import { ArrowDown, Github, Linkedin, Mail, Download, MessageSquare } from "lucide-react"
import { GlassCard } from "./glass-card"
import { MagneticButton } from "./magnetic-button"

const roles = ["Full Stack Developer", "UI/UX Designer", "Creative Technologist", "Problem Solver"]

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayText, setDisplayText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 100, damping: 20 })
  const springY = useSpring(mouseY, { stiffness: 100, damping: 20 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect()
        mouseX.set(e.clientX - rect.left - rect.width / 2)
        mouseY.set(e.clientY - rect.top - rect.height / 2)
      }
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [mouseX, mouseY])

  useEffect(() => {
    const currentRole = roles[roleIndex]
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayText.length < currentRole.length) {
            setDisplayText(currentRole.slice(0, displayText.length + 1))
          } else {
            setTimeout(() => setIsDeleting(true), 2000)
          }
        } else {
          if (displayText.length > 0) {
            setDisplayText(displayText.slice(0, -1))
          } else {
            setIsDeleting(false)
            setRoleIndex((prev) => (prev + 1) % roles.length)
          }
        }
      },
      isDeleting ? 50 : 100,
    )
    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, roleIndex])

  return (
    <section ref={containerRef} className="min-h-screen flex items-center justify-center px-4 py-32 pt-40">
      <div className="max-w-5xl w-full mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center gap-12"
        >
          <GlassCard className="w-full max-w-2xl p-0 overflow-hidden">
            {/* Animated wavy gradient background */}
            <div className="relative h-64 overflow-hidden">
              <motion.div
                className="absolute inset-0"
                style={{
                  background: `
                    radial-gradient(ellipse 80% 50% at 50% 50%, rgba(0, 212, 255, 0.4), transparent),
                    radial-gradient(ellipse 60% 40% at 30% 60%, rgba(168, 85, 247, 0.3), transparent),
                    radial-gradient(ellipse 70% 45% at 70% 40%, rgba(0, 180, 216, 0.35), transparent)
                  `,
                }}
                animate={{
                  backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
                }}
                transition={{ duration: 15, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
              />

              {/* Animated wave shapes */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 200" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="wave-gradient-1" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="rgba(0, 212, 255, 0.3)" />
                    <stop offset="50%" stopColor="rgba(168, 85, 247, 0.3)" />
                    <stop offset="100%" stopColor="rgba(0, 212, 255, 0.3)" />
                  </linearGradient>
                  <linearGradient id="wave-gradient-2" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="rgba(168, 85, 247, 0.2)" />
                    <stop offset="50%" stopColor="rgba(0, 212, 255, 0.2)" />
                    <stop offset="100%" stopColor="rgba(168, 85, 247, 0.2)" />
                  </linearGradient>
                </defs>
                <motion.path
                  fill="url(#wave-gradient-1)"
                  animate={{
                    d: [
                      "M0,100 C80,60 160,140 240,100 C320,60 400,80 400,100 L400,200 L0,200 Z",
                      "M0,100 C80,140 160,60 240,100 C320,140 400,120 400,100 L400,200 L0,200 Z",
                      "M0,100 C80,60 160,140 240,100 C320,60 400,80 400,100 L400,200 L0,200 Z",
                    ],
                  }}
                  transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                />
                <motion.path
                  fill="url(#wave-gradient-2)"
                  animate={{
                    d: [
                      "M0,120 C100,80 200,160 300,120 C350,100 400,130 400,120 L400,200 L0,200 Z",
                      "M0,120 C100,160 200,80 300,120 C350,140 400,110 400,120 L400,200 L0,200 Z",
                      "M0,120 C100,80 200,160 300,120 C350,100 400,130 400,120 L400,200 L0,200 Z",
                    ],
                  }}
                  transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 0.5 }}
                />
              </svg>

              {/* Icon badge */}
              <motion.div
                className="absolute top-4 left-4 w-10 h-10 rounded-xl bg-card/50 backdrop-blur-xl border border-border/50 flex items-center justify-center"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <MessageSquare className="w-5 h-5 text-primary" />
              </motion.div>

              {/* Status badge */}
              <motion.div
                className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-primary/20 border border-primary/30 flex items-center gap-2"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
              >
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-xs text-primary font-medium">Available</span>
              </motion.div>

              {/* Name overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                <motion.h1
                  className="text-4xl md:text-5xl font-bold mb-2 text-foreground drop-shadow-lg"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  Alex Chen
                </motion.h1>
                <div className="h-8">
                  <span className="text-lg text-muted-foreground">
                    {displayText}
                    <motion.span
                      animate={{ opacity: [1, 0] }}
                      transition={{ duration: 0.5, repeat: Number.POSITIVE_INFINITY }}
                      className="text-primary"
                    >
                      |
                    </motion.span>
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom section */}
            <div className="p-6 bg-card/30 backdrop-blur-xl border-t border-border/30">
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm text-muted-foreground">
                  Building digital experiences with cutting-edge technology
                </p>
                <MagneticButton>
                  <motion.button
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-medium"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Download className="w-4 h-4" />
                    Download CV
                  </motion.button>
                </MagneticButton>
              </div>
            </div>
          </GlassCard>

          {/* Social links */}
          <div className="flex gap-4">
            {[
              { icon: Github, href: "#", label: "GitHub" },
              { icon: Linkedin, href: "#", label: "LinkedIn" },
              { icon: Mail, href: "#", label: "Email" },
            ].map(({ icon: Icon, href, label }) => (
              <MagneticButton key={label}>
                <motion.a
                  href={href}
                  className="w-12 h-12 flex items-center justify-center rounded-full bg-card/50 backdrop-blur-xl border border-border hover:border-primary/50 hover:bg-primary/10 transition-colors"
                  aria-label={label}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              </MagneticButton>
            ))}
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
        >
          <ArrowDown className="w-6 h-6 text-muted-foreground" />
        </motion.div>
      </div>
    </section>
  )
}
