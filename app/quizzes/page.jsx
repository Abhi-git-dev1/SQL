'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import Navigation from '../../components/Navigation'
import QuizSelector from '../../components/quizzes/QuizSelector'
import BattleArena from '../../components/quizzes/BattleArena'

export default function QuizzesPage() {
  const [selectedQuiz, setSelectedQuiz] = useState(null)

  const quizzes = [
    { id: 1, name: 'SELECT Basics Battle', difficulty: 1, questions: 5, xp: 100 },
    { id: 2, name: 'WHERE Clause Challenge', difficulty: 1, questions: 5, xp: 150 },
    { id: 3, name: 'JOIN Master Battle', difficulty: 2, questions: 8, xp: 250 },
    { id: 4, name: 'Advanced SQL Arena', difficulty: 3, questions: 10, xp: 500 },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <main className="max-w-6xl mx-auto px-4 pt-24 pb-8">
        {!selectedQuiz ? (
          <>
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-12"
            >
              <h1 className="text-4xl font-bold font-mono mb-2 text-primary shadow-[0_0_25px_rgba(152,58,235,0.8)]">
                BATTLE ARENA
              </h1>
              <p className="text-muted-foreground">Challenge yourself in timed SQL battles</p>
            </motion.div>

            <QuizSelector quizzes={quizzes} onSelect={setSelectedQuiz} />
          </>
        ) : (
          <BattleArena quiz={selectedQuiz} onExit={() => setSelectedQuiz(null)} />
        )}
      </main>
    </div>
  )
}
