'use client'

import { motion } from 'framer-motion'
import { BookOpen, Search, Download, Bookmark } from 'lucide-react'
import { useState } from 'react'

export default function CheatsheetLibrary() {
  const [searchQuery, setSearchQuery] = useState('')
  const [expandedNote, setExpandedNote] = useState(null)

  const notes = [
    {
      id: 1,
      topic: 'SELECT Basics',
      content: 'SELECT column1, column2 FROM table_name; -- Retrieve specific columns\nSELECT * FROM table_name; -- Retrieve all columns',
      color: 'from-green-500 to-emerald-600',
    },
    {
      id: 2,
      topic: 'WHERE Clause',
      content: 'SELECT * FROM table WHERE condition;\n-- Operators: =, !=, >, <, >=, <=, BETWEEN, LIKE, IN',
      color: 'from-blue-500 to-cyan-600',
    },
    {
      id: 3,
      topic: 'JOIN Operations',
      content: 'INNER JOIN: Returns matching rows\nLEFT JOIN: Returns all from left table\nRIGHT JOIN: Returns all from right table',
      color: 'from-purple-500 to-pink-600',
    },
  ]

  return (
    <motion.div
      className="hologram-panel rounded-lg p-6 border-2"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex items-center gap-2 mb-4">
        <BookOpen className="w-6 h-6 text-primary" />
        <h2 className="text-lg font-mono font-bold text-foreground">CHEATSHEET LIBRARY</h2>
      </div>

      <div className="relative mb-4">
        <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search topics..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2 bg-card border border-primary/30 rounded-lg text-sm font-mono focus:outline-none focus:border-primary"
        />
      </div>

      <div className="space-y-2 max-h-96 overflow-y-auto">
        {notes.map((note) => (
          <motion.div
            key={note.id}
            className="border border-primary/30 rounded-lg overflow-hidden"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <button
              onClick={() => setExpandedNote(expandedNote === note.id ? null : note.id)}
              className={`w-full p-3 text-left flex items-center justify-between bg-gradient-to-r ${note.color} text-white font-mono font-bold hover:opacity-90 transition-all`}
            >
              <span>{note.topic}</span>
              <span>{expandedNote === note.id ? '−' : '+'}</span>
            </button>
            
            {expandedNote === note.id && (
              <motion.div
                className="p-4 bg-card/50 border-t border-primary/30"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <pre className="text-xs text-cyan-400 font-mono mb-3 overflow-x-auto">{note.content}</pre>
                <div className="flex gap-2">
                  <button className="flex-1 text-xs py-1 px-2 bg-primary/20 hover:bg-primary/30 border border-primary/50 rounded flex items-center justify-center gap-1 transition-all">
                    <Download className="w-3 h-3" /> PDF
                  </button>
                  <button className="flex-1 text-xs py-1 px-2 bg-secondary/20 hover:bg-secondary/30 border border-secondary/50 rounded flex items-center justify-center gap-1 transition-all">
                    <Bookmark className="w-3 h-3" /> Save
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
