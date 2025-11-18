'use client'

import { motion } from 'framer-motion'

export default function ProgressAnalytics({ data }) {
  return (
    <motion.div
      className="hologram-panel p-6 rounded-xl"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h3 className="font-mono font-bold text-primary mb-6">TOPIC MASTERY</h3>
      
      <div className="space-y-4">
        {data.map((topic, idx) => {
          const color = topic.mastery >= 80 ? 'from-green-500' : topic.mastery >= 50 ? 'from-yellow-500' : 'from-red-500'
          
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
            >
              <div className="flex justify-between mb-2">
                <span className="font-mono font-bold text-sm">{topic.topic}</span>
                <div className="text-xs text-muted-foreground">
                  <span className="text-primary font-bold">{topic.mastery}%</span>
                </div>
              </div>
              
              <div className="h-3 bg-card rounded-full overflow-hidden border border-primary/30">
                <motion.div
                  className={`h-full bg-gradient-to-r ${color} to-secondary`}
                  initial={{ width: 0 }}
                  animate={{ width: `${topic.mastery}%` }}
                  transition={{ duration: 1, delay: idx * 0.1 }}
                />
              </div>
              
              <div className="flex gap-4 mt-1 text-xs text-muted-foreground">
                <span>{topic.lessons} lessons</span>
                <span>{topic.quizzes} quizzes</span>
              </div>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}
