'use client'

import { motion } from 'framer-motion'

export default function DashboardHeader({ stats }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <motion.div
      className="hologram-panel p-6 rounded-xl"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { label: 'LEVEL', value: stats.level, icon: '⚡' },
          { label: 'TOTAL XP', value: stats.totalXP, icon: '✦' },
          { label: 'COINS', value: stats.coins, icon: '◆' },
          { label: 'STREAK', value: `${stats.streak}d`, icon: '🔥' },
          { label: 'RANK', value: '42', icon: '★' },
        ].map((stat, idx) => (
          <motion.div
            key={idx}
            className="text-center py-3 min-h-max"
            variants={itemVariants}
          >
            <div className="text-xs md:text-sm text-muted-foreground font-mono mb-2 truncate">{stat.label}</div>
            <div className="text-xl md:text-2xl font-bold text-primary glow-primary">{stat.icon}</div>
            <div className="text-base md:text-lg font-bold mt-2 truncate">{stat.value}</div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
