'use client'

import { motion } from 'framer-motion'

export default function SkillTree() {
  const skills = [
    { name: 'SELECT', level: 3, maxLevel: 5 },
    { name: 'WHERE', level: 2, maxLevel: 5 },
    { name: 'JOIN', level: 1, maxLevel: 5 },
  ]

  return (
    <motion.div
      className="hologram-panel p-6 rounded-xl"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <h3 className="text-lg font-bold font-mono mb-4 text-primary">SKILL TREE</h3>
      <div className="space-y-3">
        {skills.map((skill, idx) => (
          <div key={idx}>
            <div className="flex justify-between mb-1 text-xs font-mono">
              <span>{skill.name}</span>
              <span className="text-secondary">{skill.level}/{skill.maxLevel}</span>
            </div>
            <div className="h-2 bg-card rounded-full overflow-hidden border border-primary/30">
              <motion.div
                className="h-full bg-gradient-to-r from-primary to-secondary"
                initial={{ width: 0 }}
                animate={{ width: `${(skill.level / skill.maxLevel) * 100}%` }}
                transition={{ duration: 1, delay: idx * 0.2 }}
              />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
