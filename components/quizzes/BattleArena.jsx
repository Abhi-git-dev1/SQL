'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import QuestionCard from './QuestionCard'
import BattleResults from './BattleResults'

export default function BattleArena({ quiz, onExit }) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [lives, setLives] = useState(3)
  const [timeLeft, setTimeLeft] = useState(30)
  const [answered, setAnswered] = useState(false)
  const [battleComplete, setBattleComplete] = useState(false)
  const [answers, setAnswers] = useState([])

  const questions = [
    {
      id: 1,
      question: 'What does SELECT * do?',
      options: ['Selects all rows', 'Selects all columns', 'Both', 'Neither'],
      correct: 2,
    },
    {
      id: 2,
      question: 'Which clause filters rows?',
      options: ['GROUP BY', 'WHERE', 'HAVING', 'ORDER BY'],
      correct: 1,
    },
    {
      id: 3,
      question: 'What does INNER JOIN return?',
      options: ['All rows from left table', 'Matching rows from both tables', 'All rows from both', 'None'],
      correct: 1,
    },
    {
      id: 4,
      question: 'Which is NOT a SQL aggregate function?',
      options: ['COUNT', 'SUM', 'AVG', 'FILTER'],
      correct: 3,
    },
    {
      id: 5,
      question: 'What does LIMIT do?',
      options: ['Limits table size', 'Limits columns', 'Limits rows returned', 'Limits database size'],
      correct: 2,
    },
    {
      id: 6,
      question: 'How do you get distinct values?',
      options: ['FILTER', 'UNIQUE', 'DISTINCT', 'DIFFERENT'],
      correct: 2,
    },
    {
      id: 7,
      question: 'What does ORDER BY do?',
      options: ['Orders columns', 'Sorts results', 'Orders tables', 'Arranges database'],
      correct: 1,
    },
    {
      id: 8,
      question: 'What is a primary key?',
      options: ['Any numeric column', 'Uniquely identifies a row', 'A password', 'An index'],
      correct: 1,
    },
  ]

  useEffect(() => {
    if (answered) return
    
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleAnswer(-1) // Wrong answer
          return 30
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [answered])

  const handleAnswer = (selectedIndex) => {
    if (answered) return

    const isCorrect = selectedIndex === questions[currentQuestion].correct
    const newAnswers = [...answers, { question: currentQuestion, selected: selectedIndex, correct: isCorrect }]
    setAnswers(newAnswers)

    if (isCorrect) {
      setScore((prev) => prev + 10)
    } else {
      setLives((prev) => prev - 1)
    }

    setAnswered(true)

    setTimeout(() => {
      if (currentQuestion < questions.length - 1 && lives > 1) {
        setCurrentQuestion((prev) => prev + 1)
        setAnswered(false)
        setTimeLeft(30)
      } else {
        setBattleComplete(true)
      }
    }, 1500)
  }

  if (battleComplete) {
    return <BattleResults score={score} quiz={quiz} answers={answers} onExit={onExit} />
  }

  if (lives <= 0) {
    return <BattleResults score={score} quiz={quiz} answers={answers} onExit={onExit} isFailure={true} />
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen flex items-center justify-center"
    >
      {/* Battle Header */}
      <div className="fixed top-20 left-0 right-0 z-40">
        <motion.div className="max-w-4xl mx-auto px-4">
          <div className="hologram-panel p-4 rounded-lg flex justify-between items-center">
            <div className="font-mono font-bold">
              Q{currentQuestion + 1}/{questions.length}
            </div>
            <div className="flex gap-4">
              <div className="flex gap-2">
                {Array(3).fill(0).map((_, i) => (
                  <motion.div
                    key={i}
                    className={`w-6 h-6 rounded-full ${
                      i < lives ? 'bg-red-500/80' : 'bg-border/30'
                    }`}
                    animate={i >= lives ? { opacity: [0.5, 0.2, 0.5] } : {}}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                ))}
              </div>
              <div className="text-secondary font-bold">
                TIME: {timeLeft}s
              </div>
              <div className="text-primary font-bold">
                SCORE: {score}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Question */}
      <div className="max-w-2xl w-full px-4 pt-32">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <QuestionCard
              question={questions[currentQuestion]}
              onAnswer={handleAnswer}
              answered={answered}
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
