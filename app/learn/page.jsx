'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import Navigation from '../../components/Navigation'
import ModuleCard from '../../components/learn/ModuleCard'

export default function LearnPage() {
  const modules = [
    { id: 1, name: 'SELECT Basics', difficulty: 1, xp: 100, description: 'Learn the fundamentals of SELECT queries', completed: true },
    { id: 2, name: 'WHERE Conditions', difficulty: 1, xp: 150, description: 'Master filtering with WHERE clauses', completed: true },
    { id: 3, name: 'JOIN Operations', difficulty: 2, xp: 250, description: 'Combine data from multiple tables', completed: false },
    { id: 4, name: 'GROUP BY & HAVING', difficulty: 2, xp: 300, description: 'Aggregate and filter grouped data', completed: false },
    { id: 5, name: 'Subqueries', difficulty: 3, xp: 400, description: 'Use queries within queries', completed: false },
    { id: 6, name: 'Window Functions', difficulty: 3, xp: 500, description: 'Advanced row-by-row analysis', completed: false },
    { id: 7, name: 'Indexes & Performance', difficulty: 3, xp: 400, description: 'Optimize query performance', completed: false },
    { id: 8, name: 'Views & Procedures', difficulty: 2, xp: 350, description: 'Create reusable database objects', completed: false },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <main className="max-w-6xl mx-auto px-4 pt-24 pb-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl font-bold font-mono mb-2 text-primary shadow-[0_0_25px_rgba(152,58,235,0.8)]">
            TRAINING ACADEMY
          </h1>
          <p className="text-muted-foreground">Master SQL through progressive story-based missions</p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {modules.map((module) => (
            <ModuleCard key={module.id} module={module} />
          ))}
        </motion.div>
      </main>
    </div>
  )
}
