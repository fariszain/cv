"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { ExternalLink, Github, Layers, ArrowUpRight, Filter, Search, Star, Eye, GitFork } from "lucide-react"
import { PageWrapper } from "@/components/page-wrapper"
import { GlassCard } from "@/components/glass-card"
import { MagneticButton } from "@/components/magnetic-button"

const categories = ["All", "Web Apps", "Mobile", "AI/ML", "E-commerce", "SaaS"]

const projects = [
  {
    id: 1,
    title: "Nexus E-Commerce",
    description:
      "Full-stack marketplace with real-time inventory, AI recommendations, and seamless checkout experience.",
    image: "/modern-ecommerce-dashboard-dark-theme.jpg",
    tags: ["Next.js", "Stripe", "PostgreSQL", "Redis"],
    category: "E-commerce",
    stats: { stars: 234, views: "12.5k", forks: 45 },
    featured: true,
    gradient: "from-cyan/20 to-purple/20",
  },
  {
    id: 2,
    title: "AI Analytics Dashboard",
    description: "Real-time analytics platform with machine learning predictions and interactive data visualizations.",
    image: "/ai-analytics-dashboard-dark-theme-neon.jpg",
    tags: ["React", "Python", "TensorFlow", "D3.js"],
    category: "AI/ML",
    stats: { stars: 189, views: "8.2k", forks: 32 },
    featured: true,
    gradient: "from-purple/20 to-pink-500/20",
  },
  {
    id: 3,
    title: "CloudSync SaaS",
    description: "Multi-tenant cloud platform with real-time collaboration, file sharing, and team management.",
    image: "/saas-dashboard-cloud-sync-dark-theme.jpg",
    tags: ["TypeScript", "Prisma", "AWS", "Socket.io"],
    category: "SaaS",
    stats: { stars: 156, views: "6.8k", forks: 28 },
    featured: false,
    gradient: "from-emerald-500/20 to-cyan/20",
  },
  {
    id: 4,
    title: "FinTrack Mobile",
    description: "Personal finance tracker with budgeting, expense analytics, and investment portfolio management.",
    image: "/finance-app-mobile-dark-theme.jpg",
    tags: ["React Native", "Firebase", "Charts", "Auth"],
    category: "Mobile",
    stats: { stars: 98, views: "4.2k", forks: 15 },
    featured: false,
    gradient: "from-amber-500/20 to-orange-500/20",
  },
  {
    id: 5,
    title: "DevFlow",
    description: "Developer productivity tool with code snippets, project templates, and workflow automation.",
    image: "/developer-tools-dashboard-dark-theme.jpg",
    tags: ["Electron", "Node.js", "Monaco", "Git"],
    category: "Web Apps",
    stats: { stars: 312, views: "15.3k", forks: 67 },
    featured: true,
    gradient: "from-blue-500/20 to-indigo-500/20",
  },
  {
    id: 6,
    title: "HealthHub",
    description: "Healthcare management platform with appointment scheduling, patient records, and telemedicine.",
    image: "/healthcare-app-dashboard-dark-theme.jpg",
    tags: ["Next.js", "HIPAA", "WebRTC", "MongoDB"],
    category: "Web Apps",
    stats: { stars: 145, views: "7.1k", forks: 23 },
    featured: false,
    gradient: "from-rose-500/20 to-red-500/20",
  },
]

export default function ProjectsPage() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [activeCategory, setActiveCategory] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  const filteredProjects = projects.filter((project) => {
    const matchesCategory = activeCategory === "All" || project.category === activeCategory
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <PageWrapper activeSection="projects">
      <section ref={ref} className="px-4 py-12 min-h-screen">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="text-center mb-12"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6"
            >
              <Layers className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary font-medium">Portfolio Showcase</span>
            </motion.div>
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
                My Projects
              </span>
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto text-lg">
              A collection of my best work showcasing full-stack development, UI/UX design, and innovative solutions.
            </p>
          </motion.div>

          {/* Search & Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="mb-10"
          >
            <GlassCard className="p-4 md:p-6">
              <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                {/* Search */}
                <div className="relative w-full md:w-80">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search projects..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 rounded-xl bg-background/50 border border-border focus:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  />
                </div>

                {/* Categories */}
                <div className="flex items-center gap-2 flex-wrap justify-center">
                  <Filter className="w-4 h-4 text-muted-foreground hidden md:block" />
                  {categories.map((category) => (
                    <MagneticButton key={category}>
                      <motion.button
                        onClick={() => setActiveCategory(category)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                          activeCategory === category
                            ? "bg-primary text-primary-foreground"
                            : "bg-background/50 text-muted-foreground hover:text-foreground border border-border hover:border-primary/50"
                        }`}
                      >
                        {category}
                      </motion.button>
                    </MagneticButton>
                  ))}
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Projects Grid */}
          <motion.div
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
            }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredProjects.map((project, i) => (
              <motion.div
                key={project.id}
                variants={{
                  hidden: { opacity: 0, y: 50, scale: 0.9 },
                  visible: { opacity: 1, y: 0, scale: 1 },
                }}
                onMouseEnter={() => setHoveredId(project.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={project.featured && i === 0 ? "md:col-span-2 lg:col-span-2" : ""}
              >
                <GlassCard className="h-full group overflow-hidden">
                  {/* Image */}
                  <div className={`relative overflow-hidden ${project.featured && i === 0 ? "h-72" : "h-48"}`}>
                    <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient}`} />
                    <img
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-60" />

                    {/* Featured Badge */}
                    {project.featured && (
                      <motion.div
                        initial={{ x: -100 }}
                        animate={{ x: 0 }}
                        className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/20 backdrop-blur-xl border border-primary/30"
                      >
                        <Star className="w-3 h-3 text-primary fill-primary" />
                        <span className="text-xs text-primary font-medium">Featured</span>
                      </motion.div>
                    )}

                    {/* Hover Actions */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: hoveredId === project.id ? 1 : 0 }}
                      className="absolute top-4 right-4 flex gap-2"
                    >
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-2.5 rounded-xl bg-background/80 backdrop-blur-xl border border-border hover:border-primary/50 transition-colors"
                      >
                        <Github className="w-4 h-4" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-2.5 rounded-xl bg-primary text-primary-foreground"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </motion.button>
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{project.title}</h3>
                      <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                    </div>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{project.description}</p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-lg bg-background/50 border border-border text-xs font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Stats */}
                    <div className="flex items-center gap-4 pt-4 border-t border-border/50">
                      <div className="flex items-center gap-1.5 text-muted-foreground text-xs">
                        <Star className="w-3.5 h-3.5" />
                        <span>{project.stats.stars}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-muted-foreground text-xs">
                        <Eye className="w-3.5 h-3.5" />
                        <span>{project.stats.views}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-muted-foreground text-xs">
                        <GitFork className="w-3.5 h-3.5" />
                        <span>{project.stats.forks}</span>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>

          {/* Empty State */}
          {filteredProjects.length === 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
              <GlassCard className="inline-block p-12">
                <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">No projects found</h3>
                <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
              </GlassCard>
            </motion.div>
          )}
        </div>
      </section>
    </PageWrapper>
  )
}
