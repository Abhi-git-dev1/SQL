'use client'

import { motion } from 'framer-motion'

export default function MasteryRings({ data }) {
  const overallMastery = Math.round(data.reduce((sum, d) => sum + d.mastery, 0) / data.length)
  const completedTopics = data.filter(d => d.mastery >= 80).length

  return (
    <motion.div
      className="hologram-panel p-6 rounded-xl"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
    >
      <h3 className="font-mono font-bold text-primary mb-6 text-center">MASTERY RINGS</h3>
      
      <div className="flex flex-col items-center">
        {/* Circular Progress */}
        <div className="relative w-32 h-32 mb-6">
          <svg className="w-full h-full" viewBox="0 0 100 100">
            {/* Background Ring */}
            <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(168,85,247,0.1)" strokeWidth="8" />
            
            {/* Progress Ring */}
            <motion.circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="url(#gradient)"
              strokeWidth="8"
              strokeDasharray={282.7}
              strokeDashoffset={282.7}
              strokeLinecap="round"
              animate={{
                strokeDashoffset: 282.7 - (overallMastery / 100) * 282.7,
              }}
              transition={{ duration: 1.5 }}
            />
            
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(168,85,247,1)" />
                <stop offset="100%" stopColor="rgba(34,211,238,1)" />
              </linearGradient>
            </defs>
          </svg>
          
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="text-2xl font-bold text-primary">{overallMastery}%</div>
            <div className="text-xs text-muted-foreground">Mastery</div>
          </div>
        </div>

        {/* Stats */}
        <div className="space-y-2 w-full text-center">
          <motion.div
            className="p-2 rounded bg-primary/10 border border-primary/30"
            whileHover={{ scale: 1.05 }}
          >
            <div className="text-xs text-muted-foreground">COMPLETED TOPICS</div>
            <div className="font-bold text-primary">{completedTopics}/{data.length}</div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}
