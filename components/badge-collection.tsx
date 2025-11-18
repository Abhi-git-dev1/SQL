'use client'

import { motion } from 'framer-motion'
import { Trophy, Lock } from 'lucide-react'

export default function BadgeCollection() {
  const badges = [
    { id: 1, name: 'First Step', icon: '🎯', unlocked: true, rarity: 'common' },
    { id: 2, name: '100% Accuracy', icon: '🎪', unlocked: true, rarity: 'rare' },
    { id: 3, name: 'Speed Demon', icon: '⚡', unlocked: true, rarity: 'epic' },
    { id: 4, name: 'Streak Master', icon: '🔥', unlocked: true, rarity: 'epic' },
    { id: 5, name: 'Data Wizard', icon: '🧙', unlocked: true, rarity: 'legendary' },
    { id: 6, name: 'SQL Ninja', icon: '🥷', unlocked: false, rarity: 'legendary' },
    { id: 7, name: 'Database King', icon: '👑', unlocked: false, rarity: 'mythic' },
    { id: 8, name: 'Query Master', icon: '🏆', unlocked: false, rarity: 'mythic' },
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

  const getRarityColor = (rarity) => {
    switch (rarity) {
      case 'common':
        return 'border-gray-400 bg-gray-500/10'
      case 'rare':
        return 'border-blue-400 bg-blue-500/10'
      case 'epic':
        return 'border-purple-400 bg-purple-500/10'
      case 'legendary':
        return 'border-yellow-400 bg-yellow-500/10'
      case 'mythic':
        return 'border-red-500 bg-red-500/10'
      default:
        return 'border-primary/30'
    }
  }

  return (
    <motion.div
      className="hologram-panel rounded-lg p-6 border-2"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <div className="flex items-center gap-2 mb-6">
        <Trophy className="w-6 h-6 text-yellow-400" />
        <h2 className="text-lg font-mono font-bold text-foreground">BADGES ({badges.filter(b => b.unlocked).length}/{badges.length})</h2>
      </div>

      <motion.div
        className="grid grid-cols-2 gap-3"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {badges.map((badge) => (
          <motion.div
            key={badge.id}
            variants={itemVariants}
            whileHover={badge.unlocked ? { scale: 1.1, rotate: 5 } : {}}
            className={`p-3 rounded-lg border-2 text-center transition-all ${
              badge.unlocked
                ? `${getRarityColor(badge.rarity)} hover:shadow-lg`
                : 'border-gray-600/50 bg-gray-900/50 opacity-50'
            }`}
          >
            <div className="text-3xl mb-1">{badge.unlocked ? badge.icon : '🔒'}</div>
            <div className="text-xs font-mono font-bold text-foreground">{badge.name}</div>
            {!badge.unlocked && (
              <div className="text-xs text-muted-foreground font-mono mt-1 flex items-center justify-center gap-1">
                <Lock className="w-3 h-3" /> Locked
              </div>
            )}
          </motion.div>
        ))}
      </motion.div>

      <div className="mt-4 pt-4 border-t border-primary/20 text-xs text-muted-foreground font-mono">
        Complete challenges to unlock all badges
      </div>
    </motion.div>
  )
}
