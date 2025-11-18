'use client'

import { motion } from 'framer-motion'

const RARITY_COLORS = {
  common: 'border-gray-500/50 bg-gray-500/10',
  rare: 'border-blue-500/50 bg-blue-500/10',
  epic: 'border-purple-500/50 bg-purple-500/10',
  legendary: 'border-yellow-500/50 bg-yellow-500/10',
}

export default function BadgeCollection({ badges }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 },
  }

  return (
    <motion.div
      className="hologram-panel p-6 rounded-xl"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h3 className="text-lg font-bold font-mono mb-6 text-primary">BADGE COLLECTION</h3>
      
      <motion.div
        className="grid grid-cols-3 md:grid-cols-4 gap-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {badges.map((badge) => (
          <motion.div
            key={badge.id}
            className={`p-4 rounded-lg border-2 text-center ${RARITY_COLORS[badge.rarity]} ${!badge.unlocked ? 'opacity-30' : ''}`}
            variants={itemVariants}
            whileHover={badge.unlocked ? { scale: 1.1, boxShadow: '0 0 20px rgba(168,85,247,0.3)' } : {}}
          >
            <div className="text-3xl mb-2">{badge.icon}</div>
            <div className="text-xs font-mono font-bold truncate">{badge.name}</div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  )
}
