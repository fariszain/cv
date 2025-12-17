"use client"

import { motion } from "framer-motion"
import { Home, FolderOpen, User, Wrench, FileText, BookOpen, Briefcase } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

const sidebarItems = [
  { id: "hero", label: "Home", icon: Home, href: "/" },
  { id: "projects", label: "Projects", icon: FolderOpen, href: "/projects" },
  { id: "about", label: "About", icon: User, href: "/about" },
  { id: "skills", label: "Skills", icon: Wrench, href: "/skills" },
  { id: "experience", label: "Experience", icon: FileText, href: "/experience" },
  { id: "blog", label: "Blog", icon: BookOpen, href: "/blog" },
  { id: "services", label: "Services", icon: Briefcase, href: "/services" },
]

interface SidebarProps {
  activeSection: string
  onSectionChange: (section: string) => void
}

export function Sidebar({ activeSection, onSectionChange }: SidebarProps) {
  const pathname = usePathname()

  return (
    <motion.aside
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
      className="fixed left-4 top-28 bottom-4 w-48 z-40 hidden md:block"
    >
      <div className="h-full rounded-2xl bg-card/30 backdrop-blur-2xl border border-border/50 p-4 overflow-y-auto">
        <nav className="space-y-1">
          {sidebarItems.map((item, i) => {
            const isActive = pathname === item.href
            return (
              <Link key={item.id} href={item.href}>
                <motion.div
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.3 + i * 0.05 }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all ${
                    isActive
                      ? "bg-primary/10 text-primary border border-primary/20"
                      : "text-muted-foreground hover:text-foreground hover:bg-background/50"
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </motion.div>
              </Link>
            )
          })}
        </nav>

        {/* Quick Stats */}
        <div className="mt-6 pt-4 border-t border-border/50">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Projects</span>
              <span className="text-primary font-medium">50+</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Experience</span>
              <span className="text-primary font-medium">6+ yrs</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Clients</span>
              <span className="text-primary font-medium">100+</span>
            </div>
          </div>
        </div>

        {/* Status */}
        <motion.div
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          className="mt-4 p-3 rounded-xl bg-primary/5 border border-primary/10"
        >
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs text-muted-foreground">Available for work</span>
          </div>
        </motion.div>
      </div>
    </motion.aside>
  )
}
