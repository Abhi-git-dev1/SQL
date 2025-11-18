'use client'

import { motion } from 'framer-motion'
import { Target, Zap, Award, TrendingUp } from 'lucide-react'

export default function LeaderboardStats() {
  const stats = [
    { icon: Target, label: 'Your Rank', value: '#42', color: 'text-primary' },
    { icon: Zap, label: 'Your XP', value: '7,500', color: 'text-yellow-400' },
    { icon: Award, label: 'Achievements', value: '12', color: 'text-cyan-400' },
    { icon: TrendingUp, label: 'Percentile', value: '85%', color: 'text-green-400' },
  ]

  return (
    <div className="space-y-4">
      <motion.div
        className="hologram-panel rounded-lg p-6 border-2"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
      >
        <h3 className="font-mono text-sm font-bold text-foreground mb-4">YOUR STATS</h3>
        <div className="space-y-3">
          {stats.map(({ icon: Icon, label, value, color }, idx) => (
            <motion.div
              key={label}
              className="flex items-center justify-between p-2 bg-card/50 rounded-lg hover:bg-card transition-colors"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + idx * 0.05 }}
            >
              <div className="flex items-center gap-2">
                <Icon className={`w-4 h-4 ${color}`} />
                <span className="text-xs font-mono text-muted-foreground">{label}</span>
              </div>
              <span className={`font-mono font-bold ${color}`}>{value}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        className="hologram-panel rounded-lg p-6 border-2"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h3 className="font-mono text-sm font-bold text-foreground mb-3">MONTHLY GOAL</h3>
        <div className="text-sm text-muted-foreground mb-3">Reach Level 15</div>
        <div className="w-full h-2 bg-card rounded-full overflow-hidden border border-primary/20">
          <motion.div
            className="h-full bg-gradient-to-r from-primary to-secondary"
            initial={{ width: 0 }}
            animate={{ width: '72%' }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
          />
        </div>
        <div className="text-xs text-secondary font-mono mt-2">72% Complete (Level 12/15)</div>
      </motion.div>
    </div>
  )
}
