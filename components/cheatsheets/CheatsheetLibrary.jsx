'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'

export default function CheatsheetLibrary({ cheatsheets }) {
  const [expandedId, setExpandedId] = useState(null)
  const [bookmarked, setBookmarked] = useState({})

  const toggleBookmark = (id) => {
    setBookmarked(prev => ({ ...prev, [id]: !prev[id] }))
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <motion.div
      className="space-y-4"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {cheatsheets.map((sheet) => (
        <motion.div
          key={sheet.id}
          className="hologram-panel p-6 rounded-xl"
          variants={itemVariants}
        >
          <motion.button
            onClick={() => setExpandedId(expandedId === sheet.id ? null : sheet.id)}
            className="w-full text-left"
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <h3 className="text-lg font-bold font-mono mb-1 text-primary">{sheet.title}</h3>
                <p className="text-sm text-muted-foreground">{sheet.content.description}</p>
              </div>
              <div className="flex gap-2 ml-4">
                <motion.button
                  onClick={(e) => {
                    e.stopPropagation()
                    toggleBookmark(sheet.id)
                  }}
                  className={`px-3 py-2 rounded ${bookmarked[sheet.id] ? 'text-yellow-400' : 'text-muted-foreground'}`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  ⭐
                </motion.button>
                <span className="text-secondary">{expandedId === sheet.id ? '▼' : '▶'}</span>
              </div>
            </div>
          </motion.button>

          <AnimatePresence>
            {expandedId === sheet.id && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="mt-4 pt-4 border-t border-primary/30 space-y-4"
              >
                {/* Syntax */}
                <div>
                  <div className="text-sm font-mono text-secondary mb-2">SYNTAX</div>
                  <code className="block p-3 bg-card/50 rounded border border-primary/30 text-foreground overflow-x-auto">
                    {sheet.content.syntax}
                  </code>
                </div>

                {/* Examples */}
                <div>
                  <div className="text-sm font-mono text-secondary mb-2">EXAMPLES</div>
                  <div className="space-y-2">
                    {sheet.content.examples.map((example, idx) => (
                      <code
                        key={idx}
                        className="block p-2 bg-card/50 rounded border border-primary/30 text-foreground text-sm"
                      >
                        {example}
                      </code>
                    ))}
                  </div>
                </div>

                {/* Tips */}
                <div>
                  <div className="text-sm font-mono text-secondary mb-2">PRO TIPS</div>
                  <ul className="space-y-1 text-sm">
                    {sheet.content.tips.map((tip, idx) => (
                      <li key={idx} className="flex gap-2">
                        <span className="text-primary">▸</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ))}
    </motion.div>
  )
}
