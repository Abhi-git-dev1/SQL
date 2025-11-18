'use client'

import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'

export default function BattleResults({ score, quiz, answers, onExit, isFailure }) {
  const router = useRouter()
  const correctCount = answers.filter(a => a.correct).length

  return (
    <motion.div
      className="min-h-screen flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <motion.div
        className="hologram-panel p-12 rounded-xl max-w-2xl w-full text-center"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          className="text-6xl mb-6"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 0.5 }}
        >
          {isFailure ? '💀' : '🎉'}
        </motion.div>

        <h2 className="text-3xl font-bold font-mono mb-2 text-primary glow-primary">
          {isFailure ? 'BATTLE LOST' : 'VICTORY!'}
        </h2>

        <div className="space-y-4 my-8">
          <motion.div
            className="text-5xl font-bold text-primary glow-primary"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            {score} XP
          </motion.div>

          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="hologram-panel p-4 rounded-lg">
              <div className="text-xs text-muted-foreground">CORRECT</div>
              <div className="text-2xl font-bold text-green-500">{correctCount}/{answers.length}</div>
            </div>
            <div className="hologram-panel p-4 rounded-lg">
              <div className="text-xs text-muted-foreground">ACCURACY</div>
              <div className="text-2xl font-bold text-primary">
                {Math.round((correctCount / answers.length) * 100)}%
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <motion.button
            onClick={onExit}
            className="w-full game-button bg-primary text-primary-foreground glow-primary rounded-lg py-3 font-bold"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            BACK TO ARENA
          </motion.button>
          <motion.button
            onClick={() => router.push('/dashboard')}
            className="w-full game-button border-2 border-secondary text-secondary rounded-lg py-3 font-bold hover:bg-secondary/10"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            RETURN TO DASHBOARD
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  )
}
