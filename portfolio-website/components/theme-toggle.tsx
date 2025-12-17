"use client"

import type React from "react"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Sun, Moon, Eclipse } from "lucide-react"

interface ThemeToggleProps {
  theme: "dark" | "light" | "extra-dark"
  toggleTheme: () => void
}

export function ThemeToggle({ theme, toggleTheme }: ThemeToggleProps) {
  const [ripple, setRipple] = useState(false)
  const [ripplePosition, setRipplePosition] = useState({ x: 0, y: 0 })

  const handleClick = (e: React.MouseEvent) => {
    const button = e.currentTarget.getBoundingClientRect()
    setRipplePosition({
      x: button.left + button.width / 2,
      y: button.top + button.height / 2,
    })
    setRipple(true)
    setTimeout(() => {
      toggleTheme()
      setTimeout(() => setRipple(false), 500)
    }, 300)
  }

  const getNextBgColor = () => {
    if (theme === "dark") return "#f8fafc"
    if (theme === "light") return "#050507"
    return "#0a0a0c"
  }

  return (
    <>
      {/* Liquid splash transition */}
      <AnimatePresence>
        {ripple && (
          <motion.div
            initial={{
              clipPath: `circle(0px at ${ripplePosition.x}px ${ripplePosition.y}px)`,
            }}
            animate={{
              clipPath: `circle(150vmax at ${ripplePosition.x}px ${ripplePosition.y}px)`,
            }}
            exit={{
              opacity: 0,
            }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            className="fixed inset-0 z-50 pointer-events-none"
            style={{
              backgroundColor: getNextBgColor(),
            }}
          />
        )}
      </AnimatePresence>

      <div className="fixed top-28 right-6 z-40 flex flex-col gap-3">
        {/* Theme toggle button */}
        <motion.button
          onClick={handleClick}
          className="p-3 rounded-full bg-card/50 backdrop-blur-xl border border-border hover:border-primary/50 transition-colors"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          aria-label="Toggle theme"
        >
          <AnimatePresence mode="wait">
            {theme === "dark" && (
              <motion.div
                key="sun"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Sun className="w-5 h-5 text-primary" />
              </motion.div>
            )}
            {theme === "light" && (
              <motion.div
                key="moon"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Moon className="w-5 h-5 text-accent" />
              </motion.div>
            )}
            {theme === "extra-dark" && (
              <motion.div
                key="eclipse"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Eclipse className="w-5 h-5 text-primary" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>

        {/* Toggle switches with labels */}
        <div className="flex flex-col gap-2 p-3 rounded-xl bg-card/30 backdrop-blur-xl border border-border/50">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs text-muted-foreground whitespace-nowrap">Dark Mode</span>
            <button
              onClick={() => theme !== "dark" && toggleTheme()}
              className={`relative w-10 h-5 rounded-full transition-colors ${
                theme === "dark" ? "bg-primary" : "bg-background/50 border border-border"
              }`}
            >
              <motion.div
                className="absolute top-0.5 w-4 h-4 rounded-full bg-foreground"
                animate={{ left: theme === "dark" ? "calc(100% - 18px)" : "2px" }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            </button>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs text-muted-foreground whitespace-nowrap">Extra Dark</span>
            <button
              onClick={() => theme !== "extra-dark" && toggleTheme()}
              className={`relative w-10 h-5 rounded-full transition-colors ${
                theme === "extra-dark" ? "bg-primary" : "bg-background/50 border border-border"
              }`}
            >
              <motion.div
                className="absolute top-0.5 w-4 h-4 rounded-full bg-foreground"
                animate={{ left: theme === "extra-dark" ? "calc(100% - 18px)" : "2px" }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
