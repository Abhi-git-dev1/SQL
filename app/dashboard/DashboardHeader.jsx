'use client'

import { motion } from 'framer-motion'

export default function DashboardHeader() {
  const stats = [
    { icon: '★', label: 'Level', value: 24 },
    { icon: '⚡', label: 'XP', value: '12,540' },
    { icon: '🪙', label: 'Coins', value: '1,235' },
    { icon: '🔥', label: 'Streak', value: '7 days' },
    { icon: '♦', label: 'Rank', value: 'Master' },
  ]

  return (
    <motion.div
      className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      {stats.map((stat, idx) => (
        <motion.div
          key={idx}
          className="hologram-panel p-3 md:p-4 text-center"
          whileHover={{ scale: 1.05 }}
        >
          <div className="text-xl md:text-2xl font-bold text-primary shadow-[0_0_25px_rgba(152,58,235,0.8)]">
            {stat.icon}
          </div>
          <div className="text-xs md:text-sm text-muted-foreground font-mono mt-2">
            {stat.label}
          </div>
          <div className="text-sm md:text-base font-bold text-foreground mt-1 truncate">
            {stat.value}
          </div>
        </motion.div>
      ))}
    </motion.div>
  )
}
