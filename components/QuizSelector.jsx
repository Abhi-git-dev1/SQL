'use client'

import { motion } from 'framer-motion'

export default function QuizSelector({ quizzes, onSelect }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 },
  }

  const difficultyColor = (level) => {
    if (level === 1) return 'border-green-500/50 bg-green-500/5'
    if (level === 2) return 'border-yellow-500/50 bg-yellow-500/5'
    return 'border-red-500/50 bg-red-500/5'
  }

  return (
    <motion.div
      className="grid grid-cols-1 md:grid-cols-2 gap-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {quizzes.map((quiz) => (
        <motion.button
          key={quiz.id}
          onClick={() => onSelect(quiz)}
          className={`p-6 rounded-lg border-2 ${difficultyColor(quiz.difficulty)} text-left hover:shadow-lg transition-all`}
          variants={itemVariants}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <h3 className="text-xl font-bold font-mono mb-4 text-primary">{quiz.name}</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Questions:</span>
              <span className="font-bold">{quiz.questions}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Difficulty:</span>
              <span className="font-bold">{'⭐'.repeat(quiz.difficulty)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">XP Reward:</span>
              <span className="text-secondary font-bold">{quiz.xp}</span>
            </div>
          </div>
        </motion.button>
      ))}
    </motion.div>
  )
}
