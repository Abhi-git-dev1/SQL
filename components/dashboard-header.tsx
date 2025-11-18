'use client'

import { motion } from 'framer-motion'
import { User, Shield, Flame } from 'lucide-react'

export default function DashboardHeader() {
  const userData = {
    username: 'DataHacker_01',
    level: 12,
    xp: 4850,
    xpMax: 5000,
    streak: 7,
    rank: 42,
  }

  return (
    <motion.div
      className="hologram-panel rounded-xl p-6 border-2"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <motion.div
            className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center glow-primary"
            whileHover={{ scale: 1.1, rotate: 5 }}
          >
            <User className="w-8 h-8 text-primary-foreground" />
          </motion.div>
          
          <div>
            <h1 className="text-2xl font-mono font-bold text-foreground">{userData.username}</h1>
            <p className="text-secondary text-sm font-mono">DATABASE OPERATIVE</p>
          </div>
        </div>

        <div className="flex gap-8">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary glow-primary font-mono">{userData.level}</div>
            <div className="text-xs text-muted-foreground font-mono uppercase">LEVEL</div>
          </div>
          
          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-red-500" />
            <div>
              <div className="text-2xl font-bold text-red-500 font-mono">{userData.streak}</div>
              <div className="text-xs text-muted-foreground font-mono">STREAK</div>
            </div>
          </div>

          <div className="text-center">
            <div className="text-3xl font-bold text-secondary glow-cyan font-mono">#{userData.rank}</div>
            <div className="text-xs text-muted-foreground font-mono uppercase">RANK</div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
