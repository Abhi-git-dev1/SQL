'use client'

import { motion } from 'framer-motion'
import { Lock, CheckCircle, Play } from 'lucide-react'

export default function MissionGrid() {
  const missions = [
    { id: 1, name: 'SELECT Basics', level: 1, difficulty: 'Easy', completed: true, xp: 100 },
    { id: 2, name: 'WHERE Clauses', level: 2, difficulty: 'Easy', completed: true, xp: 150 },
    { id: 3, name: 'JOIN Operations', level: 3, difficulty: 'Medium', completed: false, xp: 250 },
    { id: 4, name: 'GROUP BY Power', level: 4, difficulty: 'Medium', completed: false, xp: 300 },
    { id: 5, name: 'Subqueries', level: 5, difficulty: 'Hard', completed: false, xp: 400 },
    { id: 6, name: 'Window Functions', level: 6, difficulty: 'Hard', completed: false, xp: 500 },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <motion.div
      className="hologram-panel rounded-lg p-6 border-2"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <h2 className="text-xl font-mono font-bold text-foreground mb-4">AVAILABLE MISSIONS</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {missions.map(({ id, name, difficulty, completed, xp }, idx) => (
          <motion.button
            key={id}
            variants={itemVariants}
            whileHover={{ scale: 1.02, borderColor: 'var(--neon-purple)' }}
            className={`p-4 rounded-lg text-left font-mono transition-all border-2 ${
              completed
                ? 'border-green-500/50 bg-green-500/5'
                : 'border-primary/30 bg-card/50 hover:bg-card'
            }`}
          >
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="font-bold text-foreground">{name}</h3>
                <p className="text-xs text-muted-foreground">Mission {id}</p>
              </div>
              {completed ? (
                <CheckCircle className="w-5 h-5 text-green-500" />
              ) : (
                <Play className="w-5 h-5 text-primary" />
              )}
            </div>
            <div className="flex justify-between items-center">
              <span className={`text-xs px-2 py-1 rounded ${
                difficulty === 'Easy' ? 'bg-green-500/20 text-green-400' :
                difficulty === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                'bg-red-500/20 text-red-400'
              }`}>
                {difficulty}
              </span>
              <span className="text-xs text-secondary">+{xp} XP</span>
            </div>
          </motion.button>
        ))}
      </div>
    </motion.div>
  )
}
