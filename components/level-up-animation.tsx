'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function LevelUpAnimation({ level, show }) {
  if (!show) return null

  return (
    <motion.div
      className="fixed inset-0 flex items-center justify-center pointer-events-none z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Particles */}
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-primary rounded-full"
          initial={{
            x: 0,
            y: 0,
            opacity: 1,
          }}
          animate={{
            x: (Math.random() - 0.5) * 300,
            y: -Math.random() * 300,
            opacity: 0,
          }}
          transition={{
            duration: 1.5,
            ease: 'easeOut',
          }}
          style={{
            left: '50%',
            top: '50%',
          }}
        />
      ))}

      {/* Main text */}
      <motion.div
        className="text-center"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          className="text-7xl font-mono font-bold text-primary glow-primary mb-4"
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 0.5, repeat: 2 }}
        >
          LEVEL UP
        </motion.div>
        <motion.div
          className="text-5xl font-mono font-bold text-secondary"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {level}
        </motion.div>
      </motion.div>

      {/* Explosion rings */}
      {Array.from({ length: 3 }).map((_, i) => (
        <motion.div
          key={`ring-${i}`}
          className="absolute border-2 border-primary rounded-full"
          initial={{
            width: 100,
            height: 100,
            opacity: 1,
          }}
          animate={{
            width: 400,
            height: 400,
            opacity: 0,
          }}
          transition={{
            duration: 1.5,
            ease: 'easeOut',
            delay: i * 0.2,
          }}
          style={{
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        />
      ))}
    </motion.div>
  )
}
