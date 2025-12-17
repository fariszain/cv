"use client"

import { motion, useInView, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { User, MapPin, Calendar, Award, Heart, Coffee, Code, Zap, Sparkles, Download, ArrowRight } from "lucide-react"
import { PageWrapper } from "@/components/page-wrapper"
import { GlassCard } from "@/components/glass-card"
import { MagneticButton } from "@/components/magnetic-button"

const timeline = [
  {
    year: "2024",
    title: "Lead Developer",
    company: "TechCorp",
    description: "Leading a team of 8 developers building next-gen products",
  },
  {
    year: "2022",
    title: "Senior Developer",
    company: "StartupXYZ",
    description: "Architected scalable solutions serving 1M+ users",
  },
  {
    year: "2020",
    title: "Full Stack Developer",
    company: "DigitalAgency",
    description: "Built 50+ client projects across various industries",
  },
  {
    year: "2018",
    title: "Frontend Developer",
    company: "WebStudio",
    description: "Started my professional journey in web development",
  },
]

const stats = [
  { icon: Code, value: "50+", label: "Projects Completed" },
  { icon: Coffee, value: "10k+", label: "Cups of Coffee" },
  { icon: Award, value: "15+", label: "Awards Won" },
  { icon: Heart, value: "100%", label: "Client Satisfaction" },
]

const interests = [
  { icon: "🎮", label: "Gaming" },
  { icon: "📚", label: "Reading" },
  { icon: "🎸", label: "Music" },
  { icon: "✈️", label: "Travel" },
  { icon: "🏋️", label: "Fitness" },
  { icon: "🎨", label: "Design" },
]

export default function AboutPage() {
  const ref = useRef(null)
  const containerRef = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], [100, -100])

  return (
    <PageWrapper activeSection="about">
      <section ref={ref} className="px-4 py-12 min-h-screen">
        <div ref={containerRef} className="max-w-6xl mx-auto">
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
              <User className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary font-medium">Get to Know Me</span>
            </motion.div>
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                About Me
              </span>
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto text-lg">
              Passionate developer crafting digital experiences that make a difference.
            </p>
          </motion.div>

          {/* Hero Card */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="mb-16"
          >
            <GlassCard className="p-0 overflow-hidden">
              <div className="grid lg:grid-cols-2">
                {/* Image Side */}
                <div className="relative h-80 lg:h-auto overflow-hidden">
                  <motion.div style={{ y }} className="absolute inset-0">
                    <img src="/professional-developer-portrait-dark-aesthetic.jpg" alt="Alex Chen" className="w-full h-full object-cover" />
                  </motion.div>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-background lg:bg-gradient-to-t lg:from-background lg:via-transparent lg:to-transparent" />

                  {/* Floating badges */}
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
                    className="absolute top-6 left-6 px-4 py-2 rounded-xl bg-primary/20 backdrop-blur-xl border border-primary/30"
                  >
                    <span className="text-sm font-medium text-primary">6+ Years Experience</span>
                  </motion.div>
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, delay: 0.5 }}
                    className="absolute bottom-6 right-6 px-4 py-2 rounded-xl bg-accent/20 backdrop-blur-xl border border-accent/30"
                  >
                    <span className="text-sm font-medium text-accent">Open to Work</span>
                  </motion.div>
                </div>

                {/* Content Side */}
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <motion.h2
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.3 }}
                    className="text-3xl md:text-4xl font-bold mb-4"
                  >
                    Hi, I{"'"}m Alex Chen
                  </motion.h2>
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.4 }}
                    className="flex flex-wrap gap-4 mb-6 text-sm text-muted-foreground"
                  >
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-primary" />
                      San Francisco, CA
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-primary" />
                      Available Now
                    </span>
                  </motion.div>
                  <motion.p
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.5 }}
                    className="text-muted-foreground mb-6 leading-relaxed"
                  >
                    I{"'"}m a creative technologist with a passion for building beautiful, functional, and user-centric
                    digital experiences. With over 6 years of experience in full-stack development, I specialize in
                    React, Next.js, and modern web technologies.
                  </motion.p>
                  <motion.p
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.6 }}
                    className="text-muted-foreground mb-8 leading-relaxed"
                  >
                    When I{"'"}m not coding, you{"'"}ll find me exploring new technologies, contributing to open-source
                    projects, or sharing knowledge through blog posts and mentorship.
                  </motion.p>
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.7 }}
                    className="flex flex-wrap gap-4"
                  >
                    <MagneticButton>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-medium"
                      >
                        <Download className="w-4 h-4" />
                        Download Resume
                      </motion.button>
                    </MagneticButton>
                    <MagneticButton>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="flex items-center gap-2 px-6 py-3 rounded-xl bg-background/50 border border-border hover:border-primary/50 font-medium transition-colors"
                      >
                        Let{"'"}s Talk
                        <ArrowRight className="w-4 h-4" />
                      </motion.button>
                    </MagneticButton>
                  </motion.div>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.4 + i * 0.1 }}
              >
                <GlassCard className="p-6 text-center group hover:border-primary/30 transition-colors">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="inline-flex p-3 rounded-xl bg-primary/10 border border-primary/20 mb-4"
                  >
                    <stat.icon className="w-6 h-6 text-primary" />
                  </motion.div>
                  <motion.div
                    className="text-3xl md:text-4xl font-bold mb-1 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    {stat.value}
                  </motion.div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>

          {/* Timeline & Interests */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Timeline */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.5 }}
            >
              <GlassCard className="p-6 md:p-8 h-full">
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-2 rounded-xl bg-primary/10 border border-primary/20">
                    <Zap className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold">My Journey</h3>
                </div>
                <div className="relative">
                  {/* Timeline line */}
                  <div className="absolute left-[7px] top-2 bottom-2 w-0.5 bg-gradient-to-b from-primary via-accent to-primary/20" />

                  <div className="space-y-8">
                    {timeline.map((item, i) => (
                      <motion.div
                        key={item.year}
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.6 + i * 0.1 }}
                        className="relative pl-8"
                      >
                        {/* Dot */}
                        <motion.div
                          whileHover={{ scale: 1.5 }}
                          className="absolute left-0 top-1.5 w-4 h-4 rounded-full bg-primary border-4 border-background"
                        />
                        <div className="text-xs text-primary font-medium mb-1">{item.year}</div>
                        <h4 className="font-semibold mb-0.5">{item.title}</h4>
                        <div className="text-sm text-accent mb-1">{item.company}</div>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </GlassCard>
            </motion.div>

            {/* Interests */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.5 }}
            >
              <GlassCard className="p-6 md:p-8 h-full">
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-2 rounded-xl bg-accent/10 border border-accent/20">
                    <Sparkles className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="text-2xl font-bold">Interests & Hobbies</h3>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {interests.map((interest, i) => (
                    <motion.div
                      key={interest.label}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 0.7 + i * 0.05 }}
                      whileHover={{ scale: 1.05, y: -5 }}
                      className="p-4 rounded-xl bg-background/50 border border-border hover:border-primary/30 text-center cursor-pointer transition-colors"
                    >
                      <div className="text-3xl mb-2">{interest.icon}</div>
                      <div className="text-sm font-medium">{interest.label}</div>
                    </motion.div>
                  ))}
                </div>

                {/* Quote */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.9 }}
                  className="mt-8 p-6 rounded-xl bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/10"
                >
                  <p className="text-lg italic text-muted-foreground text-center">
                    {'"'}The best way to predict the future is to create it.{'"'}
                  </p>
                  <p className="text-sm text-primary text-center mt-2">— Peter Drucker</p>
                </motion.div>
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </section>
    </PageWrapper>
  )
}
