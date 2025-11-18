'use client'

import { motion } from 'framer-motion'

export default function XPBar({ stats }) {
  const xpPercent = (stats.currentXP / stats.totalXPForLevel) * 100

  return (
    <motion.div
      className="hologram-panel p-6 rounded-xl"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex justify-between mb-3">
        <span className="font-mono font-bold">EXPERIENCE LEVEL</span>
        <span className="text-primary glow-primary font-mono">
          {stats.currentXP.toLocaleString()} / {stats.totalXPForLevel.toLocaleString()}
        </span>
      </div>
      
      <div className="relative h-6 bg-card border border-primary/30 rounded-lg overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-primary via-secondary to-accent glow-primary"
          initial={{ width: 0 }}
          animate={{ width: `${xpPercent}%` }}
          transition={{ duration: 1.5, delay: 0.3 }}
        />
        <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-foreground mix-blend-lighten">
          {Math.round(xpPercent)}%
        </div>
      </div>
    </motion.div>
  )
}
