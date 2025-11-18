'use client'

import { motion } from 'framer-motion'

export default function LeaderboardStats({ players }) {
  const topPlayer = players[0]
  const avgXP = Math.round(players.reduce((sum, p) => sum + p.xp, 0) / players.length)
  const totalXP = players.reduce((sum, p) => sum + p.xp, 0)

  const stats = [
    { label: 'TOTAL PLAYERS', value: players.length, icon: '👥' },
    { label: 'TOTAL XP', value: (totalXP / 1000).toFixed(0) + 'K', icon: '✦' },
    { label: 'AVG LEVEL', value: Math.round(players.reduce((sum, p) => sum + p.level, 0) / players.length), icon: '⚡' },
    { label: 'TOP PLAYER', value: topPlayer.name, icon: '★' },
  ]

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
      className="space-y-4"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {stats.map((stat, idx) => (
        <motion.div
          key={idx}
          className="hologram-panel p-6 rounded-xl"
          variants={itemVariants}
        >
          <div className="text-2xl mb-2">{stat.icon}</div>
          <div className="text-xs text-muted-foreground font-mono mb-1">{stat.label}</div>
          <div className="text-2xl font-bold text-primary">{stat.value}</div>
        </motion.div>
      ))}
    </motion.div>
  )
}
