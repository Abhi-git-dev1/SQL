'use client'

import { motion } from 'framer-motion'
import { ChevronLeft, PlayCircle, BookOpen, Trophy } from 'lucide-react'
import { useState } from 'react'
import LessonView from './lesson-view'

export default function ModuleDetail({ module, onBack }) {
  const [selectedLesson, setSelectedLesson] = useState(null)

  if (selectedLesson !== null) {
    return <LessonView lesson={module.lessons[selectedLesson]} onBack={() => setSelectedLesson(null)} moduleId={module.id} />
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-secondary hover:text-primary mb-6 transition-colors"
      >
        <ChevronLeft className="w-5 h-5" />
        <span className="font-mono">Back to modules</span>
      </button>

      <div className="hologram-panel rounded-lg p-8 border-2 mb-8">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-3xl font-mono font-bold text-primary glow-primary mb-2">
              {module.name}
            </h1>
            <p className="text-muted-foreground">{module.description}</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-secondary font-mono">+{module.xp} XP</div>
            <div className="text-xs text-muted-foreground font-mono">PER LESSON</div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 pt-6 border-t border-primary/20">
          <div>
            <div className="text-2xl font-bold text-primary font-mono">{module.lessons.length}</div>
            <div className="text-xs text-muted-foreground font-mono">LESSONS</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-secondary font-mono">{module.progress}%</div>
            <div className="text-xs text-muted-foreground font-mono">COMPLETE</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-cyan-400 font-mono">~2h</div>
            <div className="text-xs text-muted-foreground font-mono">DURATION</div>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <h2 className="text-xl font-mono font-bold text-foreground mb-4">LESSON SEQUENCE</h2>
        {module.lessons.map((lesson, idx) => (
          <motion.button
            key={idx}
            onClick={() => setSelectedLesson(idx)}
            className="w-full hologram-panel rounded-lg p-4 border-2 text-left hover:border-primary transition-all group"
            whileHover={{ scale: 1.02, x: 10 }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 flex-grow">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/20 group-hover:bg-primary/30">
                    <PlayCircle className="w-5 h-5 text-primary" />
                  </div>
                </div>
                <div className="flex-grow">
                  <h3 className="font-mono font-semibold text-foreground group-hover:text-primary transition-colors">
                    {lesson.title}
                  </h3>
                  <p className="text-xs text-muted-foreground font-mono">⏱ {lesson.duration}</p>
                </div>
              </div>
              <div className="text-xs font-mono text-secondary">LESSON {idx + 1}</div>
            </div>
          </motion.button>
        ))}
      </div>
    </motion.div>
  )
}
