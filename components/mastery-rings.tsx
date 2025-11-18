'use client'

import { motion } from 'framer-motion'
import { Award } from 'lucide-react'

export default function MasteryRings() {
  const ringData = [
    { label: 'Overall', value: 64, color: 'text-primary' },
    { label: 'Strength', value: 89, color: 'text-green-400' },
    { label: 'Growth', value: 72, color: 'text-yellow-400' },
  ]

  return (
    <motion.div
      className="hologram-panel rounded-lg p-6 border-2"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.2 }}
    >
      <div className="flex items-center gap-2 mb-6">
        <Award className="w-5 h-5 text-primary" />
        <h3 className="font-mono font-bold text-foreground">MASTERY SCORE</h3>
      </div>

      <div className="space-y-4">
        {ringData.map((ring, idx) => (
          <motion.div
            key={ring.label}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 + idx * 0.1 }}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-mono text-muted-foreground">{ring.label}</span>
              <span className={`font-mono font-bold ${ring.color}`}>{ring.value}%</span>
            </div>
            
            <div className="relative w-full h-3 bg-card rounded-full overflow-hidden border border-primary/20">
              <motion.div
                className={`h-full ${ring.color.replace('text-', 'bg-')}`}
                initial={{ width: 0 }}
                animate={{ width: `${ring.value}%` }}
                transition={{ duration: 1.5, ease: 'easeOut' }}
              />
              <div
                className="absolute inset-0 bg-gradient-to-r from-transparent to-white/10"
                style={{ backgroundPosition: '0% 0%' }}
              />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-primary/20">
        <p className="text-xs text-muted-foreground font-mono text-center">
          💡 Practice weak topics to improve overall mastery
        </p>
      </div>
    </motion.div>
  )
}
