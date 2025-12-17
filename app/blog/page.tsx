"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { BookOpen, Calendar, Clock, ArrowRight, Search, Tag, TrendingUp, Eye, Heart, MessageCircle } from "lucide-react"
import { PageWrapper } from "@/components/page-wrapper"
import { GlassCard } from "@/components/glass-card"
import { MagneticButton } from "@/components/magnetic-button"

const categories = ["All", "React", "TypeScript", "Design", "Career", "Tutorial"]

const posts = [
  {
    id: 1,
    title: "Building Liquid Glass UI Effects with Framer Motion",
    excerpt: "Learn how to create stunning glassmorphism effects with smooth animations using React and Framer Motion.",
    image: "/glass-ui-design-dark-theme.jpg",
    category: "Design",
    date: "Dec 15, 2024",
    readTime: "8 min read",
    views: "12.5k",
    likes: 342,
    comments: 28,
    featured: true,
    tags: ["Framer Motion", "CSS", "UI/UX"],
  },
  {
    id: 2,
    title: "Mastering TypeScript Generics: A Complete Guide",
    excerpt: "Deep dive into TypeScript generics with practical examples and advanced patterns for type-safe code.",
    image: "/typescript-code-editor-dark.jpg",
    category: "TypeScript",
    date: "Dec 10, 2024",
    readTime: "12 min read",
    views: "8.3k",
    likes: 256,
    comments: 19,
    featured: false,
    tags: ["TypeScript", "Generics", "Best Practices"],
  },
  {
    id: 3,
    title: "React Server Components: The Future of Web Development",
    excerpt: "Explore how React Server Components are changing the way we build performant web applications.",
    image: "/react-server-components-diagram.png",
    category: "React",
    date: "Dec 5, 2024",
    readTime: "10 min read",
    views: "15.2k",
    likes: 489,
    comments: 45,
    featured: true,
    tags: ["React", "Next.js", "Performance"],
  },
  {
    id: 4,
    title: "From Junior to Senior: A Developer's Growth Journey",
    excerpt: "Lessons learned and strategies for accelerating your career growth as a software developer.",
    image: "/career-growth-journey-illustration.jpg",
    category: "Career",
    date: "Nov 28, 2024",
    readTime: "7 min read",
    views: "6.8k",
    likes: 198,
    comments: 32,
    featured: false,
    tags: ["Career", "Growth", "Tips"],
  },
  {
    id: 5,
    title: "Building a Design System from Scratch",
    excerpt: "Step-by-step guide to creating a scalable design system for your React applications.",
    image: "/design-system-components-dark.jpg",
    category: "Tutorial",
    date: "Nov 20, 2024",
    readTime: "15 min read",
    views: "9.1k",
    likes: 312,
    comments: 24,
    featured: false,
    tags: ["Design System", "React", "Tailwind"],
  },
  {
    id: 6,
    title: "Advanced Animation Patterns in React",
    excerpt: "Master complex animation sequences and create delightful user experiences with React.",
    image: "/animation-patterns-ui-dark.jpg",
    category: "React",
    date: "Nov 15, 2024",
    readTime: "11 min read",
    views: "7.4k",
    likes: 267,
    comments: 18,
    featured: false,
    tags: ["Animation", "Framer Motion", "UX"],
  },
]

export default function BlogPage() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [activeCategory, setActiveCategory] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredPosts = posts.filter((post) => {
    const matchesCategory = activeCategory === "All" || post.category === activeCategory
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const featuredPosts = filteredPosts.filter((p) => p.featured)
  const regularPosts = filteredPosts.filter((p) => !p.featured)

  return (
    <PageWrapper activeSection="blog">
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
              <BookOpen className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary font-medium">Blog & Articles</span>
            </motion.div>
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                My Blog
              </span>
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto text-lg">
              Thoughts, tutorials, and insights about web development and design.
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
                    placeholder="Search articles..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 rounded-xl bg-background/50 border border-border focus:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  />
                </div>

                {/* Categories */}
                <div className="flex items-center gap-2 flex-wrap justify-center">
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

          {/* Featured Posts */}
          {featuredPosts.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="mb-12"
            >
              <div className="flex items-center gap-2 mb-6">
                <TrendingUp className="w-5 h-5 text-primary" />
                <h2 className="text-xl font-bold">Featured Articles</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                {featuredPosts.map((post, i) => (
                  <motion.article
                    key={post.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.4 + i * 0.1 }}
                  >
                    <GlassCard className="overflow-hidden group cursor-pointer h-full">
                      <div className="relative h-56 overflow-hidden">
                        <img
                          src={post.image || "/placeholder.svg"}
                          alt={post.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                        <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-primary/20 backdrop-blur-xl border border-primary/30">
                          <span className="text-xs text-primary font-medium">{post.category}</span>
                        </div>
                      </div>
                      <div className="p-6">
                        <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                          {post.title}
                        </h3>
                        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{post.excerpt}</p>
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <div className="flex items-center gap-4">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {post.date}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {post.readTime}
                            </span>
                          </div>
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </GlassCard>
                  </motion.article>
                ))}
              </div>
            </motion.div>
          )}

          {/* All Posts */}
          <motion.div
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
            }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {regularPosts.map((post) => (
              <motion.article
                key={post.id}
                variants={{
                  hidden: { opacity: 0, y: 30, scale: 0.95 },
                  visible: { opacity: 1, y: 0, scale: 1 },
                }}
              >
                <GlassCard className="overflow-hidden group cursor-pointer h-full flex flex-col">
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={post.image || "/placeholder.svg"}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="px-2.5 py-1 rounded-lg bg-primary/10 text-xs text-primary font-medium">
                        {post.category}
                      </span>
                      <span className="text-xs text-muted-foreground">{post.readTime}</span>
                    </div>
                    <h3 className="font-bold mb-2 group-hover:text-primary transition-colors line-clamp-2 flex-1">
                      {post.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{post.excerpt}</p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {post.tags.slice(0, 2).map((tag) => (
                        <span key={tag} className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Tag className="w-3 h-3" />
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Stats */}
                    <div className="flex items-center justify-between pt-4 border-t border-border/50 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Eye className="w-3 h-3" />
                        {post.views}
                      </span>
                      <span className="flex items-center gap-1">
                        <Heart className="w-3 h-3" />
                        {post.likes}
                      </span>
                      <span className="flex items-center gap-1">
                        <MessageCircle className="w-3 h-3" />
                        {post.comments}
                      </span>
                    </div>
                  </div>
                </GlassCard>
              </motion.article>
            ))}
          </motion.div>

          {/* Newsletter CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6 }}
            className="mt-16"
          >
            <GlassCard className="p-8 md:p-12 text-center">
              <h3 className="text-2xl md:text-3xl font-bold mb-3">
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Subscribe to my Newsletter
                </span>
              </h3>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Get the latest articles, tutorials, and insights delivered straight to your inbox.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-5 py-3 rounded-xl bg-background/50 border border-border focus:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                />
                <MagneticButton>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-6 py-3 rounded-xl bg-primary text-primary-foreground font-medium whitespace-nowrap"
                  >
                    Subscribe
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
