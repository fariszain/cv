"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Send, MapPin, Mail, Phone } from "lucide-react"
import { GlassCard } from "./glass-card"
import { MagneticButton } from "./magnetic-button"

export function ContactSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [formState, setFormState] = useState({ name: "", email: "", message: "" })

  const contactInfo = [
    { icon: MapPin, label: "Location", value: "San Francisco, CA" },
    { icon: Mail, label: "Email", value: "hello@alexchen.dev" },
    { icon: Phone, label: "Phone", value: "+1 (555) 123-4567" },
  ]

  return (
    <section ref={ref} className="px-4 py-20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan to-purple bg-clip-text text-transparent">
              Let&apos;s Connect
            </span>
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Have a project in mind? I&apos;d love to hear about it. Let&apos;s create something amazing together.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            <GlassCard className="p-6 md:p-8">
              <form className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Name</label>
                    <input
                      type="text"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-background/50 border border-border focus:border-cyan/50 focus:outline-none focus:ring-1 focus:ring-cyan/50 transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Email</label>
                    <input
                      type="email"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-background/50 border border-border focus:border-cyan/50 focus:outline-none focus:ring-1 focus:ring-cyan/50 transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Message</label>
                  <textarea
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl bg-background/50 border border-border focus:border-cyan/50 focus:outline-none focus:ring-1 focus:ring-cyan/50 transition-colors resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>
                <MagneticButton>
                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan to-purple text-primary-foreground font-medium flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                  >
                    <Send className="w-4 h-4" />
                    Send Message
                  </button>
                </MagneticButton>
              </form>
            </GlassCard>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="space-y-6"
          >
            {contactInfo.map((info, i) => (
              <motion.div
                key={info.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.1 }}
              >
                <GlassCard className="p-6 flex items-center gap-4 group cursor-pointer">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-cyan/10 to-purple/10 group-hover:from-cyan/20 group-hover:to-purple/20 transition-colors">
                    <info.icon className="w-6 h-6 text-cyan" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{info.label}</p>
                    <p className="font-medium">{info.value}</p>
                  </div>
                </GlassCard>
              </motion.div>
            ))}

            {/* Map placeholder */}
            <GlassCard className="aspect-video overflow-hidden">
              <img
                src="/dark-theme-map-san-francisco.jpg"
                alt="Location map"
                className="w-full h-full object-cover opacity-50"
              />
            </GlassCard>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-20 pt-8 border-t border-border text-center text-sm text-muted-foreground"
        >
          <p>© 2025 Alex Chen. Built with Next.js & Framer Motion.</p>
        </motion.footer>
      </div>
    </section>
  )
}
