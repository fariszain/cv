"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Code, Star, ExternalLink, Zap, Database, Globe, CheckCircle2 } from "lucide-react"
import { GlassCard } from "./glass-card"
import { LiquidSkillBar } from "./liquid-skill-bar"

const skills = [
  { name: "React / Next.js", level: 95, color: "#00d4ff" },
  { name: "TypeScript", level: 90, color: "#3178c6" },
  { name: "Node.js", level: 85, color: "#68a063" },
  { name: "UI/UX Design", level: 88, color: "#a855f7" },
]

const experiences = [
  { company: "TechCorp", role: "Senior Developer", period: "2022 - Present", progress: 100 },
  { company: "StartupXYZ", role: "Full Stack Dev", period: "2020 - 2022", progress: 75 },
  { company: "DigitalAgency", role: "Frontend Dev", period: "2018 - 2020", progress: 50 },
]

const projects = [
  {
    title: "E-Commerce Platform",
    description: "Full-stack marketplace with real-time features",
    icon: Globe,
    tags: ["Next.js", "Stripe", "PostgreSQL"],
  },
  {
    title: "AI Dashboard",
    description: "Analytics platform with ML integrations",
    icon: Zap,
    tags: ["React", "Python", "TensorFlow"],
  },
  {
    title: "SaaS Starter",
    description: "Multi-tenant application boilerplate",
    icon: Database,
    tags: ["TypeScript", "Prisma", "Auth"],
  },
]

export function BentoGrid() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 60, scale: 0.8, rotateX: 10 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      rotateX: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      } as const,
    },
  }

  return (
    <section ref={ref} id="projects" className="px-4 py-20">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Additional Elements
            </span>
          </h2>
          <p className="text-muted-foreground">Explore my work and expertise</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {/* Projects Card */}
          <motion.div variants={itemVariants}>
            <GlassCard className="h-full p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-primary/10 border border-primary/20">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">Projects</h3>
                </div>
                <div className="flex gap-0.5">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="w-1 h-1 rounded-full bg-muted-foreground/50" />
                  ))}
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Code className="w-4 h-4 text-primary" />
                  <span className="text-sm">Skills</span>
                </div>
                <p className="text-xs text-muted-foreground">10+ years experience</p>
                <div className="flex items-center gap-3">
                  <Star className="w-4 h-4 text-primary" />
                  <span className="text-sm">Skills</span>
                </div>
                <p className="text-xs text-muted-foreground">10+ years experience</p>
              </div>
            </GlassCard>
          </motion.div>

          {/* Experience Card */}
          <motion.div variants={itemVariants}>
            <GlassCard className="h-full p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-accent/10 border border-accent/20">
                    <CheckCircle2 className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold">Experience</h3>
                </div>
                <div className="flex gap-0.5">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="w-1 h-1 rounded-full bg-muted-foreground/50" />
                  ))}
                </div>
              </div>
              <div className="space-y-4">
                {experiences.map((exp, i) => (
                  <motion.div
                    key={exp.company}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.3 + i * 0.1 }}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <CheckCircle2 className="w-3 h-3 text-primary" />
                      <span className="text-sm font-medium">{exp.role}</span>
                    </div>
                    <p className="text-xs text-muted-foreground pl-5">{exp.period}</p>
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* Stats Card */}
          <motion.div variants={itemVariants}>
            <GlassCard className="h-full p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-primary/10 border border-primary/20">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">Stats</h3>
                </div>
                <div className="flex gap-0.5">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="w-1 h-1 rounded-full bg-muted-foreground/50" />
                  ))}
                </div>
              </div>
              <div className="space-y-3">
                {[
                  { label: "Component Pins", value: "20%" },
                  { label: "Project Score", value: "20%" },
                  { label: "Extra Score", value: "20%" },
                ].map((stat, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3 h-3 text-primary" />
                      <span className="text-sm">{stat.label}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">{stat.value}</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* Skills Card - Large */}
          <motion.div variants={itemVariants} className="md:col-span-2 lg:col-span-2">
            <GlassCard className="h-full p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-xl bg-primary/10 border border-primary/20">
                  <Code className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Skills</h3>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                {skills.map((skill, i) => (
                  <LiquidSkillBar key={skill.name} skill={skill} delay={i * 0.1} />
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* Featured Project Card */}
          <motion.div variants={itemVariants}>
            <GlassCard className="h-full p-6 group">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-primary/10 border border-primary/20">
                    <Star className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">Featured</h3>
                </div>
                <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <div className="relative aspect-video rounded-xl overflow-hidden mb-4 bg-gradient-to-br from-primary/20 to-accent/20">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Globe className="w-12 h-12 text-muted-foreground/50" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
              </div>
              <h4 className="font-semibold mb-1">Portfolio 2.0</h4>
              <p className="text-sm text-muted-foreground">This portfolio with liquid glass effects</p>
            </GlassCard>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
