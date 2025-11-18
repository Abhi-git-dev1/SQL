'use client'

import { motion } from 'framer-motion'
import { BookOpen, ChevronRight } from 'lucide-react'

export default function ModuleCard({ module }) {
  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner':
        return 'text-green-400 bg-green-500/20'
      case 'Intermediate':
        return 'text-yellow-400 bg-yellow-500/20'
      case 'Advanced':
        return 'text-red-400 bg-red-500/20'
      default:
        return 'text-primary'
    }
  }

  return (
    <motion.div
      className="hologram-panel rounded-lg p-6 border-2 cursor-pointer group h-full flex flex-col"
      whileHover={{ scale: 1.05, borderColor: 'var(--neon-purple)' }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="p-3 bg-primary/20 rounded-lg group-hover:bg-primary/30 transition-all">
          <BookOpen className="w-6 h-6 text-primary" />
        </div>
        <span className="text-xs font-mono text-secondary">LEVEL {module.level}</span>
      </div>

      <h3 className="text-lg font-mono font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
        {module.name}
      </h3>
      <p className="text-sm text-muted-foreground mb-4 flex-grow">{module.description}</p>

      <div className="space-y-3 mb-4">
        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-mono text-muted-foreground">PROGRESS</span>
            <span className="text-xs font-mono text-secondary">{module.progress}%</span>
          </div>
          <div className="w-full h-2 bg-card rounded-full overflow-hidden border border-primary/20">
            <motion.div
              className="h-full bg-gradient-to-r from-primary to-secondary"
              initial={{ width: 0 }}
              animate={{ width: `${module.progress}%` }}
              transition={{ duration: 1 }}
            />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-primary/20">
        <div className="flex items-center gap-2">
          <span className={`px-2 py-1 text-xs rounded font-mono ${getDifficultyColor(module.difficulty)}`}>
            {module.difficulty}
          </span>
          <span className="text-xs text-secondary font-mono">+{module.xp} XP</span>
        </div>
        <ChevronRight className="w-4 h-4 text-primary group-hover:translate-x-1 transition-transform" />
      </div>
    </motion.div>
  )
}
