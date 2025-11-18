'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import Navigation from '../../components/Navigation'

export default function TestModulesPage() {
  const [selectedModule, setSelectedModule] = useState(null)
  const [answers, setAnswers] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const testModules = [
    {
      id: 1,
      title: 'SELECT Basics Quiz',
      questions: [
        {
          id: 1,
          question: 'What does SELECT * mean?',
          options: ['Select all rows', 'Select all columns', 'Select all data', 'All of the above'],
          correctAnswer: 3,
        },
        {
          id: 2,
          question: 'Which is the correct SELECT syntax?',
          options: ['SELECT column FROM table', 'SELECT FROM table column', 'FROM table SELECT column', 'table SELECT FROM column'],
          correctAnswer: 0,
        },
      ],
    },
    {
      id: 2,
      title: 'WHERE Clause Mastery',
      questions: [
        {
          id: 1,
          question: 'How do you filter rows with age > 21?',
          options: ['WHERE age > 21', 'FILTER age > 21', 'IF age > 21', 'SELECT age > 21'],
          correctAnswer: 0,
        },
      ],
    },
  ]

  const currentModule = testModules.find(m => m.id === selectedModule)
  
  if (!selectedModule) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Navigation />
        <main className="max-w-6xl mx-auto px-4 pt-24 pb-8">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
            <h1 className="text-4xl font-bold font-mono mb-2 text-primary glow-primary">TEST MODULES</h1>
            <p className="text-muted-foreground">Practice and evaluate your SQL knowledge</p>
          </motion.div>

          <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testModules.map((module, idx) => (
              <motion.button
                key={module.id}
                onClick={() => setSelectedModule(module.id)}
                className="p-6 rounded-lg hologram-panel text-left hover:border-primary transition-all border-2 border-primary/30"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <h3 className="text-xl font-bold font-mono mb-2 text-primary">{module.title}</h3>
                <p className="text-sm text-muted-foreground">{module.questions.length} questions</p>
              </motion.button>
            ))}
          </motion.div>
        </main>
      </div>
    )
  }

  const score = currentModule ? Object.values(answers).filter(a => a !== null).length : 0
  const totalQuestions = currentModule?.questions.length || 0

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="max-w-4xl mx-auto px-4 pt-24 pb-8">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
          {/* Header */}
          <motion.div className="hologram-panel p-6 rounded-xl flex justify-between items-center">
            <h2 className="text-2xl font-bold font-mono text-primary">{currentModule.title}</h2>
            <div className="text-sm font-mono">
              Progress: <span className="text-secondary">{Object.keys(answers).length}/{totalQuestions}</span>
            </div>
          </motion.div>

          {/* Questions */}
          {currentModule.questions.map((question, idx) => (
            <motion.div
              key={question.id}
              className="hologram-panel p-6 rounded-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <h3 className="font-mono font-bold mb-4">{question.question}</h3>
              <div className="space-y-2">
                {question.options.map((option, optIdx) => (
                  <motion.button
                    key={optIdx}
                    onClick={() => setAnswers(prev => ({ ...prev, [question.id]: optIdx }))}
                    className={`w-full p-3 rounded-lg border-2 text-left transition-all font-mono text-sm ${
                      answers[question.id] === optIdx
                        ? 'border-primary bg-primary/20'
                        : 'border-primary/30 hover:border-primary/50'
                    }`}
                    whileHover={{ x: 5 }}
                  >
                    {String.fromCharCode(65 + optIdx)}. {option}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          ))}

          {/* Submit */}
          <motion.div className="flex gap-4">
            <motion.button
              onClick={() => setSelectedModule(null)}
              className="flex-1 game-button border-2 border-secondary text-secondary rounded-lg py-3"
              whileHover={{ scale: 1.05 }}
            >
              BACK
            </motion.button>
            <motion.button
              onClick={() => setSubmitted(true)}
              className="flex-1 game-button bg-primary text-primary-foreground glow-primary rounded-lg py-3"
              whileHover={{ scale: 1.05 }}
            >
              SUBMIT
            </motion.button>
          </motion.div>

          {/* Results */}
          {submitted && (
            <motion.div
              className="hologram-panel p-6 rounded-xl text-center"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
            >
              <div className="text-4xl font-bold text-primary mb-2">
                {score}/{totalQuestions}
              </div>
              <div className="text-lg mb-4">
                {Math.round((score / totalQuestions) * 100)}% Correct
              </div>
              <motion.button
                onClick={() => {
                  setSubmitted(false)
                  setAnswers({})
                }}
                className="game-button bg-secondary text-secondary-foreground rounded-lg px-6 py-2"
                whileHover={{ scale: 1.05 }}
              >
                RETAKE QUIZ
              </motion.button>
            </motion.div>
          )}
        </motion.div>
      </main>
    </div>
  )
}
