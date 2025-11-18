'use client'

import { motion } from 'framer-motion'
import { Trophy, RotateCcw, Home, CheckCircle, XCircle, Zap } from 'lucide-react'
import Link from 'next/link'

export default function BattleResults({ quiz, score, answers, onExit }) {
  const correctAnswers = answers.filter(a => a.isCorrect).length
  const accuracy = Math.round((correctAnswers / answers.length) * 100)
  const xpEarned = Math.round((score / 100) * quiz.xp)

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <motion.div
        className="w-full max-w-2xl"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        {/* Victory Header */}
        <motion.div
          className="hologram-panel rounded-lg p-8 border-2 text-center mb-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-4"
          >
            <Trophy className="w-16 h-16 text-yellow-400 mx-auto glow-primary" />
          </motion.div>
          <h1 className="text-4xl font-mono font-bold text-primary glow-primary mb-2">BATTLE COMPLETE</h1>
          <p className="text-lg text-secondary">Excellent performance, warrior!</p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <motion.div
            className="hologram-panel rounded-lg p-4 border-2 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="text-3xl font-bold text-yellow-400 font-mono mb-1">{score}</div>
            <div className="text-xs font-mono text-muted-foreground">TOTAL SCORE</div>
          </motion.div>

          <motion.div
            className="hologram-panel rounded-lg p-4 border-2 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="text-3xl font-bold text-cyan-400 font-mono mb-1">{accuracy}%</div>
            <div className="text-xs font-mono text-muted-foreground">ACCURACY</div>
          </motion.div>

          <motion.div
            className="hologram-panel rounded-lg p-4 border-2 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <div className="flex items-center justify-center gap-1 text-3xl font-bold text-primary font-mono mb-1">
              <Zap className="w-6 h-6" />
              +{xpEarned}
            </div>
            <div className="text-xs font-mono text-muted-foreground">XP EARNED</div>
          </motion.div>
        </div>

        {/* Answer Review */}
        <motion.div
          className="hologram-panel rounded-lg p-6 border-2 mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <h2 className="text-lg font-mono font-bold text-foreground mb-4">ANSWER REVIEW</h2>
          <div className="space-y-2 max-h-40 overflow-y-auto">
            {answers.map((answer, idx) => (
              <div key={idx} className="flex items-center gap-3 p-2 rounded bg-card/50">
                {answer.isCorrect ? (
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                ) : (
                  <XCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                )}
                <span className="text-sm font-mono text-muted-foreground flex-grow">Question {idx + 1}</span>
                <span className="text-xs font-mono">{answer.isCorrect ? '✓' : '✗'}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <button
            onClick={onExit}
            className="flex-1 flex items-center justify-center gap-2 bg-primary text-primary-foreground font-mono font-bold py-3 rounded-lg hover:scale-105 active:scale-95 transition-all glow-primary"
          >
            <Home className="w-5 h-5" />
            Return to Arena
          </button>
          <Link
            href="/dashboard"
            className="flex-1 flex items-center justify-center gap-2 bg-secondary/20 text-secondary border border-secondary/50 font-mono font-bold py-3 rounded-lg hover:bg-secondary/30 transition-all"
          >
            <Trophy className="w-5 h-5" />
            View Dashboard
          </Link>
        </div>
      </motion.div>
    </div>
  )
}
