'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

export default function LessonView({ lesson, onComplete }) {
  const [currentStep, setCurrentStep] = useState(0)
  const [showCompletion, setShowCompletion] = useState(false)

  const handleNext = () => {
    if (currentStep < lesson.content.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      setShowCompletion(true)
      onComplete()
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Header */}
      <motion.div className="hologram-panel p-6 rounded-xl">
        <h1 className="text-3xl font-bold font-mono mb-2 text-primary glow-primary">{lesson.title}</h1>
        <div className="flex gap-4 text-sm font-mono">
          <span>DIFFICULTY: {lesson.difficulty}/3</span>
          <span>REWARD: {lesson.xp} XP</span>
        </div>
      </motion.div>

      {/* Content */}
      <motion.div
        className="hologram-panel p-6 rounded-xl min-h-[300px]"
        key={currentStep}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <p className="text-lg leading-relaxed mb-6">{lesson.content[currentStep]}</p>
        
        {lesson.examples && lesson.examples[currentStep] && (
          <div className="mt-6 p-4 bg-card/50 border border-primary/30 rounded-lg font-mono text-sm">
            <div className="text-secondary mb-2">EXAMPLE:</div>
            <code className="text-foreground">{lesson.examples[currentStep].query}</code>
            <div className="text-muted-foreground text-xs mt-3">{lesson.examples[currentStep].description}</div>
          </div>
        )}
      </motion.div>

      {/* Navigation */}
      <div className="flex justify-between items-center">
        <div className="text-sm text-muted-foreground font-mono">
          STEP {currentStep + 1} / {lesson.content.length}
        </div>
        <motion.button
          onClick={handleNext}
          className="game-button bg-primary text-primary-foreground glow-primary rounded-lg px-6 py-3"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {currentStep === lesson.content.length - 1 ? 'COMPLETE' : 'NEXT'}
        </motion.button>
      </div>

      {/* Completion Modal */}
      {showCompletion && (
        <motion.div
          className="fixed inset-0 flex items-center justify-center bg-black/50 z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.div
            className="hologram-panel p-8 rounded-xl text-center max-w-sm"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
          >
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-2xl font-bold font-mono mb-2 text-primary">MISSION COMPLETE!</h2>
            <p className="mb-6">+{lesson.xp} XP Earned</p>
            <button
              onClick={() => window.history.back()}
              className="game-button bg-primary text-primary-foreground glow-primary rounded-lg px-6 py-2 w-full"
            >
              BACK TO ACADEMY
            </button>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  )
}
