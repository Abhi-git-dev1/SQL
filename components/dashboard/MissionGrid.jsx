'use client'

import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'

export default function MissionGrid({ missions }) {
  const router = useRouter()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 },
  }

  const difficultyColor = (level) => {
    if (level === 1) return 'border-green-500/50'
    if (level === 2) return 'border-yellow-500/50'
    return 'border-red-500/50'
  }

  return (
    <div>
      <h2 className="text-2xl font-bold font-mono mb-4 text-primary glow-primary">AVAILABLE MISSIONS</h2>
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {missions.map((mission) => (
          <motion.button
            key={mission.id}
            onClick={() => router.push(`/learn/${mission.id}`)}
            className={`p-4 rounded-lg border-2 ${difficultyColor(mission.difficulty)} bg-card/50 hover:bg-primary/10 transition-all text-left`}
            variants={itemVariants}
            whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(168,85,247,0.3)' }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-mono font-bold">{mission.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">Level {mission.difficulty}</p>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-secondary">{mission.xp} XP</div>
                <div className="text-sm text-muted-foreground">{mission.completed ? '✓ Done' : 'New'}</div>
              </div>
            </div>
          </motion.button>
        ))}
      </motion.div>
    </div>
  )
}
