'use client'

import { motion } from 'framer-motion'

export default function SkillMap() {
  return (
    <motion.div
      className="hologram-panel rounded-lg p-6 border-2"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
    >
      <h2 className="text-lg font-mono font-bold text-foreground mb-4">SKILL MASTERY</h2>
      
      <div className="space-y-3">
        {['SELECT', 'WHERE', 'JOIN', 'GROUP BY', 'Subqueries', 'Functions'].map((skill, idx) => {
          const mastery = [85, 70, 55, 40, 20, 0][idx]
          return (
            <div key={skill}>
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-mono font-semibold text-foreground">{skill}</span>
                <span className="text-xs text-secondary">{mastery}%</span>
              </div>
              <div className="w-full h-2 bg-card rounded-full overflow-hidden border border-primary/20">
                <motion.div
                  className="h-full bg-gradient-to-r from-primary to-secondary"
                  initial={{ width: 0 }}
                  animate={{ width: `${mastery}%` }}
                  transition={{ duration: 1.5, ease: 'easeOut', delay: idx * 0.1 }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </motion.div>
  )
}
