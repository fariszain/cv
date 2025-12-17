"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import {
  Sparkles,
  Code,
  Palette,
  Smartphone,
  Globe,
  Zap,
  Database,
  Cloud,
  ArrowRight,
  Check,
  Star,
  MessageSquare,
} from "lucide-react"
import { PageWrapper } from "@/components/page-wrapper"
import { GlassCard } from "@/components/glass-card"
import { MagneticButton } from "@/components/magnetic-button"

const services = [
  {
    id: "web",
    icon: Globe,
    title: "Web Development",
    description: "Building fast, responsive, and SEO-optimized websites and web applications.",
    features: ["Next.js / React Apps", "E-commerce Solutions", "Custom CMS", "API Integration"],
    price: "From $5,000",
    popular: true,
    color: "#00d4ff",
  },
  {
    id: "mobile",
    icon: Smartphone,
    title: "Mobile Development",
    description: "Native and cross-platform mobile applications for iOS and Android.",
    features: ["React Native Apps", "Flutter Development", "App Store Optimization", "Push Notifications"],
    price: "From $8,000",
    popular: false,
    color: "#a855f7",
  },
  {
    id: "design",
    icon: Palette,
    title: "UI/UX Design",
    description: "Creating beautiful, intuitive interfaces that users love.",
    features: ["User Research", "Wireframing", "Prototyping", "Design Systems"],
    price: "From $3,000",
    popular: false,
    color: "#f59e0b",
  },
  {
    id: "backend",
    icon: Database,
    title: "Backend Development",
    description: "Scalable server-side solutions and database architecture.",
    features: ["API Development", "Database Design", "Authentication", "Cloud Integration"],
    price: "From $4,000",
    popular: false,
    color: "#10b981",
  },
  {
    id: "devops",
    icon: Cloud,
    title: "DevOps & Cloud",
    description: "Infrastructure setup, deployment automation, and cloud services.",
    features: ["AWS / GCP Setup", "CI/CD Pipelines", "Docker & K8s", "Monitoring"],
    price: "From $3,500",
    popular: false,
    color: "#ef4444",
  },
  {
    id: "consulting",
    icon: Zap,
    title: "Tech Consulting",
    description: "Strategic guidance for your technology decisions and architecture.",
    features: ["Architecture Review", "Code Audit", "Team Mentoring", "Tech Strategy"],
    price: "From $200/hr",
    popular: false,
    color: "#8b5cf6",
  },
]

const process = [
  { step: 1, title: "Discovery", description: "Understanding your needs and goals" },
  { step: 2, title: "Planning", description: "Creating detailed project roadmap" },
  { step: 3, title: "Development", description: "Building with best practices" },
  { step: 4, title: "Launch", description: "Deployment and ongoing support" },
]

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CEO, TechStart",
    content: "Alex delivered beyond our expectations. The attention to detail and technical expertise was outstanding.",
    avatar: "/professional-woman-portrait.png",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Founder, AppVentures",
    content: "Working with Alex was a game-changer for our startup. Highly recommend for any development project.",
    avatar: "/professional-man-portrait.png",
    rating: 5,
  },
  {
    name: "Emily Davis",
    role: "CTO, DigitalCorp",
    content: "Exceptional quality and communication throughout the project. Would definitely work together again.",
    avatar: "/professional-woman-portrait-business.png",
    rating: 5,
  },
]

export default function ServicesPage() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [hoveredService, setHoveredService] = useState<string | null>(null)

  return (
    <PageWrapper activeSection="services">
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
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary font-medium">What I Offer</span>
            </motion.div>
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                Services
              </span>
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto text-lg">
              End-to-end development services to bring your digital vision to life.
            </p>
          </motion.div>

          {/* Services Grid */}
          <motion.div
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
            }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20"
          >
            {services.map((service) => (
              <motion.div
                key={service.id}
                variants={{
                  hidden: { opacity: 0, y: 40, scale: 0.95 },
                  visible: { opacity: 1, y: 0, scale: 1 },
                }}
                onMouseEnter={() => setHoveredService(service.id)}
                onMouseLeave={() => setHoveredService(null)}
              >
                <GlassCard
                  className={`relative h-full p-6 transition-all duration-300 ${
                    hoveredService === service.id ? "border-primary/50" : ""
                  } ${service.popular ? "ring-2 ring-primary/30" : ""}`}
                >
                  {/* Popular badge */}
                  {service.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-medium">
                      Most Popular
                    </div>
                  )}

                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="w-14 h-14 rounded-2xl mb-4 flex items-center justify-center"
                    style={{ backgroundColor: `${service.color}15`, borderColor: `${service.color}30` }}
                  >
                    <service.icon className="w-7 h-7" style={{ color: service.color }} />
                  </motion.div>

                  {/* Content */}
                  <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{service.description}</p>

                  {/* Features */}
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm">
                        <Check className="w-4 h-4 text-primary flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Price & CTA */}
                  <div className="flex items-center justify-between pt-4 border-t border-border/50">
                    <span className="text-lg font-bold" style={{ color: service.color }}>
                      {service.price}
                    </span>
                    <MagneticButton>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                      >
                        Learn More
                        <ArrowRight className="w-4 h-4" />
                      </motion.button>
                    </MagneticButton>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>

          {/* Process */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="mb-20"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-2">
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  My Process
                </span>
              </h2>
              <p className="text-muted-foreground">How I turn ideas into reality</p>
            </div>

            <GlassCard className="p-8">
              <div className="grid md:grid-cols-4 gap-6">
                {process.map((step, i) => (
                  <motion.div
                    key={step.step}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    className="relative text-center"
                  >
                    {/* Connector line */}
                    {i < process.length - 1 && (
                      <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-px bg-gradient-to-r from-primary/50 to-transparent" />
                    )}

                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-4"
                    >
                      <span className="text-2xl font-bold text-primary">{step.step}</span>
                    </motion.div>
                    <h3 className="font-bold mb-1">{step.title}</h3>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* Testimonials */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5 }}
            className="mb-20"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-2">
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Client Testimonials
                </span>
              </h2>
              <p className="text-muted-foreground">What my clients say about working with me</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {testimonials.map((testimonial, i) => (
                <motion.div
                  key={testimonial.name}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.6 + i * 0.1 }}
                >
                  <GlassCard className="p-6 h-full">
                    {/* Stars */}
                    <div className="flex gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, j) => (
                        <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />
                      ))}
                    </div>

                    <p className="text-muted-foreground mb-6 italic">"{testimonial.content}"</p>

                    <div className="flex items-center gap-3">
                      <img
                        src={testimonial.avatar || "/placeholder.svg"}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div>
                        <div className="font-semibold">{testimonial.name}</div>
                        <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.7 }}
          >
            <GlassCard className="p-8 md:p-12 text-center bg-gradient-to-br from-primary/5 to-accent/5">
              <h2 className="text-2xl md:text-4xl font-bold mb-4">Ready to Start Your Project?</h2>
              <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
                Let{"'"}s discuss how I can help bring your vision to life. Get in touch for a free consultation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <MagneticButton>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center gap-2 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-medium"
                  >
                    <MessageSquare className="w-5 h-5" />
                    Get in Touch
                  </motion.button>
                </MagneticButton>
                <MagneticButton>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center gap-2 px-8 py-4 rounded-xl bg-background/50 border border-border hover:border-primary/50 font-medium transition-colors"
                  >
                    <Code className="w-5 h-5" />
                    View Portfolio
                  </motion.button>
                </MagneticButton>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </section>
    </PageWrapper>
  )
}
