'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { ChevronLeft, Clock, Heart, Zap } from 'lucide-react'
import QuestionCard from './question-card'
import BattleResults from './battle-results'

export default function BattleArena({ quiz, onExit }) {
  const [currentRound, setCurrentRound] = useState(0)
  const [lives, setLives] = useState(3)
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(quiz.timeLimit)
  const [isAnswering, setIsAnswering] = useState(true)
  const [battleComplete, setBattleComplete] = useState(false)
  const [answers, setAnswers] = useState([])

  const questions = [
    {
      id: 1,
      question: 'Which SQL keyword is used to retrieve data from a database?',
      options: ['SELECT', 'FETCH', 'GET', 'RETRIEVE'],
      correct: 0,
      difficulty: 'Easy',
    },
    {
      id: 2,
      question: 'What does WHERE clause do in SQL?',
      options: ['Orders data', 'Filters data', 'Groups data', 'Limits output'],
      correct: 1,
      difficulty: 'Easy',
    },
    {
      id: 3,
      question: 'How many types of JOINs exist?',
      options: ['2', '3', '4', '5'],
      correct: 2,
      difficulty: 'Medium',
    },
    {
      id: 4,
      question: 'Which aggregate function returns the average?',
      options: ['TOTAL()', 'AVERAGE()', 'AVG()', 'MEAN()'],
      correct: 2,
      difficulty: 'Easy',
    },
    {
      id: 5,
      question: 'What does GROUP BY do?',
      options: ['Groups rows', 'Sorts data', 'Filters rows', 'Joins tables'],
      correct: 0,
      difficulty: 'Medium',
    },
  ]

  useEffect(() => {
    if (!isAnswering || battleComplete) return

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer)
          setBattleComplete(true)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [isAnswering, battleComplete])

  const handleAnswer = (selectedOption) => {
    const question = questions[currentRound]
    const isCorrect = selectedOption === question.correct
    
    if (isCorrect) {
      setScore(prev => prev + 10)
    } else {
      setLives(prev => Math.max(0, prev - 1))
    }

    setAnswers([...answers, { questionId: question.id, selected: selectedOption, correct: question.correct, isCorrect }])
    setIsAnswering(false)

    setTimeout(() => {
      if (currentRound + 1 >= quiz.rounds || lives - (isCorrect ? 0 : 1) <= 0) {
        setBattleComplete(true)
      } else {
        setCurrentRound(prev => prev + 1)
        setIsAnswering(true)
      }
    }, 1500)
  }

  if (battleComplete) {
    return <BattleResults quiz={quiz} score={score} answers={answers} onExit={onExit} />
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <motion.div
        className="w-full max-w-2xl"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        {/* Battle Header */}
        <div className="hologram-panel rounded-lg p-4 mb-6 border-2">
          <div className="flex items-center justify-between">
            <button
              onClick={onExit}
              className="flex items-center gap-2 text-secondary hover:text-primary transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
              <span className="font-mono">Exit Battle</span>
            </button>

            <div className="flex items-center gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary font-mono">{currentRound + 1}/{quiz.rounds}</div>
                <div className="text-xs text-muted-foreground font-mono">ROUND</div>
              </div>

              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-secondary" />
                <div className="text-lg font-mono font-bold text-secondary">{timeLeft}s</div>
              </div>

              <div className="flex gap-1">
                {Array(3).fill(0).map((_, i) => (
                  <Heart
                    key={i}
                    className={`w-6 h-6 ${i < lives ? 'text-red-500 fill-red-500' : 'text-red-500/30'}`}
                  />
                ))}
              </div>

              <div className="text-right">
                <div className="text-2xl font-bold text-yellow-400 font-mono">{score}</div>
                <div className="text-xs text-muted-foreground font-mono">SCORE</div>
              </div>
            </div>
          </div>
        </div>

        {/* Question Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentRound}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <QuestionCard
              question={questions[currentRound]}
              onAnswer={handleAnswer}
              disabled={!isAnswering}
            />
          </motion.div>
        </AnimatePresence>

        {/* Progress Bar */}
        <div className="mt-6">
          <div className="w-full h-2 bg-card rounded-full overflow-hidden border border-primary/30">
            <motion.div
              className="h-full bg-gradient-to-r from-primary to-secondary"
              initial={{ width: 0 }}
              animate={{ width: `${((currentRound + 1) / quiz.rounds) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>
      </motion.div>
    </div>
  )
}
