'use client'

import { motion } from 'framer-motion'
import { Target, CheckCircle, Calendar } from 'lucide-react'

export default function DailyMissions() {
  const missions = [
    { id: 1, title: 'Complete 1 Quiz', xp: 50, completed: true },
    { id: 2, title: 'Reach 80% Accuracy', xp: 100, completed: true },
    { id: 3, title: 'Practice 2 Topics', xp: 75, completed: false },
    { id: 4, title: 'Maintain 3-Day Streak', xp: 150, completed: false },
  ]

  const totalXp = missions.filter(m => m.completed).reduce((sum, m) => sum + m.xp, 0)
  const progress = Math.round((missions.filter(m => m.completed).length / missions.length) * 100)

  return (
    <motion.div
      className="hologram-panel rounded-lg p-6 border-2"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex items-center gap-2 mb-6">
        <Calendar className="w-6 h-6 text-secondary" />
        <h2 className="text-lg font-mono font-bold text-foreground">DAILY MISSIONS</h2>
      </div>

      <div className="space-y-3 mb-6">
        {missions.map((mission, idx) => (
          <motion.div
            key={mission.id}
            className={`p-3 rounded-lg border-2 flex items-center justify-between ${
              mission.completed
                ? 'border-green-500/50 bg-green-500/5'
                : 'border-primary/30 bg-card/50'
            }`}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ scale: 1.02 }}
          >
            <div className="flex items-center gap-2 flex-grow">
              {mission.completed ? (
                <CheckCircle className="w-5 h-5 text-green-500" />
              ) : (
                <Target className="w-5 h-5 text-primary" />
              )}
              <span className="font-mono text-sm text-foreground">{mission.title}</span>
            </div>
            <span className={`text-xs font-mono font-bold ${mission.completed ? 'text-green-400' : 'text-secondary'}`}>
              +{mission.xp}
            </span>
          </motion.div>
        ))}
      </div>

      <div className="bg-card/50 rounded-lg p-3">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-mono text-muted-foreground">TODAY'S REWARD</span>
          <span className="text-sm font-mono font-bold text-yellow-400">+{totalXp} XP</span>
        </div>
        <div className="w-full h-2 bg-card rounded-full overflow-hidden border border-primary/20">
          <motion.div
            className="h-full bg-gradient-to-r from-primary to-secondary"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1 }}
          />
        </div>
      </div>
    </motion.div>
  )
}
