'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import Navigation from '../../components/Navigation'
import BadgeCollection from '../../components/rewards/BadgeCollection'
import DailyMissions from '../../components/rewards/DailyMissions'
import SpinWheel from '../../components/rewards/SpinWheel'

export default function RewardsPage() {
  const [playerData, setPlayerData] = useState({
    level: 5,
    coins: 2450,
    badges: 8,
  })

  const badges = [
    { id: 1, name: 'First Query', rarity: 'common', unlocked: true, icon: '✓' },
    { id: 2, name: 'SELECT Master', rarity: 'rare', unlocked: true, icon: '◆' },
    { id: 3, name: '100 XP Club', rarity: 'rare', unlocked: true, icon: '✦' },
    { id: 4, name: 'Join Expert', rarity: 'epic', unlocked: false, icon: '♦' },
    { id: 5, name: 'Query Ninja', rarity: 'epic', unlocked: false, icon: '◇' },
    { id: 6, name: 'SQL Legend', rarity: 'legendary', unlocked: false, icon: '★' },
    { id: 7, name: '7 Day Streak', rarity: 'rare', unlocked: true, icon: '🔥' },
    { id: 8, name: 'Speed Runner', rarity: 'epic', unlocked: false, icon: '⚡' },
  ]

  const dailyMissions = [
    { id: 1, name: 'Complete a Quiz', description: 'Win any battle arena quiz', xp: 100, completed: false },
    { id: 2, name: 'Learn a Module', description: 'Complete one full lesson', xp: 150, completed: true },
    { id: 3, name: 'Daily Spin', description: 'Use the daily spin wheel', xp: 50, completed: false },
    { id: 4, name: 'Perfect Score', description: 'Get 100% on a quiz', xp: 250, completed: false },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <main className="max-w-6xl mx-auto px-4 pt-24 pb-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl font-bold font-mono mb-2 text-primary glow-primary">REWARDS VAULT</h1>
          <p className="text-muted-foreground">Unlock badges, complete daily missions, and spin for treasures</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Stats Cards */}
          {[
            { label: 'LEVEL', value: playerData.level, icon: '⚡' },
            { label: 'COINS', value: playerData.coins, icon: '◆' },
            { label: 'BADGES', value: playerData.badges, icon: '★' },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              className="hologram-panel p-6 rounded-xl text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-sm text-muted-foreground font-mono mb-1">{stat.label}</div>
              <div className="text-3xl font-bold text-primary glow-primary">{stat.value}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <BadgeCollection badges={badges} />
            <DailyMissions missions={dailyMissions} />
          </div>

          {/* Spin Wheel */}
          <div>
            <SpinWheel />
          </div>
        </div>
      </main>
    </div>
  )
}
