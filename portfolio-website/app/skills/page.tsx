"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Wrench, Sparkles, Layers, Server, Palette, Smartphone, Cloud, Brain, ChevronRight } from "lucide-react"
import { PageWrapper } from "@/components/page-wrapper"
import { GlassCard } from "@/components/glass-card"
import { LiquidSkillBar } from "@/components/liquid-skill-bar"

const skillCategories = [
  {
    id: "frontend",
    title: "Frontend Development",
    icon: Palette,
    color: "#00d4ff",
    skills: [
      { name: "React / Next.js", level: 95, color: "#00d4ff" },
      { name: "TypeScript", level: 92, color: "#3178c6" },
      { name: "Tailwind CSS", level: 90, color: "#06b6d4" },
      { name: "Framer Motion", level: 88, color: "#ff0055" },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    icon: Server,
    color: "#a855f7",
    skills: [
      { name: "Node.js", level: 90, color: "#68a063" },
      { name: "Python", level: 85, color: "#3776ab" },
      { name: "PostgreSQL", level: 88, color: "#336791" },
      { name: "GraphQL", level: 82, color: "#e535ab" },
    ],
  },
  {
    id: "mobile",
    title: "Mobile Development",
    icon: Smartphone,
    color: "#10b981",
    skills: [
      { name: "React Native", level: 88, color: "#61dafb" },
      { name: "Flutter", level: 75, color: "#02569b" },
      { name: "Swift", level: 70, color: "#fa7343" },
      { name: "Kotlin", level: 68, color: "#7f52ff" },
    ],
  },
  {
    id: "devops",
    title: "DevOps & Cloud",
    icon: Cloud,
    color: "#f59e0b",
    skills: [
      { name: "AWS", level: 85, color: "#ff9900" },
      { name: "Docker", level: 88, color: "#2496ed" },
      { name: "Kubernetes", level: 75, color: "#326ce5" },
      { name: "CI/CD", level: 90, color: "#40b5a4" },
    ],
  },
]

const tools = [
  { name: "VS Code", icon: "💻", category: "Editor" },
  { name: "Figma", icon: "🎨", category: "Design" },
  { name: "GitHub", icon: "🐙", category: "Version Control" },
  { name: "Vercel", icon: "▲", category: "Deployment" },
  { name: "Postman", icon: "📮", category: "API Testing" },
  { name: "Notion", icon: "📝", category: "Productivity" },
  { name: "Slack", icon: "💬", category: "Communication" },
  { name: "Linear", icon: "📊", category: "Project Management" },
]

const certifications = [
  { name: "AWS Solutions Architect", issuer: "Amazon", year: "2024" },
  { name: "Google Cloud Professional", issuer: "Google", year: "2023" },
  { name: "Meta Frontend Developer", issuer: "Meta", year: "2023" },
]

export default function SkillsPage() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [activeCategory, setActiveCategory] = useState("frontend")

  const currentCategory = skillCategories.find((c) => c.id === activeCategory)

  return (
    <PageWrapper activeSection="skills">
      <section ref={ref} className="px-4 py-12 min-h-screen">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6"
            >
              <Wrench className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary font-medium">Technical Expertise</span>
            </motion.div>
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                Skills & Tools
              </span>
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto text-lg">
              A comprehensive overview of my technical skills, tools, and certifications.
            </p>
          </motion.div>

          {/* Skill Categories Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="mb-12"
          >
            <GlassCard className="p-4">
              <div className="flex flex-wrap justify-center gap-3">
                {skillCategories.map((category) => (
                  <motion.button
                    key={category.id}
                    onClick={() => setActiveCategory(category.id)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium transition-all ${
                      activeCategory === category.id
                        ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                        : "bg-background/50 text-muted-foreground hover:text-foreground border border-border hover:border-primary/30"
                    }`}
                  >
                    <category.icon className="w-4 h-4" />
                    {category.title}
                  </motion.button>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* Skills Display */}
          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            {/* Skills List */}
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              <GlassCard className="p-6 md:p-8 h-full">
                <div className="flex items-center gap-3 mb-8">
                  {currentCategory && (
                    <>
                      <div
                        className="p-2 rounded-xl"
                        style={{
                          backgroundColor: `${currentCategory.color}20`,
                          borderColor: `${currentCategory.color}30`,
                        }}
                      >
                        <currentCategory.icon className="w-6 h-6" style={{ color: currentCategory.color }} />
                      </div>
                      <h3 className="text-2xl font-bold">{currentCategory.title}</h3>
                    </>
                  )}
                </div>
                <div className="space-y-6">
                  {currentCategory?.skills.map((skill, i) => (
                    <LiquidSkillBar key={skill.name} skill={skill} delay={i * 0.1} />
                  ))}
                </div>
              </GlassCard>
            </motion.div>

            {/* Skill Visualization */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3 }}
            >
              <GlassCard className="p-6 md:p-8 h-full">
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-2 rounded-xl bg-accent/10 border border-accent/20">
                    <Brain className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="text-2xl font-bold">Skill Overview</h3>
                </div>

                {/* Radar-like visualization */}
                <div className="relative aspect-square max-w-sm mx-auto">
                  {/* Circles */}
                  {[100, 75, 50, 25].map((size) => (
                    <div
                      key={size}
                      className="absolute inset-0 m-auto rounded-full border border-border/30"
                      style={{ width: `${size}%`, height: `${size}%` }}
                    />
                  ))}

                  {/* Category dots */}
                  {skillCategories.map((category, i) => {
                    const angle = (i * 360) / skillCategories.length - 90
                    const avgLevel = category.skills.reduce((a, b) => a + b.level, 0) / category.skills.length
                    const radius = (avgLevel / 100) * 45
                    const x = 50 + radius * Math.cos((angle * Math.PI) / 180)
                    const y = 50 + radius * Math.sin((angle * Math.PI) / 180)

                    return (
                      <motion.div
                        key={category.id}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.5 + i * 0.1, type: "spring" }}
                        className="absolute w-12 h-12 -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                        style={{ left: `${x}%`, top: `${y}%` }}
                        onClick={() => setActiveCategory(category.id)}
                      >
                        <motion.div
                          whileHover={{ scale: 1.2 }}
                          className={`w-full h-full rounded-xl flex items-center justify-center transition-all ${
                            activeCategory === category.id
                              ? "bg-primary shadow-lg shadow-primary/30"
                              : "bg-background/80 border border-border"
                          }`}
                        >
                          <category.icon
                            className="w-5 h-5"
                            style={{
                              color: activeCategory === category.id ? "var(--primary-foreground)" : category.color,
                            }}
                          />
                        </motion.div>
                      </motion.div>
                    )
                  })}

                  {/* Center label */}
                  <div className="absolute inset-0 m-auto w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30 flex items-center justify-center">
                    <span className="text-2xl font-bold text-primary">
                      {currentCategory &&
                        Math.round(
                          currentCategory.skills.reduce((a, b) => a + b.level, 0) / currentCategory.skills.length,
                        )}
                      %
                    </span>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          </div>

          {/* Tools & Certifications */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Tools */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
            >
              <GlassCard className="p-6 md:p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-xl bg-primary/10 border border-primary/20">
                    <Layers className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold">Tools I Use</h3>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {tools.map((tool, i) => (
                    <motion.div
                      key={tool.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 0.5 + i * 0.05 }}
                      whileHover={{ y: -5, scale: 1.05 }}
                      className="p-3 rounded-xl bg-background/50 border border-border hover:border-primary/30 text-center cursor-pointer transition-all"
                    >
                      <div className="text-2xl mb-1">{tool.icon}</div>
                      <div className="text-xs font-medium truncate">{tool.name}</div>
                    </motion.div>
                  ))}
                </div>
              </GlassCard>
            </motion.div>

            {/* Certifications */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 }}
            >
              <GlassCard className="p-6 md:p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-xl bg-accent/10 border border-accent/20">
                    <Sparkles className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="text-xl font-bold">Certifications</h3>
                </div>
                <div className="space-y-4">
                  {certifications.map((cert, i) => (
                    <motion.div
                      key={cert.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.6 + i * 0.1 }}
                      whileHover={{ x: 5 }}
                      className="flex items-center justify-between p-4 rounded-xl bg-background/50 border border-border hover:border-primary/30 cursor-pointer transition-all"
                    >
                      <div>
                        <div className="font-medium">{cert.name}</div>
                        <div className="text-sm text-muted-foreground">{cert.issuer}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-primary">{cert.year}</span>
                        <ChevronRight className="w-4 h-4 text-muted-foreground" />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </section>
    </PageWrapper>
  )
}
