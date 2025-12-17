"use client"

import { motion, useInView, useScroll, useTransform } from "framer-motion"
import { useRef, useState } from "react"
import {
  Briefcase,
  Building,
  Calendar,
  MapPin,
  ExternalLink,
  ChevronDown,
  Award,
  Users,
  TrendingUp,
} from "lucide-react"
import { PageWrapper } from "@/components/page-wrapper"
import { GlassCard } from "@/components/glass-card"
import { MagneticButton } from "@/components/magnetic-button"

const experiences = [
  {
    id: 1,
    role: "Lead Software Engineer",
    company: "TechCorp Inc.",
    location: "San Francisco, CA",
    period: "2022 - Present",
    type: "Full-time",
    description:
      "Leading a team of 8 engineers to build next-generation SaaS products. Architected microservices infrastructure serving 2M+ daily users.",
    achievements: [
      "Reduced system latency by 60% through infrastructure optimization",
      "Led migration to Kubernetes, improving deployment frequency by 10x",
      "Mentored 5 junior developers to mid-level positions",
    ],
    technologies: ["React", "Node.js", "AWS", "Kubernetes", "PostgreSQL"],
    logo: "/client-logo-2.png",
    color: "#00d4ff",
  },
  {
    id: 2,
    role: "Senior Full Stack Developer",
    company: "StartupXYZ",
    location: "New York, NY",
    period: "2020 - 2022",
    type: "Full-time",
    description:
      "Built scalable web applications from concept to production. Worked directly with founders to shape product direction.",
    achievements: [
      "Developed core platform features used by 500k+ users",
      "Implemented real-time collaboration features using WebSockets",
      "Established CI/CD pipelines reducing deployment time by 75%",
    ],
    technologies: ["Next.js", "TypeScript", "GraphQL", "MongoDB", "Redis"],
    logo: "/startup-logo-modern.jpg",
    color: "#a855f7",
  },
  {
    id: 3,
    role: "Full Stack Developer",
    company: "Digital Agency Co.",
    location: "Los Angeles, CA",
    period: "2018 - 2020",
    type: "Full-time",
    description:
      "Delivered 50+ client projects across e-commerce, fintech, and healthcare industries. Focused on creating pixel-perfect responsive designs.",
    achievements: [
      "Completed 50+ projects with 98% client satisfaction rate",
      "Built custom CMS used across 30+ client websites",
      "Introduced automated testing, reducing bug reports by 40%",
    ],
    technologies: ["React", "Vue.js", "PHP", "MySQL", "Shopify"],
    logo: "/digital-agency-logo.png",
    color: "#10b981",
  },
  {
    id: 4,
    role: "Frontend Developer",
    company: "WebStudio",
    location: "Remote",
    period: "2017 - 2018",
    type: "Contract",
    description:
      "Started my professional journey building responsive websites and interactive web applications for various clients.",
    achievements: [
      "Developed 20+ responsive websites from Figma designs",
      "Improved page load times by 50% through optimization",
      "Learned modern JavaScript frameworks on the job",
    ],
    technologies: ["HTML/CSS", "JavaScript", "jQuery", "Bootstrap", "WordPress"],
    logo: "/web-studio-logo-simple.jpg",
    color: "#f59e0b",
  },
]

const stats = [
  { icon: Building, value: "4+", label: "Companies" },
  { icon: Users, value: "15+", label: "Team Members Led" },
  { icon: TrendingUp, value: "3M+", label: "Users Impacted" },
  { icon: Award, value: "98%", label: "Success Rate" },
]

export default function ExperiencePage() {
  const ref = useRef(null)
  const containerRef = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [expandedId, setExpandedId] = useState<number | null>(1)
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] })
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"])

  return (
    <PageWrapper activeSection="experience">
      <section ref={ref} className="px-4 py-12 min-h-screen">
        <div ref={containerRef} className="max-w-5xl mx-auto">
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
              <Briefcase className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary font-medium">Work History</span>
            </motion.div>
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                Experience
              </span>
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto text-lg">
              A journey through my professional career and the impact I{"'"}ve made.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.3 + i * 0.1 }}
              >
                <GlassCard className="p-5 text-center">
                  <stat.icon className="w-6 h-6 text-primary mx-auto mb-2" />
                  <div className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-xs text-muted-foreground">{stat.label}</div>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {/* Animated timeline line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border hidden md:block">
              <motion.div
                className="absolute top-0 left-0 w-full bg-gradient-to-b from-primary via-accent to-primary"
                style={{ height: lineHeight }}
              />
            </div>

            <div className="space-y-8">
              {experiences.map((exp, i) => (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.15 }}
                  className={`relative md:w-1/2 ${i % 2 === 0 ? "md:pr-12 md:ml-0" : "md:pl-12 md:ml-auto"}`}
                >
                  {/* Timeline dot */}
                  <motion.div
                    className="absolute top-8 hidden md:block w-4 h-4 rounded-full border-4 border-background z-10"
                    style={{
                      backgroundColor: exp.color,
                      left: i % 2 === 0 ? "calc(100% + 24px)" : "-32px",
                    }}
                    whileHover={{ scale: 1.5 }}
                  />

                  <GlassCard
                    className={`overflow-hidden transition-all duration-300 ${
                      expandedId === exp.id ? "ring-2 ring-primary/30" : ""
                    }`}
                  >
                    {/* Header */}
                    <div
                      className="p-6 cursor-pointer"
                      onClick={() => setExpandedId(expandedId === exp.id ? null : exp.id)}
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0"
                          style={{ backgroundColor: `${exp.color}20` }}
                        >
                          <img
                            src={exp.logo || "/placeholder.svg"}
                            alt={exp.company}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="text-lg font-bold truncate">{exp.role}</h3>
                            <motion.div
                              animate={{ rotate: expandedId === exp.id ? 180 : 0 }}
                              transition={{ duration: 0.2 }}
                            >
                              <ChevronDown className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                            </motion.div>
                          </div>
                          <div className="flex items-center gap-2 text-sm" style={{ color: exp.color }}>
                            <Building className="w-4 h-4" />
                            {exp.company}
                          </div>
                          <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {exp.period}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              {exp.location}
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-background/50 border border-border">
                              {exp.type}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Expanded content */}
                    <motion.div
                      initial={false}
                      animate={{
                        height: expandedId === exp.id ? "auto" : 0,
                        opacity: expandedId === exp.id ? 1 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-0 border-t border-border/50">
                        <p className="text-muted-foreground text-sm mt-4 mb-4">{exp.description}</p>

                        {/* Achievements */}
                        <div className="mb-4">
                          <h4 className="text-sm font-semibold mb-2">Key Achievements</h4>
                          <ul className="space-y-2">
                            {exp.achievements.map((achievement, j) => (
                              <motion.li
                                key={j}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: j * 0.1 }}
                                className="flex items-start gap-2 text-sm text-muted-foreground"
                              >
                                <div
                                  className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                                  style={{ backgroundColor: exp.color }}
                                />
                                {achievement}
                              </motion.li>
                            ))}
                          </ul>
                        </div>

                        {/* Technologies */}
                        <div className="flex flex-wrap gap-2">
                          {exp.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-3 py-1 text-xs rounded-full bg-background/50 border border-border"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8 }}
            className="text-center mt-16"
          >
            <GlassCard className="inline-block p-8">
              <h3 className="text-xl font-bold mb-2">Interested in working together?</h3>
              <p className="text-muted-foreground mb-6">I{"'"}m always open to discussing new opportunities.</p>
              <MagneticButton>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-medium mx-auto"
                >
                  <ExternalLink className="w-4 h-4" />
                  View Resume
                </motion.button>
              </MagneticButton>
            </GlassCard>
          </motion.div>
        </div>
      </section>
    </PageWrapper>
  )
}
