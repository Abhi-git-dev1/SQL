'use client'

import { motion } from 'framer-motion'
import { useState, useRef } from 'react'
import Navigation from '../../components/Navigation'
import SQLEditor from '../../components/editor/SQLEditor'
import QueryOutput from '../../components/editor/QueryOutput'
import DatabaseExplorer from '../../components/editor/DatabaseExplorer'

export default function EditorPage() {
  const [query, setQuery] = useState('SELECT * FROM users;')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const mockDatabases = {
    users: [
      { id: 1, name: 'Alice', email: 'alice@example.com', age: 28 },
      { id: 2, name: 'Bob', email: 'bob@example.com', age: 35 },
      { id: 3, name: 'Charlie', email: 'charlie@example.com', age: 42 },
    ],
    orders: [
      { id: 1, user_id: 1, product: 'Laptop', total: 1299.99 },
      { id: 2, user_id: 2, product: 'Mouse', total: 29.99 },
      { id: 3, user_id: 1, product: 'Keyboard', total: 79.99 },
    ],
    products: [
      { id: 1, name: 'Laptop', price: 1299.99, stock: 15 },
      { id: 2, name: 'Mouse', price: 29.99, stock: 150 },
      { id: 3, name: 'Keyboard', price: 79.99, stock: 75 },
    ],
  }

  const executeQuery = () => {
    setLoading(true)
    setError(null)
    
    setTimeout(() => {
      try {
        const normalizedQuery = query.trim().toUpperCase()
        let queryResult = null

        if (normalizedQuery.startsWith('SELECT')) {
          if (normalizedQuery.includes('FROM USERS')) {
            queryResult = mockDatabases.users
          } else if (normalizedQuery.includes('FROM ORDERS')) {
            queryResult = mockDatabases.orders
          } else if (normalizedQuery.includes('FROM PRODUCTS')) {
            queryResult = mockDatabases.products
          } else {
            throw new Error('Syntax error: Invalid table name')
          }

          if (normalizedQuery.includes('WHERE')) {
            const whereMatch = query.match(/WHERE\s+(.+?)(?:;|$)/i)
            if (whereMatch) {
              const condition = whereMatch[1]
              setError(`Warning: WHERE clauses not fully implemented in mock database`)
            }
          }
        } else if (normalizedQuery.startsWith('INSERT')) {
          throw new Error('Data modification queries (INSERT, UPDATE, DELETE) are not allowed in this sandbox')
        } else if (normalizedQuery.startsWith('DROP')) {
          throw new Error('Schema modification queries are not allowed')
        } else if (normalizedQuery === '') {
          throw new Error('Empty query provided')
        } else {
          throw new Error(`Syntax error: Unrecognized statement`)
        }

        setResult({
          rows: queryResult || [],
          rowCount: queryResult?.length || 0,
          executionTime: Math.random() * 100,
        })
      } catch (err) {
        setError(err.message)
      }
      setLoading(false)
    }, 300)
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <main className="max-w-7xl mx-auto px-4 pt-24 pb-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold font-mono mb-2 text-primary shadow-[0_0_25px_rgba(152,58,235,0.8)]">
            DATABASE TERMINAL
          </h1>
          <p className="text-muted-foreground">Execute SQL queries on mock databases</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          <div className="lg:col-span-3">
            <SQLEditor query={query} setQuery={setQuery} onExecute={executeQuery} loading={loading} />
            <QueryOutput result={result} error={error} loading={loading} />
          </div>

          <DatabaseExplorer databases={mockDatabases} />
        </div>
      </main>
    </div>
  )
}
