'use client'

import { motion } from 'framer-motion'

export default function GlobalLeaderboard({ players }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  }

  // Highlight top 3
  const top3 = players.slice(0, 3)
  const rest = players.slice(3)

  return (
    <motion.div className="space-y-4">
      {/* Podium */}
      <motion.div
        className="grid grid-cols-3 gap-2 mb-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* 2nd Place */}
        <motion.div
          variants={itemVariants}
          className="hologram-panel p-6 rounded-xl text-center border-2 border-gray-400/50"
        >
          <div className="text-3xl mb-2">🥈</div>
          <div className="text-xl font-bold font-mono text-gray-300 mb-1">#2</div>
          <div className="font-bold text-sm mb-2 truncate">{top3[1].name}</div>
          <div className="text-2xl font-bold text-primary">{top3[1].xp.toLocaleString()}</div>
        </motion.div>

        {/* 1st Place */}
        <motion.button
          variants={itemVariants}
          className="hologram-panel p-6 rounded-xl text-center border-2 border-yellow-400/70 transform scale-105"
          whileHover={{ scale: 1.08 }}
          animate={{ y: [-5, 5, -5] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <motion.div className="text-4xl mb-2" animate={{ rotate: [0, 10, -10, 0] }} transition={{ duration: 2, repeat: Infinity }}>
            👑
          </motion.div>
          <div className="text-2xl font-bold font-mono text-yellow-300 mb-1">#1</div>
          <div className="font-bold text-sm mb-2 truncate">{top3[0].name}</div>
          <div className="text-3xl font-bold text-yellow-400 glow-primary">{top3[0].xp.toLocaleString()}</div>
        </motion.button>

        {/* 3rd Place */}
        <motion.div
          variants={itemVariants}
          className="hologram-panel p-6 rounded-xl text-center border-2 border-orange-400/50"
        >
          <div className="text-3xl mb-2">🥉</div>
          <div className="text-xl font-bold font-mono text-orange-300 mb-1">#3</div>
          <div className="font-bold text-sm mb-2 truncate">{top3[2].name}</div>
          <div className="text-2xl font-bold text-primary">{top3[2].xp.toLocaleString()}</div>
        </motion.div>
      </motion.div>

      {/* Rest of Leaderboard */}
      <motion.div
        className="space-y-2 hologram-panel p-6 rounded-xl"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {rest.map((player, idx) => (
          <motion.div
            key={player.id}
            className="flex items-center justify-between p-4 rounded-lg hover:bg-primary/10 transition-all border border-border/50 hover:border-primary/50"
            variants={itemVariants}
            whileHover={{ x: 5 }}
          >
            <div className="flex items-center gap-4 flex-1">
              <div className="w-8 text-center font-bold text-primary font-mono">#{ player.rank}</div>
              <div className="flex-1">
                <div className="font-bold">{player.name}</div>
                <div className="text-xs text-muted-foreground">Level {player.level}</div>
              </div>
            </div>
            <div className="text-right">
              <div className="font-bold text-secondary">{player.xp.toLocaleString()} XP</div>
              <div className="text-xs text-muted-foreground">{player.streak}d streak</div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  )
}
