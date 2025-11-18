'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import Navigation from '../../components/Navigation'
import CheatsheetLibrary from '../../components/cheatsheets/CheatsheetLibrary'

export default function CheatsheetsPage() {
  const [selectedTopic, setSelectedTopic] = useState(null)

  const cheatsheets = [
    {
      id: 1,
      title: 'SELECT Statement',
      category: 'Basics',
      content: {
        syntax: 'SELECT [DISTINCT] column1, column2 FROM table_name;',
        description: 'Retrieves data from a table. Use * for all columns.',
        examples: [
          'SELECT * FROM users;',
          'SELECT id, name FROM users;',
          'SELECT DISTINCT email FROM users;'
        ],
        tips: [
          'Always specify which columns you need',
          'Use * only when necessary for performance',
          'DISTINCT removes duplicate values'
        ]
      }
    },
    {
      id: 2,
      title: 'WHERE Clause',
      category: 'Filtering',
      content: {
        syntax: 'SELECT * FROM table WHERE condition;',
        description: 'Filters rows based on specified conditions.',
        examples: [
          'WHERE age > 18',
          'WHERE status = \'active\'',
          'WHERE created_at BETWEEN \'2024-01-01\' AND \'2024-12-31\''
        ],
        tips: [
          'Use operators: =, !=, >, <, >=, <=, LIKE, IN, BETWEEN',
          'AND/OR combine multiple conditions',
          'NOT negates a condition'
        ]
      }
    },
    {
      id: 3,
      title: 'JOIN Operations',
      category: 'Combining',
      content: {
        syntax: 'SELECT * FROM table1 JOIN table2 ON condition;',
        description: 'Combines rows from multiple tables.',
        examples: [
          'INNER JOIN - matching rows only',
          'LEFT JOIN - all left rows + matches',
          'RIGHT JOIN - all right rows + matches',
          'FULL OUTER JOIN - all rows from both'
        ],
        tips: [
          'Always use JOIN for relational data',
          'Specify the join condition with ON',
          'Use table aliases for clarity'
        ]
      }
    },
    {
      id: 4,
      title: 'GROUP BY & Aggregation',
      category: 'Advanced',
      content: {
        syntax: 'SELECT column, COUNT(*) FROM table GROUP BY column;',
        description: 'Groups rows and applies aggregate functions.',
        examples: [
          'COUNT(*) - counts rows',
          'SUM(column) - adds values',
          'AVG(column) - calculates average',
          'MIN/MAX(column) - finds extremes'
        ],
        tips: [
          'HAVING filters grouped data',
          'Aggregate functions ignore NULL',
          'GROUP BY must include all non-aggregated columns'
        ]
      }
    },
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
          <h1 className="text-4xl font-bold font-mono mb-2 text-primary glow-primary">CHEATSHEET LIBRARY</h1>
          <p className="text-muted-foreground">Quick reference guides for SQL topics</p>
        </motion.div>

        <CheatsheetLibrary cheatsheets={cheatsheets} />
      </main>
    </div>
  )
}
