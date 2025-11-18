'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

export default function DailyMissions({ missions }) {
  const [completed, setCompleted] = useState(missions.filter(m => m.completed).map(m => m.id))

  const totalXP = missions.reduce((sum, m) => sum + (completed.includes(m.id) ? m.xp : 0), 0)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  }

  return (
    <motion.div
      className="hologram-panel p-6 rounded-xl"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
    >
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold font-mono text-primary">DAILY MISSIONS</h3>
        <div className="text-sm font-bold text-secondary">+{totalXP} XP</div>
      </div>
      
      <motion.div
        className="space-y-2"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {missions.map((mission) => (
          <motion.button
            key={mission.id}
            onClick={() => setCompleted(prev => prev.includes(mission.id) ? prev.filter(id => id !== mission.id) : [...prev, mission.id])}
            className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
              completed.includes(mission.id)
                ? 'border-green-500/50 bg-green-500/10'
                : 'border-primary/30 bg-card/50 hover:border-primary/50'
            }`}
            variants={itemVariants}
            whileHover={{ x: 5 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="font-bold">{mission.name}</div>
                <div className="text-xs text-muted-foreground mt-1">{mission.description}</div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-secondary font-bold">{mission.xp} XP</span>
                <span className={completed.includes(mission.id) ? 'text-green-500 text-lg' : 'text-muted-foreground'}>
                  {completed.includes(mission.id) ? '✓' : '○'}
                </span>
              </div>
            </div>
          </motion.button>
        ))}
      </motion.div>
    </motion.div>
  )
}
