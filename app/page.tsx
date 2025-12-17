"use client"

import { useState, useEffect } from "react"
import { LiquidBackground } from "@/components/liquid-background"
import { CustomCursor } from "@/components/custom-cursor"
import { HeroSection } from "@/components/hero-section"
import { BentoGrid } from "@/components/bento-grid"
import { MusicPlayer } from "@/components/music-player"
import { ThemeToggle } from "@/components/theme-toggle"
import { ContactSection } from "@/components/contact-section"
import { Navigation } from "@/components/navigation"
import { Sidebar } from "@/components/sidebar"
import { FloatingElements } from "@/components/floating-elements"

export default function Portfolio() {
  const [theme, setTheme] = useState<"dark" | "light" | "extra-dark">("dark")
  const [isMobile, setIsMobile] = useState(false)
  const [activeSection, setActiveSection] = useState("hero")

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  useEffect(() => {
    const savedTheme = localStorage.getItem("portfolio-theme") as "dark" | "light" | "extra-dark" | null
    if (savedTheme) setTheme(savedTheme)
  }, [])

  useEffect(() => {
    localStorage.setItem("portfolio-theme", theme)
    document.documentElement.className = theme === "extra-dark" ? "extra-dark" : theme
  }, [theme])

  const toggleTheme = () => {
    if (theme === "dark") setTheme("light")
    else if (theme === "light") setTheme("extra-dark")
    else setTheme("dark")
  }

  return (
    <div className={theme === "extra-dark" ? "extra-dark" : theme}>
      <main className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
        {!isMobile && <CustomCursor />}
        <LiquidBackground />
        <FloatingElements />

        <Navigation theme={theme} />
        {!isMobile && <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />}
        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />

        <div className="relative z-10 pl-0 md:pl-56">
          <HeroSection />
          <BentoGrid />
          <ContactSection />
        </div>

        <MusicPlayer />
      </main>
    </div>
  )
}
