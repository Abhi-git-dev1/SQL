'use client'

import { motion } from 'framer-motion'
import { ChevronLeft, CheckCircle, Zap } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function LessonView({ lesson, onBack, moduleId }) {
  const [completed, setCompleted] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)

  const handleComplete = () => {
    setCompleted(true)
    setShowConfetti(true)
    setTimeout(() => setShowConfetti(false), 2000)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-secondary hover:text-primary mb-6 transition-colors"
      >
        <ChevronLeft className="w-5 h-5" />
        <span className="font-mono">Back to lessons</span>
      </button>

      <div className="hologram-panel rounded-lg p-8 border-2">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-mono font-bold text-primary">{lesson.title}</h1>
          {completed && (
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              className="flex items-center gap-2 text-green-400"
            >
              <CheckCircle className="w-8 h-8" />
              <span className="font-mono font-bold">COMPLETED</span>
            </motion.div>
          )}
        </div>

        {/* Content area */}
        <div className="space-y-6 mb-8">
          <div className="bg-card/50 rounded-lg p-6 border border-primary/30">
            <h2 className="text-lg font-mono font-bold text-foreground mb-4">CONCEPT EXPLANATION</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              This is where interactive lesson content would be displayed. Learn the fundamentals of this SQL concept through 
              animated examples, interactive diagrams, and step-by-step breakdowns.
            </p>
            <div className="bg-card border border-secondary/30 rounded p-4 font-mono text-sm text-cyan-400">
              {'> Example code and queries go here with syntax highlighting'}
            </div>
          </div>

          <div className="bg-card/50 rounded-lg p-6 border border-primary/30">
            <h2 className="text-lg font-mono font-bold text-foreground mb-4">INTERACTIVE PRACTICE</h2>
            <p className="text-muted-foreground mb-4">
              Try modifying the example code to see how it affects the output. This is your sandbox for experimentation.
            </p>
            <textarea
              className="w-full h-32 bg-card border border-primary/30 rounded p-3 text-cyan-400 font-mono text-sm focus:outline-none focus:border-primary"
              defaultValue="SELECT * FROM students WHERE grade > 90;"
            />
          </div>

          <div className="bg-card/50 rounded-lg p-6 border border-primary/30">
            <h2 className="text-lg font-mono font-bold text-foreground mb-4">KEY TAKEAWAYS</h2>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">→</span>
                <span>Understand the core concept and why it matters</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">→</span>
                <span>Learn common patterns and best practices</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">→</span>
                <span>Practice with real-world scenarios</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex gap-4">
          <button
            onClick={handleComplete}
            disabled={completed}
            className={`flex-1 py-3 px-4 rounded-lg font-mono font-bold uppercase flex items-center justify-center gap-2 transition-all ${
              completed
                ? 'bg-green-500/20 text-green-400 border border-green-500/50'
                : 'bg-primary text-primary-foreground glow-primary hover:scale-105'
            }`}
          >
            <Zap className="w-5 h-5" />
            {completed ? 'LESSON COMPLETED' : 'COMPLETE LESSON'}
          </button>
        </div>
      </div>

      {showConfetti && (
        <motion.div
          className="fixed inset-0 pointer-events-none"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
        >
          {Array.from({ length: 10 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-2xl"
              initial={{ x: 0, y: 0, opacity: 1 }}
              animate={{
                x: (Math.random() - 0.5) * 200,
                y: -100,
                opacity: 0,
              }}
              transition={{ duration: 1.5 }}
              style={{
                left: `${Math.random() * 100}%`,
                top: '50%',
              }}
            >
              ✨
            </motion.div>
          ))}
        </motion.div>
      )}
    </motion.div>
  )
}
