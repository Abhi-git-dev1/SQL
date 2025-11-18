'use client'

import { motion } from 'framer-motion'

export default function Confetti() {
  return (
    <>
      {Array(30).fill(0).map((_, i) => (
        <motion.div
          key={i}
          className="fixed w-2 h-2 bg-primary rounded-full pointer-events-none"
          initial={{
            x: Math.random() * window.innerWidth,
            y: -10,
            opacity: 1,
          }}
          animate={{
            y: window.innerHeight,
            opacity: 0,
          }}
          transition={{
            duration: 2 + Math.random(),
            delay: Math.random() * 0.3,
            ease: 'easeIn',
          }}
        />
      ))}
    </>
  )
}
