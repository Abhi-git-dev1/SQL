'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import Navigation from '../../components/Navigation'
import DashboardHeader from '../../components/dashboard/DashboardHeader'
import XPBar from '../../components/dashboard/XPBar'
import MissionGrid from '../../components/dashboard/MissionGrid'
import AchievementBadges from '../../components/dashboard/AchievementBadges'
import SkillTree from '../../components/dashboard/SkillTree'

export default function Dashboard() {
  const [playerStats, setPlayerStats] = useState({
    level: 5,
    currentXP: 7500,
    totalXPForLevel: 10000,
    coins: 2450,
    streak: 12,
    totalXP: 45000,
  })

  const [isDarkMode, setIsDarkMode] = useState(true)

  useEffect(() => {
    const isDark = !document.documentElement.classList.contains('light')
    setIsDarkMode(isDark)
  }, [])

  const missions = [
    { id: 1, name: 'SELECT Basics', difficulty: 1, xp: 100, completed: true },
    { id: 2, name: 'WHERE Conditions', difficulty: 1, xp: 150, completed: true },
    { id: 3, name: 'JOIN Operations', difficulty: 2, xp: 250, completed: false },
    { id: 4, name: 'GROUP BY & HAVING', difficulty: 2, xp: 300, completed: false },
    { id: 5, name: 'Subqueries', difficulty: 3, xp: 400, completed: false },
    { id: 6, name: 'Window Functions', difficulty: 3, xp: 500, completed: false },
  ]

  const achievements = [
    { id: 1, name: 'First Query', icon: '✓', rarity: 'common', unlocked: true },
    { id: 2, name: 'SELECT Master', icon: '◆', rarity: 'rare', unlocked: true },
    { id: 3, name: 'Join Expert', icon: '♦', rarity: 'epic', unlocked: false },
    { id: 4, name: 'SQL Legend', icon: '★', rarity: 'legendary', unlocked: false },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground transition-all duration-700">
      <Navigation />
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        <DashboardHeader stats={playerStats} />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            <XPBar stats={playerStats} />
            <MissionGrid missions={missions} />
          </div>
          
          {/* Right Column */}
          <div className="space-y-6">
            <AchievementBadges achievements={achievements} />
            <SkillTree />
          </div>
        </div>
      </main>
    </div>
  )
}
