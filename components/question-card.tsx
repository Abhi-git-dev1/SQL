'use client'

import { motion } from 'framer-motion'
import { CheckCircle, XCircle } from 'lucide-react'
import { useState } from 'react'

export default function QuestionCard({ question, onAnswer, disabled }) {
  const [selectedAnswer, setSelectedAnswer] = useState(null)

  const handleSelect = (index) => {
    if (!disabled && selectedAnswer === null) {
      setSelectedAnswer(index)
      onAnswer(index)
    }
  }

  return (
    <motion.div
      className="hologram-panel rounded-lg p-8 border-2"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="mb-6">
        <h2 className="text-2xl font-mono font-bold text-foreground mb-2">{question.question}</h2>
        <div className="text-xs font-mono text-secondary">{question.difficulty}</div>
      </div>

      <div className="space-y-3">
        {question.options.map((option, idx) => {
          const isSelected = selectedAnswer === idx
          const isCorrect = idx === question.correct
          let borderColor = 'border-primary/30'
          let bgColor = 'bg-card/50'

          if (isSelected) {
            if (isCorrect) {
              borderColor = 'border-green-500'
              bgColor = 'bg-green-500/10'
            } else {
              borderColor = 'border-red-500'
              bgColor = 'bg-red-500/10'
            }
          } else if (disabled && isCorrect && selectedAnswer !== null && question.options[selectedAnswer] !== option) {
            borderColor = 'border-green-500/50'
            bgColor = 'bg-green-500/5'
          }

          return (
            <motion.button
              key={idx}
              onClick={() => handleSelect(idx)}
              className={`w-full p-4 rounded-lg border-2 text-left transition-all flex items-center justify-between ${borderColor} ${bgColor} hover:border-primary/50 disabled:cursor-not-allowed`}
              disabled={disabled}
              whileHover={!disabled ? { scale: 1.02, x: 5 } : {}}
              whileTap={!disabled ? { scale: 0.98 } : {}}
            >
              <span className="font-mono text-foreground">{option}</span>
              {isSelected && (
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                >
                  {isCorrect ? (
                    <CheckCircle className="w-6 h-6 text-green-500" />
                  ) : (
                    <XCircle className="w-6 h-6 text-red-500" />
                  )}
                </motion.div>
              )}
            </motion.button>
          )
        })}
      </div>
    </motion.div>
  )
}
