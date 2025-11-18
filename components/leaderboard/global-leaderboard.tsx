'use client'

import { motion } from 'framer-motion'
import { Trophy, Crown, Flame, TrendingUp } from 'lucide-react'

export default function GlobalLeaderboard({ type }) {
  const leaderboardData = [
    { rank: 1, username: 'NeoHacker_X', xp: 12500, level: 18, streak: 14, badge: '👑' },
    { rank: 2, username: 'DatabaseMaster', xp: 11850, level: 17, streak: 11, badge: '⚡' },
    { rank: 3, username: 'SQLSamurai_03', xp: 10200, level: 16, streak: 9, badge: '🔥' },
    { rank: 4, username: 'QueryKing', xp: 9750, level: 15, streak: 8, badge: '⭐' },
    { rank: 5, username: 'DataVortex', xp: 8900, level: 14, streak: 7, badge: '💎' },
    { rank: 6, username: 'CyberDune', xp: 8200, level: 13, streak: 5, badge: '🎯' },
    { rank: 7, username: 'DataHacker_01', xp: 7500, level: 12, streak: 7, badge: '🚀' },
    { rank: 8, username: 'JoinMaster', xp: 6850, level: 11, streak: 4, badge: '🏆' },
    { rank: 9, username: 'SelectStudent', xp: 5900, level: 10, streak: 3, badge: '📚' },
    { rank: 10, username: 'ByteNinja', xp: 5100, level: 9, streak: 2, badge: '🥋' },
  ]

  const currentUserRank = 7

  return (
    <motion.div
      className="hologram-panel rounded-lg p-6 border-2"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex items-center gap-3 mb-6">
        <Trophy className="w-6 h-6 text-yellow-400" />
        <h2 className="text-2xl font-mono font-bold text-foreground">TOP HACKERS ({type.toUpperCase()})</h2>
      </div>

      <div className="space-y-2">
        {leaderboardData.map((player, idx) => {
          const isCurrentUser = player.rank === currentUserRank
          const isMedal = player.rank <= 3

          return (
            <motion.div
              key={player.rank}
              className={`p-4 rounded-lg border-2 flex items-center gap-4 ${
                isCurrentUser
                  ? 'border-primary bg-primary/10'
                  : isMedal
                  ? 'border-yellow-500/30 bg-yellow-500/5'
                  : 'border-primary/20 bg-card/50'
              } hover:border-primary/50 transition-all`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ scale: 1.02, x: 5 }}
            >
              {/* Rank Medal */}
              <div className="flex-shrink-0 w-10 text-center">
                {player.rank <= 3 ? (
                  <div className="text-2xl font-bold">
                    {player.rank === 1 ? '🥇' : player.rank === 2 ? '🥈' : '🥉'}
                  </div>
                ) : (
                  <div className="text-lg font-mono font-bold text-secondary">#{player.rank}</div>
                )}
              </div>

              {/* Player Info */}
              <div className="flex-grow">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-mono font-bold text-foreground">{player.username}</h3>
                  <span className="text-lg">{player.badge}</span>
                  {isCurrentUser && (
                    <span className="text-xs font-mono px-2 py-1 bg-primary text-primary-foreground rounded">
                      YOU
                    </span>
                  )}
                </div>
                <div className="flex gap-4 text-xs text-muted-foreground font-mono">
                  <span>LVL {player.level}</span>
                  <span>•</span>
                  <span>{player.xp.toLocaleString()} XP</span>
                </div>
              </div>

              {/* Stats */}
              <div className="flex-shrink-0 flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <Flame className="w-4 h-4 text-red-500" />
                  <span className="font-mono text-sm font-bold text-red-500">{player.streak}</span>
                </div>
                <TrendingUp className="w-5 h-5 text-secondary" />
              </div>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}
