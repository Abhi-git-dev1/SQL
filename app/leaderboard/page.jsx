'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import Navigation from '../../components/Navigation'
import GlobalLeaderboard from '../../components/leaderboard/GlobalLeaderboard'
import LeaderboardStats from '../../components/leaderboard/LeaderboardStats'

export default function LeaderboardPage() {
  const [timeframe, setTimeframe] = useState('all')

  const players = [
    { id: 1, rank: 1, name: 'ShadowHacker', xp: 125000, level: 42, streak: 45, badge: '★' },
    { id: 2, rank: 2, name: 'QuantumQuery', xp: 98500, level: 38, streak: 32, badge: '◆' },
    { id: 3, rank: 3, name: 'DataNinja', xp: 87300, level: 35, streak: 28, badge: '◇' },
    { id: 4, rank: 4, name: 'SQLMaster', xp: 75200, level: 31, streak: 21, badge: '◀' },
    { id: 5, rank: 5, name: 'ByteWizard', xp: 62100, level: 28, streak: 18, badge: '▲' },
    { id: 6, rank: 6, name: 'CyberScholar', xp: 51800, level: 25, streak: 15, badge: '▼' },
    { id: 7, rank: 7, name: 'DataWrangler', xp: 43200, level: 22, streak: 12, badge: '◎' },
    { id: 8, rank: 8, name: 'QueryKnight', xp: 35100, level: 19, streak: 9, badge: '●' },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <main className="max-w-6xl mx-auto px-4 pt-24 pb-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold font-mono mb-4 text-primary shadow-[0_0_25px_rgba(152,58,235,0.8)]">
            GLOBAL LEADERBOARD
          </h1>
          
          <div className="flex gap-2">
            {['all', 'monthly', 'weekly', 'daily'].map((tf) => (
              <motion.button
                key={tf}
                onClick={() => setTimeframe(tf)}
                className={`px-4 py-2 rounded-lg font-mono text-sm font-bold transition-all ${
                  timeframe === tf
                    ? `bg-primary text-primary-foreground shadow-[0_0_25px_rgba(152,58,235,0.8)]`
                    : 'border border-primary/50 text-foreground hover:border-primary'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {tf.toUpperCase()}
              </motion.button>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <GlobalLeaderboard players={players} />
          </div>

          <div className="space-y-6">
            <LeaderboardStats players={players} />
          </div>
        </div>
      </main>
    </div>
  )
}
