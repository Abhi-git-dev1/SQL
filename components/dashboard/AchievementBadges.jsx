'use client'

import { motion } from 'framer-motion'

export default function AchievementBadges({ achievements }) {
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
      <h3 className="text-lg font-bold font-mono mb-4 text-primary">ACHIEVEMENTS</h3>
      <div className="grid grid-cols-2 gap-3">
        {achievements.map((achievement) => (
          <motion.div
            key={achievement.id}
            className={`p-3 rounded-lg text-center border-2 ${
              achievement.unlocked
                ? 'border-primary/50 bg-primary/10'
                : 'border-border/50 bg-card/30 opacity-50'
            }`}
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
          >
            <div className="text-2xl mb-1">{achievement.icon}</div>
            <div className="text-xs font-mono font-bold truncate">{achievement.name}</div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
