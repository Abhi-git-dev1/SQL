'use client'

import { motion } from 'framer-motion'

export default function XPBar() {
  const currentXP = 2400
  const maxXP = 5000
  const percentage = (currentXP / maxXP) * 100

  return (
    <motion.div
      className="w-full"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-primary shadow-[0_0_25px_rgba(152,58,235,0.8)] font-mono">
          EXPERIENCE POINTS
        </span>
        <span className="text-secondary text-sm font-mono">
          {currentXP.toLocaleString()} / {maxXP.toLocaleString()}
        </span>
      </div>
      <div className="relative h-3 bg-primary/20 rounded-full overflow-hidden border border-primary/50">
        <motion.div
          className="h-full bg-gradient-to-r from-primary via-secondary to-accent shadow-[0_0_25px_rgba(152,58,235,0.8)]"
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        />
      </div>
    </motion.div>
  )
}
