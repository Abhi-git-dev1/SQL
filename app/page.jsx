'use client'

import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function Home() {
  const router = useRouter()
  const [stars, setStars] = useState([])

  useEffect(() => {
    const newStars = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
    }))
    setStars(newStars)
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.3 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  }

  return (
    <div className="relative w-full min-h-screen overflow-hidden bg-background transition-all duration-700">
      {/* Space Theme Background */}
      <div className="absolute inset-0 cosmic-grid" />
      
      {/* Animated nebula clouds */}
      <motion.div
        className="absolute top-20 left-10 w-64 h-64 bg-primary/15 rounded-full filter blur-3xl"
        animate={{
          x: [0, 50, 0],
          y: [0, -50, 0],
        }}
        transition={{ duration: 12, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-80 h-80 bg-accent/10 rounded-full filter blur-3xl"
        animate={{
          x: [0, -50, 0],
          y: [0, 50, 0],
        }}
        transition={{ duration: 14, repeat: Infinity, delay: 1 }}
      />

      {/* Stars */}
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute w-1 h-1 bg-white rounded-full"
          style={{ left: `${star.x}%`, top: `${star.y}%` }}
          animate={{
            opacity: [0.3, 1, 0.3],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 3 + Math.random() * 4,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: Math.random() * 3,
          }}
        />
      ))}

      <motion.div
        className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="text-center mb-8">
          <div className="text-5xl md:text-7xl font-mono font-bold mb-4 text-primary shadow-[0_0_25px_rgba(152,58,235,0.8)]">
            SQL<span className="text-secondary">Quest</span>
          </div>
          <p className="text-lg md:text-xl text-muted-foreground font-mono tracking-wider">
            COSMIC REALM INITIALIZED
          </p>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="mb-12 max-w-2xl text-center space-y-4"
        >
          <p className="text-foreground/80 leading-relaxed">
            Explore the cosmic realm and master SQL through nebula-powered challenges and stellar achievements.
          </p>
          <div className="flex gap-2 text-sm font-mono text-secondary/80 justify-center flex-wrap">
            <span className="px-3 py-1 hologram-panel">XP SYSTEM</span>
            <span className="px-3 py-1 hologram-panel">LEVELING</span>
            <span className="px-3 py-1 hologram-panel">ACHIEVEMENTS</span>
            <span className="px-3 py-1 hologram-panel">LEADERBOARD</span>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="flex gap-4 flex-wrap justify-center">
          <motion.button
            onClick={() => router.push('/dashboard')}
            className="game-button bg-primary text-primary-foreground shadow-[0_0_25px_rgba(152,58,235,0.8)] rounded-lg"
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(168,85,247,0.8)' }}
            whileTap={{ scale: 0.95 }}
          >
            Start Mission
          </motion.button>
          <motion.button
            onClick={() => router.push('/pricing')}
            className="game-button border-2 border-secondary text-secondary rounded-lg hover:bg-secondary/10"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Unlock Premium
          </motion.button>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="mt-16 text-center text-sm text-muted-foreground font-mono"
        >
          <p>{'>'} Welcome, Cosmic Explorer. Choose your path...</p>
        </motion.div>
      </motion.div>
    </div>
  )
}
