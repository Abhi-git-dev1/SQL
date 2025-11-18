'use client'

import { motion } from 'framer-motion'

export default function QuestionCard({ question, onAnswer, answered }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  }

  return (
    <motion.div className="space-y-6">
      <motion.div
        className="hologram-panel p-8 rounded-xl"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
      >
        <h2 className="text-2xl font-bold font-mono text-primary mb-2">
          {question.question}
        </h2>
      </motion.div>

      <motion.div
        className="space-y-3"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {question.options.map((option, idx) => (
          <motion.button
            key={idx}
            onClick={() => onAnswer(idx)}
            disabled={answered}
            className={`w-full p-4 text-left rounded-lg border-2 font-mono font-bold transition-all ${
              answered
                ? idx === question.correct
                  ? 'border-green-500/80 bg-green-500/20 text-green-200'
                  : 'border-red-500/50 bg-red-500/10 text-red-200 opacity-50'
                : 'border-primary/50 bg-card/50 hover:border-primary hover:bg-primary/20'
            }`}
            variants={itemVariants}
            whileHover={!answered ? { scale: 1.02, x: 5 } : {}}
            whileTap={!answered ? { scale: 0.98 } : {}}
          >
            <span className="text-secondary">{String.fromCharCode(65 + idx)}.</span> {option}
          </motion.button>
        ))}
      </motion.div>
    </motion.div>
  )
}
