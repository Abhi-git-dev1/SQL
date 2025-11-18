'use client'

import { motion } from 'framer-motion'
import { Calendar, TrendingUp } from 'lucide-react'

export default function TimelineView() {
  const timeline = [
    { date: 'Nov 15', event: 'Reached Level 12', xp: '+250 XP' },
    { date: 'Nov 14', event: 'Completed JOIN Mission', xp: '+300 XP' },
    { date: 'Nov 13', event: 'Battle Streak: 5 Days', xp: '+150 XP' },
    { date: 'Nov 12', event: 'Unlocked Achievement: Speed Demon', xp: '+200 XP' },
    { date: 'Nov 11', event: 'Completed GROUP BY Module', xp: '+280 XP' },
    { date: 'Nov 10', event: 'Reached 50% Overall Mastery', xp: '+100 XP' },
  ]

  return (
    <motion.div
      className="hologram-panel rounded-lg p-6 border-2"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      <div className="flex items-center gap-3 mb-6">
        <Calendar className="w-6 h-6 text-secondary" />
        <h2 className="text-2xl font-mono font-bold text-foreground">PROGRESS TIMELINE</h2>
      </div>

      <div className="space-y-4">
        {timeline.map((item, idx) => (
          <motion.div
            key={idx}
            className="flex gap-4 pb-4 border-b border-primary/20 last:border-0"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + idx * 0.05 }}
          >
            <div className="flex-shrink-0">
              <div className="w-3 h-3 rounded-full bg-primary mt-2 glow-primary" />
            </div>
            
            <div className="flex-grow">
              <div className="font-mono font-semibold text-foreground">{item.event}</div>
              <div className="text-xs text-muted-foreground font-mono">{item.date}</div>
            </div>

            <div className="flex-shrink-0">
              <div className="text-right">
                <div className="font-mono font-bold text-yellow-400">{item.xp}</div>
                <TrendingUp className="w-4 h-4 text-green-500 ml-auto" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
