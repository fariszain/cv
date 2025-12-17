"use client"

import { motion } from "framer-motion"
import { Search, Download, Menu, X } from "lucide-react"
import { MagneticButton } from "./magnetic-button"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Skills", href: "/skills" },
  { label: "Experience", href: "/experience" },
  { label: "Blog", href: "/blog" },
  { label: "Services", href: "/services" },
]

interface NavigationProps {
  theme: "dark" | "light" | "extra-dark"
}

export function Navigation({ theme }: NavigationProps) {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 px-4 py-4"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between gap-4 px-6 py-3 rounded-2xl bg-card/30 backdrop-blur-2xl border border-border/50">
            {/* Logo */}
            <Link href="/">
              <motion.div className="flex items-center gap-2" whileHover={{ scale: 1.05 }}>
                <span className="text-xl font-bold bg-gradient-to-r from-cyan to-primary bg-clip-text text-transparent">
                  Dev CV
                </span>
              </motion.div>
            </Link>

            {/* Nav Links - Desktop */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href
                return (
                  <MagneticButton key={link.label}>
                    <Link href={link.href}>
                      <motion.span
                        className={`relative px-4 py-2 text-sm transition-colors block ${
                          isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
                        }`}
                        whileHover={{ scale: 1.05 }}
                      >
                        {link.label}
                        {isActive && (
                          <motion.div
                            layoutId="nav-underline"
                            className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-1/2 bg-primary rounded-full"
                          />
                        )}
                      </motion.span>
                    </Link>
                  </MagneticButton>
                )
              })}
            </nav>

            {/* Search Bar - Desktop */}
            <div className="hidden md:flex items-center flex-1 max-w-xs mx-4">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="w-full pl-10 pr-4 py-2 text-sm rounded-xl bg-background/50 border border-border/50 focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/20 transition-all"
                />
              </div>
            </div>

            {/* CTA Button & Mobile Menu */}
            <div className="flex items-center gap-2">
              <MagneticButton>
                <motion.button
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary/10 border border-primary/30 text-primary text-sm font-medium hover:bg-primary/20 transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Download className="w-4 h-4" />
                  <span className="hidden sm:inline">Download CV</span>
                </motion.button>
              </MagneticButton>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-xl bg-background/50 border border-border"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={{
          opacity: mobileMenuOpen ? 1 : 0,
          y: mobileMenuOpen ? 0 : -20,
          pointerEvents: mobileMenuOpen ? "auto" : "none",
        }}
        transition={{ duration: 0.2 }}
        className="fixed top-24 left-4 right-4 z-40 lg:hidden"
      >
        <div className="rounded-2xl bg-card/95 backdrop-blur-2xl border border-border/50 p-4 shadow-2xl">
          <nav className="space-y-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-background/50"
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>
        </div>
      </motion.div>
    </>
  )
}
