'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'

export default function DatabaseExplorer({ databases }) {
  const [expandedTable, setExpandedTable] = useState(null)

  return (
    <motion.div
      className="hologram-panel p-6 rounded-xl h-fit"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h3 className="font-mono font-bold text-primary mb-4">DATABASE SCHEMA</h3>
      
      <div className="space-y-2">
        {Object.entries(databases).map(([tableName, rows]) => (
          <div key={tableName}>
            <motion.button
              onClick={() => setExpandedTable(expandedTable === tableName ? null : tableName)}
              className="w-full text-left p-2 rounded hover:bg-primary/10 transition-all font-mono text-sm font-bold"
              whileHover={{ x: 5 }}
            >
              ▶ {tableName.toUpperCase()}
            </motion.button>

            <AnimatePresence>
              {expandedTable === tableName && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="pl-4 space-y-1 text-xs text-muted-foreground overflow-hidden"
                >
                  {rows.length > 0 && Object.keys(rows[0]).map((col) => (
                    <div key={col} className="font-mono">
                      {col}
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
