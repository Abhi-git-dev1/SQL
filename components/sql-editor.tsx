'use client'

import { motion } from 'framer-motion'
import { Play, Copy, Trash2 } from 'lucide-react'

export default function SQLEditor({ query, setQuery, onRunQuery, loading }) {
  const handleCopy = () => {
    navigator.clipboard.writeText(query)
  }

  const handleClear = () => {
    setQuery('')
  }

  return (
    <motion.div
      className="hologram-panel rounded-lg p-6 border-2"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-mono font-bold text-foreground">QUERY EDITOR</h2>
        <div className="flex gap-2">
          <button
            onClick={handleCopy}
            className="p-2 hover:bg-primary/20 rounded transition-all"
            title="Copy query"
          >
            <Copy className="w-4 h-4 text-secondary" />
          </button>
          <button
            onClick={handleClear}
            className="p-2 hover:bg-primary/20 rounded transition-all"
            title="Clear editor"
          >
            <Trash2 className="w-4 h-4 text-red-500" />
          </button>
        </div>
      </div>

      <textarea
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full h-48 bg-card border-2 border-primary/30 rounded-lg p-4 text-cyan-400 font-mono text-sm focus:outline-none focus:border-primary focus:shadow-[0_0_15px_rgba(168,85,247,0.3)] transition-all resize-none"
        spellCheck="false"
      />

      <div className="flex gap-2 mt-4">
        <motion.button
          onClick={onRunQuery}
          disabled={loading}
          className="flex-1 flex items-center justify-center gap-2 bg-primary text-primary-foreground font-mono font-bold py-3 rounded-lg hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed transition-all glow-primary"
          whileHover={{ scale: loading ? 1 : 1.05 }}
          whileTap={{ scale: loading ? 1 : 0.95 }}
        >
          <Play className="w-4 h-4" />
          {loading ? 'EXECUTING...' : 'EXECUTE QUERY'}
        </motion.button>
        <div className="text-xs text-muted-foreground font-mono flex items-center px-3 py-2 bg-card rounded-lg">
          Ctrl + Enter to run
        </div>
      </div>
    </motion.div>
  )
}
