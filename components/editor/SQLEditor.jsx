'use client'

import { motion } from 'framer-motion'

export default function SQLEditor({ query, setQuery, onExecute, loading }) {
  return (
    <motion.div
      className="hologram-panel p-6 rounded-xl mb-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex justify-between items-center mb-4">
        <label className="font-mono font-bold">SQL QUERY EDITOR</label>
        <div className="flex gap-2">
          <button
            onClick={() => setQuery('')}
            className="px-3 py-1 rounded text-sm font-mono bg-card hover:bg-primary/20 transition-all"
          >
            CLEAR
          </button>
          <button
            onClick={() => navigator.clipboard.writeText(query)}
            className="px-3 py-1 rounded text-sm font-mono bg-card hover:bg-primary/20 transition-all"
          >
            COPY
          </button>
        </div>
      </div>
      
      <textarea
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full h-32 p-4 bg-card border border-primary/30 rounded-lg font-mono text-sm text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50"
        placeholder="Enter SQL query..."
      />

      <motion.button
        onClick={onExecute}
        disabled={loading}
        className="mt-4 w-full game-button bg-secondary text-secondary-foreground glow-cyan rounded-lg py-3 font-bold disabled:opacity-50"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {loading ? 'EXECUTING...' : 'EXECUTE QUERY'}
      </motion.button>
    </motion.div>
  )
}
