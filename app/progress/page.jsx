'use client'

import { motion } from 'framer-motion'
import Navigation from '../../components/Navigation'
import ProgressAnalytics from '../../components/progress/ProgressAnalytics'
import MasteryRings from '../../components/progress/MasteryRings'
import TimelineView from '../../components/progress/TimelineView'

export default function ProgressPage() {
  const playerStats = {
    totalXP: 45000,
    level: 5,
    streak: 12,
    achievements: 8,
    lessonsCompleted: 15,
    quizzesPassed: 12,
  }

  const masteryData = [
    { topic: 'SELECT', mastery: 95, lessons: 3, quizzes: 5 },
    { topic: 'WHERE', mastery: 80, lessons: 2, quizzes: 4 },
    { topic: 'JOIN', mastery: 45, lessons: 1, quizzes: 2 },
    { topic: 'GROUP BY', mastery: 30, lessons: 0, quizzes: 1 },
    { topic: 'SUBQUERIES', mastery: 15, lessons: 0, quizzes: 0 },
    { topic: 'WINDOW', mastery: 5, lessons: 0, quizzes: 0 },
  ]

  const timeline = [
    { date: 'Today', event: 'Completed SELECT Basics', xp: 100 },
    { date: 'Yesterday', event: 'Won Battle Arena Quiz', xp: 250 },
    { date: '2 days ago', event: 'Reached Level 5', xp: 0 },
    { date: '3 days ago', event: 'Completed WHERE Conditions', xp: 150 },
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
          <h1 className="text-4xl font-bold font-mono mb-2 text-primary glow-primary">SKILL OBSERVATORY</h1>
          <p className="text-muted-foreground">Track your SQL mastery and progress</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            <ProgressAnalytics data={masteryData} />
            <TimelineView timeline={timeline} />
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            <MasteryRings data={masteryData} />
            
            {/* Quick Stats */}
            <motion.div
              className="hologram-panel p-6 rounded-xl space-y-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h3 className="font-mono font-bold text-primary mb-4">OVERALL STATS</h3>
              {[
                { label: 'TOTAL XP', value: playerStats.totalXP.toLocaleString(), icon: '✦' },
                { label: 'CURRENT LEVEL', value: playerStats.level, icon: '⚡' },
                { label: 'CURRENT STREAK', value: `${playerStats.streak}d`, icon: '🔥' },
                { label: 'ACHIEVEMENTS', value: playerStats.achievements, icon: '◆' },
              ].map((stat, idx) => (
                <motion.div
                  key={idx}
                  className="flex justify-between items-center p-2 rounded hover:bg-primary/10 transition-all"
                  whileHover={{ x: 5 }}
                >
                  <span className="text-sm text-muted-foreground">{stat.label}</span>
                  <div className="text-right">
                    <span className="font-bold text-primary">{stat.icon}</span>
                    <span className="font-bold ml-2">{stat.value}</span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  )
}
