'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import Navigation from '../../../components/Navigation'
import LessonView from '../../../components/learn/LessonView'

export default function LessonPage({ params }) {
  const lessons = {
    1: {
      title: 'SELECT Basics',
      difficulty: 1,
      xp: 100,
      content: [
        'The SELECT statement is the most fundamental SQL command.',
        'It retrieves data from one or more tables.',
        'Basic syntax: SELECT column1, column2 FROM table_name;'
      ],
      examples: [
        { query: 'SELECT * FROM users;', description: 'Retrieve all columns from users table' },
        { query: 'SELECT id, name FROM users;', description: 'Retrieve specific columns' }
      ]
    },
    2: {
      title: 'WHERE Conditions',
      difficulty: 1,
      xp: 150,
      content: [
        'WHERE clause filters rows based on conditions.',
        'Syntax: SELECT * FROM table WHERE condition;',
        'Use operators like =, !=, >, <, >=, <='
      ],
      examples: [
        { query: 'SELECT * FROM users WHERE age > 18;', description: 'Filter users older than 18' },
        { query: 'SELECT * FROM users WHERE status = \'active\';', description: 'Filter by status' }
      ]
    },
    3: {
      title: 'JOIN Operations',
      difficulty: 2,
      xp: 250,
      content: [
        'JOINs combine data from multiple tables.',
        'Types: INNER, LEFT, RIGHT, FULL OUTER',
        'Syntax: SELECT * FROM table1 JOIN table2 ON table1.id = table2.id;'
      ],
      examples: [
        { query: 'SELECT u.name, o.total FROM users u JOIN orders o ON u.id = o.user_id;', description: 'Combine users and orders' }
      ]
    }
  }

  const lesson = lessons[params.id] || lessons[1]
  const [lessonCompleted, setLessonCompleted] = useState(false)

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <main className="max-w-4xl mx-auto px-4 pt-24 pb-8">
        <LessonView lesson={lesson} onComplete={() => setLessonCompleted(true)} />
      </main>
    </div>
  )
}
