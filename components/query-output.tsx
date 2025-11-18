'use client'

import { motion } from 'framer-motion'
import { AlertCircle, CheckCircle, Loader } from 'lucide-react'

export default function QueryOutput({ output, error, loading }) {
  return (
    <motion.div
      className="hologram-panel rounded-lg p-6 border-2"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1 }}
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-mono font-bold text-foreground">QUERY RESULTS</h2>
        {loading && <Loader className="w-4 h-4 text-primary animate-spin" />}
        {error && <AlertCircle className="w-5 h-5 text-red-500" />}
        {!error && !loading && output.length > 0 && (
          <CheckCircle className="w-5 h-5 text-green-500" />
        )}
      </div>

      {loading && (
        <div className="flex items-center justify-center py-12 text-muted-foreground">
          <Loader className="w-5 h-5 animate-spin mr-2" />
          <span className="font-mono">Executing query...</span>
        </div>
      )}

      {error && (
        <motion.div
          className="bg-red-500/10 border-2 border-red-500/50 rounded-lg p-4 font-mono text-red-400"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="font-bold mb-2">ERROR</div>
          <div className="text-sm">{error}</div>
        </motion.div>
      )}

      {!error && output.length > 0 && (
        <motion.div
          className="overflow-x-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ staggerChildren: 0.05 }}
        >
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-primary/30">
                {Object.keys(output[0]).map((key) => (
                  <th
                    key={key}
                    className="text-left py-3 px-4 font-mono font-bold text-secondary"
                  >
                    {key.toUpperCase()}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {output.map((row, idx) => (
                <motion.tr
                  key={idx}
                  className="border-b border-primary/20 hover:bg-primary/10 transition-colors"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  {Object.values(row).map((value, colIdx) => (
                    <td key={colIdx} className="py-2 px-4 font-mono text-foreground">
                      {value}
                    </td>
                  ))}
                </motion.tr>
              ))}
            </tbody>
          </table>
          <div className="mt-4 text-xs text-muted-foreground font-mono">
            ✓ {output.length} rows returned
          </div>
        </motion.div>
      )}

      {!error && output.length === 0 && !loading && (
        <div className="text-center py-12 text-muted-foreground font-mono">
          Run a query to see results here
        </div>
      )}
    </motion.div>
  )
}
