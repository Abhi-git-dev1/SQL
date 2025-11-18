'use client'

import { motion } from 'framer-motion'

export default function TimelineView({ timeline }) {
  return (
    <motion.div
      className="hologram-panel p-6 rounded-xl"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <h3 className="font-mono font-bold text-primary mb-6">ACHIEVEMENT TIMELINE</h3>
      
      <div className="space-y-4">
        {timeline.map((item, idx) => (
          <motion.div
            key={idx}
            className="flex gap-4 pb-4 border-b border-border/50 last:border-0"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <div className="relative pt-1">
              <div className="w-3 h-3 bg-primary rounded-full" />
              {idx < timeline.length - 1 && (
                <div className="absolute top-4 left-1.5 w-0.5 h-12 bg-primary/20" />
              )}
            </div>
            
            <div className="flex-1">
              <div className="text-xs text-muted-foreground font-mono">{item.date}</div>
              <div className="font-mono text-sm mt-1">{item.event}</div>
              {item.xp > 0 && (
                <div className="text-xs text-secondary mt-1">+{item.xp} XP</div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
