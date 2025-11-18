'use client'

import { motion } from 'framer-motion'
import { Zap, RotateCcw } from 'lucide-react'
import { useState } from 'react'

export default function SpinWheel() {
  const [isSpinning, setIsSpinning] = useState(false)
  const [spinsLeft, setSpinsLeft] = useState(1)
  const [lastReward, setLastReward] = useState(null)

  const rewards = [
    { label: '50 XP', color: 'from-green-500 to-green-600' },
    { label: '100 XP', color: 'from-blue-500 to-blue-600' },
    { label: 'Badge', color: 'from-purple-500 to-purple-600' },
    { label: '200 XP', color: 'from-yellow-500 to-yellow-600' },
    { label: 'Double XP', color: 'from-red-500 to-red-600' },
    { label: '75 XP', color: 'from-cyan-500 to-cyan-600' },
  ]

  const handleSpin = () => {
    if (spinsLeft === 0 || isSpinning) return

    setIsSpinning(true)
    const randomRotation = Math.random() * 360 + 720
    const randomReward = rewards[Math.floor(Math.random() * rewards.length)]
    
    setTimeout(() => {
      setLastReward(randomReward)
      setIsSpinning(false)
      setSpinsLeft(prev => Math.max(0, prev - 1))
    }, 2000)
  }

  return (
    <motion.div
      className="hologram-panel rounded-lg p-6 border-2 flex flex-col items-center"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
    >
      <div className="flex items-center gap-2 mb-4">
        <RotateCcw className="w-6 h-6 text-yellow-400" />
        <h2 className="text-lg font-mono font-bold text-foreground">SPIN WHEEL</h2>
      </div>

      {/* Wheel Visualization */}
      <motion.div
        className="relative w-32 h-32 mb-4 rounded-full border-4 border-primary overflow-hidden glow-primary"
        animate={isSpinning ? { rotate: 360 + Math.random() * 360 } : {}}
        transition={{ duration: 2, ease: 'easeOut' }}
      >
        {rewards.map((reward, idx) => {
          const angle = (idx / rewards.length) * 360
          return (
            <div
              key={idx}
              className={`absolute inset-0 flex items-center justify-center text-xs font-bold`}
              style={{
                transform: `rotate(${angle}deg)`,
                width: '100%',
                height: '100%',
              }}
            >
              <div
                className={`bg-gradient-to-br ${reward.color} w-full h-full flex items-center justify-center text-white text-xs font-mono`}
                style={{
                  clipPath: 'polygon(50% 0%, 100% 38%, 82% 100%, 50% 85%, 18% 100%, 0% 38%)',
                }}
              >
                {reward.label}
              </div>
            </div>
          )
        })}
        
        {/* Center pointer */}
        <div className="absolute inset-0 flex items-start justify-center">
          <div className="w-0 h-0 border-l-4 border-r-4 border-t-6 border-l-transparent border-r-transparent border-t-red-500 mt-2" />
        </div>
      </motion.div>

      {lastReward && (
        <motion.div
          className="mb-4 p-3 bg-yellow-500/20 border border-yellow-500/50 rounded-lg text-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className="text-xs text-muted-foreground font-mono mb-1">LAST REWARD</div>
          <div className="text-sm font-mono font-bold text-yellow-400">{lastReward.label}</div>
        </motion.div>
      )}

      <div className="text-center mb-4">
        <div className="text-sm font-mono text-muted-foreground">Spins Available</div>
        <div className="text-2xl font-mono font-bold text-primary">{spinsLeft}</div>
      </div>

      <motion.button
        onClick={handleSpin}
        disabled={spinsLeft === 0 || isSpinning}
        className="w-full bg-yellow-500/20 hover:bg-yellow-500/30 disabled:opacity-50 border border-yellow-500/50 text-yellow-400 font-mono font-bold py-2 rounded-lg transition-all flex items-center justify-center gap-2"
        whileHover={spinsLeft > 0 && !isSpinning ? { scale: 1.05 } : {}}
        whileTap={spinsLeft > 0 && !isSpinning ? { scale: 0.95 } : {}}
      >
        <RotateCcw className="w-4 h-4" />
        {isSpinning ? 'SPINNING...' : 'SPIN NOW'}
      </motion.button>

      <div className="text-xs text-muted-foreground font-mono text-center mt-4">
        Spin daily for rewards. Next spin available tomorrow!
      </div>
    </motion.div>
  )
}
