'use client'

import { motion } from 'framer-motion'

export default function QueryOutput({ result, error, loading }) {
  if (loading) {
    return (
      <motion.div
        className="hologram-panel p-6 rounded-xl text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="text-lg font-mono text-secondary">EXECUTING...</div>
      </motion.div>
    )
  }

  if (error) {
    return (
      <motion.div
        className="hologram-panel p-6 rounded-xl border-2 border-red-500/50 bg-red-500/10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="font-mono font-bold text-red-500">ERROR</div>
        <div className="text-sm mt-2">{error}</div>
      </motion.div>
    )
  }

  if (!result) {
    return (
      <motion.div
        className="hologram-panel p-6 rounded-xl text-center text-muted-foreground"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        Run a query to see results...
      </motion.div>
    )
  }

  return (
    <motion.div
      className="hologram-panel p-6 rounded-xl"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="mb-4">
        <span className="font-mono text-sm text-secondary">
          {result.rowCount} rows | Execution time: {result.executionTime.toFixed(2)}ms
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm font-mono">
          <thead>
            <tr className="border-b border-primary/30">
              {result.rows.length > 0 && Object.keys(result.rows[0]).map((key) => (
                <th key={key} className="text-left p-2 text-primary font-bold">
                  {key.toUpperCase()}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {result.rows.map((row, idx) => (
              <tr key={idx} className="border-b border-border/50 hover:bg-primary/10 transition-all">
                {Object.values(row).map((val, cellIdx) => (
                  <td key={cellIdx} className="p-2 text-foreground">
                    {val}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  )
}
