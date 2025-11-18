'use client'

import { motion } from 'framer-motion'
import { Sword, Clock, Zap, Target } from 'lucide-react'

export default function QuizSelector({ quiz }) {
  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy':
        return 'text-green-400 bg-green-500/20'
      case 'Medium':
        return 'text-yellow-400 bg-yellow-500/20'
      case 'Hard':
        return 'text-red-400 bg-red-500/20'
      default:
        return 'text-primary'
    }
  }

  return (
    <motion.div
      className="hologram-panel rounded-lg p-6 border-2 cursor-pointer group h-full flex flex-col"
      whileHover={{ scale: 1.05, borderColor: 'var(--neon-red)' }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="p-3 bg-red-500/20 rounded-lg group-hover:bg-red-500/30 transition-all">
          <Sword className="w-6 h-6 text-red-500" />
        </div>
        <span className={`text-xs font-mono px-2 py-1 rounded ${getDifficultyColor(quiz.difficulty)}`}>
          {quiz.difficulty.toUpperCase()}
        </span>
      </div>

      <h3 className="text-lg font-mono font-bold text-foreground mb-2 group-hover:text-red-500 transition-colors">
        {quiz.name}
      </h3>
      <p className="text-sm text-muted-foreground mb-4 flex-grow">{quiz.topic}</p>

      <div className="space-y-2 mb-4 pt-4 border-t border-primary/20">
        <div className="flex items-center gap-2 text-sm">
          <Target className="w-4 h-4 text-primary" />
          <span className="font-mono text-muted-foreground">{quiz.rounds} Rounds</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Clock className="w-4 h-4 text-secondary" />
          <span className="font-mono text-muted-foreground">{quiz.timeLimit}s Total</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Zap className="w-4 h-4 text-red-500" />
          <span className="font-mono text-secondary">+{quiz.xp} XP</span>
        </div>
      </div>

      <button className="w-full bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/50 font-mono font-bold py-2 rounded-lg transition-all group-hover:border-red-500">
        Enter Battle
      </button>
    </motion.div>
  )
}
