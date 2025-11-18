'use client'

import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'

export default function ModuleCard({ module }) {
  const router = useRouter()

  const difficultyColor = (level) => {
    if (level === 1) return 'border-green-500/50 bg-green-500/5'
    if (level === 2) return 'border-yellow-500/50 bg-yellow-500/5'
    return 'border-red-500/50 bg-red-500/5'
  }

  const difficultyLabel = (level) => {
    if (level === 1) return 'BEGINNER'
    if (level === 2) return 'INTERMEDIATE'
    return 'ADVANCED'
  }

  return (
    <motion.button
      onClick={() => router.push(`/learn/${module.id}`)}
      className={`p-6 rounded-lg border-2 ${difficultyColor(module.difficulty)} text-left hover:shadow-lg transition-all`}
      whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(168,85,247,0.3)' }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      {module.completed && (
        <div className="text-right text-green-500 text-sm font-bold mb-2">✓ COMPLETED</div>
      )}
      <h3 className="font-mono font-bold text-lg mb-2">{module.name}</h3>
      <p className="text-sm text-muted-foreground mb-4">{module.description}</p>
      <div className="flex justify-between items-center">
        <span className="text-xs font-mono text-secondary">{difficultyLabel(module.difficulty)}</span>
        <span className="font-bold text-primary">{module.xp} XP</span>
      </div>
    </motion.button>
  )
}
