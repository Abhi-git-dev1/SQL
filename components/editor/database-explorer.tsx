'use client'

import { motion } from 'framer-motion'
import { Database, Table, ChevronRight } from 'lucide-react'
import { useState } from 'react'

export default function DatabaseExplorer() {
  const [expandedTables, setExpandedTables] = useState({})

  const tables = [
    {
      name: 'students',
      columns: ['id', 'name', 'email', 'grade', 'subject'],
    },
    {
      name: 'courses',
      columns: ['course_id', 'course_name', 'instructor', 'credits'],
    },
    {
      name: 'enrollments',
      columns: ['student_id', 'course_id', 'enrollment_date', 'grade'],
    },
    {
      name: 'instructors',
      columns: ['instructor_id', 'name', 'department', 'email'],
    },
  ]

  const toggleTable = (tableName) => {
    setExpandedTables(prev => ({
      ...prev,
      [tableName]: !prev[tableName],
    }))
  }

  return (
    <motion.div
      className="hologram-panel rounded-lg p-4 border-2 sticky top-24"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="flex items-center gap-2 mb-4">
        <Database className="w-5 h-5 text-primary" />
        <h3 className="font-mono font-bold text-foreground">DATABASE</h3>
      </div>

      <div className="space-y-2">
        {tables.map((table) => (
          <div key={table.name}>
            <button
              onClick={() => toggleTable(table.name)}
              className="w-full flex items-center gap-2 p-2 rounded hover:bg-primary/10 transition-colors text-left"
            >
              <ChevronRight
                className={`w-4 h-4 text-secondary transition-transform ${
                  expandedTables[table.name] ? 'rotate-90' : ''
                }`}
              />
              <Table className="w-4 h-4 text-primary" />
              <span className="text-sm font-mono text-foreground hover:text-primary">
                {table.name}
              </span>
            </button>

            {expandedTables[table.name] && (
              <motion.div
                className="ml-4 space-y-1"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                transition={{ duration: 0.2 }}
              >
                {table.columns.map((column) => (
                  <div
                    key={column}
                    className="text-xs font-mono text-muted-foreground py-1 px-2 rounded hover:bg-primary/10 cursor-pointer hover:text-secondary transition-colors"
                  >
                    • {column}
                  </div>
                ))}
              </motion.div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-primary/20 text-xs text-muted-foreground font-mono">
        <div className="mb-2">HINT: Click table names to explore columns</div>
        <button className="text-primary hover:text-secondary transition-colors">
          View Database Schema →
        </button>
      </div>
    </motion.div>
  )
}
