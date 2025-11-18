'use client'

import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'

export default function MissionGrid() {
  const router = useRouter()
  const missions = [
    { id: 1, title: 'SELECT Basics', difficulty: 'Beginner', xp: 100 },
    { id: 2, title: 'WHERE Clauses', difficulty: 'Beginner', xp: 150 },
    { id: 3, title: 'JOIN Operations', difficulty: 'Intermediate', xp: 300 },
    { id: 4, title: 'Aggregations', difficulty: 'Intermediate', xp: 350 },
    { id: 5, title: 'Subqueries', difficulty: 'Advanced', xp: 500 },
    { id: 6, title: 'Window Functions', difficulty: 'Expert', xp: 750 },
  ]

  return (
    <div>
      <h2 className="text-2xl font-bold font-mono mb-4 text-primary shadow-[0_0_25px_rgba(152,58,235,0.8)]">
        AVAILABLE MISSIONS
      </h2>
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 },
          },
        }}
        initial="hidden"
        animate="visible"
      >
        {missions.map((mission) => (
          <motion.div
            key={mission.id}
            className="hologram-panel p-4 cursor-pointer group"
            whileHover={{ scale: 1.05 }}
            onClick={() => router.push('/learn')}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            <h3 className="font-bold text-foreground mb-2">{mission.title}</h3>
            <p className="text-sm text-muted-foreground mb-2">{mission.difficulty}</p>
            <p className="text-secondary font-mono">+{mission.xp} XP</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
