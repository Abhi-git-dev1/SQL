'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

export default function SpinWheel() {
  const [isSpinning, setIsSpinning] = useState(false)
  const [rotation, setRotation] = useState(0)
  const [lastReward, setLastReward] = useState(null)

  const rewards = [
    { name: '50 XP', value: 50 },
    { name: '100 Coins', value: 100 },
    { name: 'Badge', value: 'badge' },
    { name: '200 XP', value: 200 },
    { name: 'Mystery Box', value: 'mystery' },
    { name: '50 Coins', value: 50 },
  ]

  const handleSpin = () => {
    if (isSpinning) return

    setIsSpinning(true)
    const randomReward = Math.floor(Math.random() * rewards.length)
    const newRotation = rotation + (360 * 5) + (randomReward * 60)
    
    setRotation(newRotation)
    
    setTimeout(() => {
      setLastReward(rewards[randomReward])
      setIsSpinning(false)
    }, 3000)
  }

  return (
    <motion.div
      className="hologram-panel p-6 rounded-xl flex flex-col items-center"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <h3 className="text-lg font-bold font-mono mb-6 text-primary">DAILY SPIN</h3>
      
      {/* Wheel */}
      <div className="relative w-40 h-40 mb-6">
        <motion.div
          className="absolute inset-0 rounded-full border-4 border-primary/50"
          animate={{ rotate: rotation }}
          transition={{ duration: 3, ease: 'easeOut' }}
        >
          {rewards.map((reward, idx) => {
            const angle = (idx * 360) / rewards.length
            return (
              <div
                key={idx}
                className="absolute w-full h-full flex items-start justify-center pt-2"
                style={{ transform: `rotate(${angle}deg)` }}
              >
                <div
                  className="text-xs font-bold text-center px-2"
                  style={{ transform: `rotate(${-angle}deg)` }}
                >
                  {reward.name}
                </div>
              </div>
            )
          })}
        </motion.div>
        
        {/* Center */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-8 h-8 rounded-full bg-primary/80 glow-primary" />
        </div>
        
        {/* Pointer */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-2 text-2xl">▼</div>
      </div>

      {/* Reward Display */}
      {lastReward && (
        <motion.div
          className="mb-6 p-4 rounded-lg bg-primary/20 border-2 border-primary/50 text-center"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
        >
          <div className="text-sm text-muted-foreground">You won:</div>
          <div className="text-xl font-bold text-primary mt-1">{lastReward.name}</div>
        </motion.div>
      )}

      {/* Spin Button */}
      <motion.button
        onClick={handleSpin}
        disabled={isSpinning}
        className="w-full game-button bg-secondary text-secondary-foreground glow-cyan rounded-lg py-3 font-bold disabled:opacity-50"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {isSpinning ? 'SPINNING...' : 'SPIN NOW'}
      </motion.button>
    </motion.div>
  )
}
