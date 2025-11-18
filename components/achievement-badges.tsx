'use client'

import { motion } from 'framer-motion'
import { Trophy, Star, Zap, Database } from 'lucide-react'

export default function AchievementBadges() {
  const badges = [
    { id: 1, icon: Trophy, label: 'First Mission', color: 'text-yellow-400' },
    { id: 2, icon: Star, label: '100% Accuracy', color: 'text-cyan-400' },
    { id: 3, icon: Zap, label: 'Speed Demon', color: 'text-purple-400' },
    { id: 4, icon: Database, label: 'Data Master', color: 'text-green-400' },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 },
  }

  return (
    <motion.div
      className="hologram-panel rounded-lg p-4 border-2"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <h3 className="font-mono text-sm font-bold text-foreground mb-3">ACHIEVEMENTS</h3>
      <div className="grid grid-cols-2 gap-2">
        {badges.map(({ id, icon: Icon, label, color }) => (
          <motion.div
            key={id}
            variants={itemVariants}
            className="p-3 bg-card/50 border border-primary/20 rounded-lg text-center hover:border-primary/50 transition-all group"
            whileHover={{ scale: 1.05 }}
          >
            <Icon className={`w-6 h-6 mx-auto mb-1 ${color} group-hover:drop-shadow-lg`} />
            <p className="text-xs font-mono text-muted-foreground group-hover:text-foreground transition-colors">
              {label}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
