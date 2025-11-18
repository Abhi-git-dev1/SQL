'use client'

import { motion } from 'framer-motion'
import { TrendingUp, AlertCircle, CheckCircle } from 'lucide-react'

export default function ProgressAnalytics() {
  const topics = [
    { name: 'SELECT', mastery: 95, status: 'expert' },
    { name: 'WHERE', mastery: 88, status: 'proficient' },
    { name: 'JOIN', mastery: 72, status: 'intermediate' },
    { name: 'GROUP BY', mastery: 65, status: 'learning' },
    { name: 'Subqueries', mastery: 45, status: 'weak' },
    { name: 'Window Functions', mastery: 20, status: 'beginner' },
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'expert':
        return 'text-green-500 bg-green-500/20'
      case 'proficient':
        return 'text-cyan-400 bg-cyan-400/20'
      case 'intermediate':
        return 'text-yellow-400 bg-yellow-400/20'
      case 'learning':
        return 'text-orange-400 bg-orange-400/20'
      case 'weak':
        return 'text-red-400 bg-red-400/20'
      default:
        return 'text-primary bg-primary/20'
    }
  }

  return (
    <motion.div
      className="hologram-panel rounded-lg p-6 border-2"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex items-center gap-3 mb-6">
        <TrendingUp className="w-6 h-6 text-primary" />
        <h2 className="text-2xl font-mono font-bold text-foreground">TOPIC MASTERY</h2>
      </div>

      <div className="space-y-4">
        {topics.map((topic, idx) => (
          <motion.div
            key={topic.name}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3 flex-grow">
                <span className="font-mono font-semibold text-foreground w-24">{topic.name}</span>
                <span className={`text-xs font-mono px-2 py-1 rounded ${getStatusColor(topic.status)}`}>
                  {topic.status.toUpperCase()}
                </span>
              </div>
              <span className="text-sm font-mono font-bold text-secondary">{topic.mastery}%</span>
            </div>
            
            <div className="w-full h-2 bg-card rounded-full overflow-hidden border border-primary/20">
              <motion.div
                className={`h-full ${
                  topic.mastery >= 80
                    ? 'bg-gradient-to-r from-green-500 to-cyan-400'
                    : topic.mastery >= 60
                    ? 'bg-gradient-to-r from-yellow-500 to-orange-400'
                    : 'bg-gradient-to-r from-red-500 to-orange-400'
                }`}
                initial={{ width: 0 }}
                animate={{ width: `${topic.mastery}%` }}
                transition={{ duration: 1.5, ease: 'easeOut', delay: idx * 0.1 }}
              />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-primary/20 space-y-2">
        <div className="flex items-center gap-2 text-sm text-green-400">
          <CheckCircle className="w-4 h-4" />
          <span>2 topics at expert level</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-red-400">
          <AlertCircle className="w-4 h-4" />
          <span>Focus on: Subqueries & Window Functions</span>
        </div>
      </div>
    </motion.div>
  )
}
