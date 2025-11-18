'use client'

import { motion } from 'framer-motion'
import { Zap } from 'lucide-react'

export default function XPBar() {
  const xp = 4850
  const xpMax = 5000
  const percentage = (xp / xpMax) * 100

  return (
    <motion.div
      className="hologram-panel rounded-lg p-4 border-2"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.1 }}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-primary" />
          <span className="font-mono text-sm font-bold text-foreground">EXPERIENCE POINTS</span>
        </div>
        <span className="text-sm font-mono text-secondary">{xp}/{xpMax}</span>
      </div>

      <div className="relative w-full h-2 bg-card rounded-full overflow-hidden border border-primary/30">
        <motion.div
          className="h-full bg-gradient-to-r from-primary to-secondary glow-primary"
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        />
      </div>

      <p className="text-xs text-muted-foreground font-mono mt-2">
        {xpMax - xp} XP to next level
      </p>
    </motion.div>
  )
}
