"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Play, Pause, SkipForward, SkipBack, Music, X } from "lucide-react"

export function MusicPlayer() {
  const [isOpen, setIsOpen] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(35)

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="w-72 rounded-2xl bg-card/80 backdrop-blur-2xl border border-border overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="flex items-center gap-2">
                <Music className="w-4 h-4 text-cyan" />
                <span className="text-sm font-medium">Now Playing</span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-full hover:bg-background/50 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Content */}
            <div className="p-4">
              {/* Album art and info */}
              <div className="flex gap-4 mb-4">
                <div className="w-16 h-16 rounded-xl overflow-hidden bg-gradient-to-br from-cyan/20 to-purple/20 flex items-center justify-center">
                  <Music className="w-8 h-8 text-muted-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium truncate">Ambient Dreams</h4>
                  <p className="text-sm text-muted-foreground truncate">Lo-Fi Beats</p>
                </div>
              </div>

              {/* Visualizer */}
              <div className="flex items-end justify-center gap-1 h-12 mb-4">
                {[...Array(16)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-1.5 rounded-full bg-gradient-to-t from-cyan to-purple"
                    animate={
                      isPlaying
                        ? {
                            height: ["20%", `${Math.random() * 80 + 20}%`, "20%"],
                          }
                        : { height: "20%" }
                    }
                    transition={{
                      duration: 0.5,
                      repeat: Number.POSITIVE_INFINITY,
                      delay: i * 0.05,
                      ease: "easeInOut",
                    }}
                  />
                ))}
              </div>

              {/* Progress bar with liquid fill */}
              <div
                className="relative h-2 rounded-full bg-background/50 mb-4 cursor-pointer group"
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect()
                  const newProgress = ((e.clientX - rect.left) / rect.width) * 100
                  setProgress(newProgress)
                }}
              >
                <motion.div
                  className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-cyan to-purple"
                  style={{ width: `${progress}%` }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
                <motion.div
                  className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-foreground opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ left: `calc(${progress}% - 6px)` }}
                />
              </div>

              {/* Controls */}
              <div className="flex items-center justify-center gap-4">
                <button className="p-2 rounded-full hover:bg-background/50 transition-colors">
                  <SkipBack className="w-4 h-4" />
                </button>
                <motion.button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="p-3 rounded-full bg-gradient-to-r from-cyan to-purple"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {isPlaying ? (
                    <Pause className="w-5 h-5 text-background" />
                  ) : (
                    <Play className="w-5 h-5 text-background ml-0.5" />
                  )}
                </motion.button>
                <button className="p-2 rounded-full hover:bg-background/50 transition-colors">
                  <SkipForward className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.button
            onClick={() => setIsOpen(true)}
            className="p-4 rounded-full bg-card/80 backdrop-blur-2xl border border-border hover:border-cyan/50 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <Music className="w-5 h-5 text-cyan" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}
