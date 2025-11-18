'use client'

import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <motion.footer
      className="border-t border-border bg-card/50 backdrop-blur-sm mt-12"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-mono font-bold text-primary mb-4">SQLQuest</h3>
            <p className="text-sm text-muted-foreground">Gamified SQL learning platform</p>
          </div>
          
          <div>
            <h4 className="font-mono font-bold text-sm mb-4">PLATFORM</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="/learn" className="hover:text-primary transition-all">Learn</a></li>
              <li><a href="/editor" className="hover:text-primary transition-all">Editor</a></li>
              <li><a href="/quizzes" className="hover:text-primary transition-all">Quizzes</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-mono font-bold text-sm mb-4">COMMUNITY</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="/leaderboard" className="hover:text-primary transition-all">Leaderboard</a></li>
              <li><a href="/progress" className="hover:text-primary transition-all">Progress</a></li>
              <li><a href="/rewards" className="hover:text-primary transition-all">Rewards</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-mono font-bold text-sm mb-4">RESOURCES</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="/cheatsheets" className="hover:text-primary transition-all">Cheatsheets</a></li>
              <li><a href="#" className="hover:text-primary transition-all">Support</a></li>
              <li><a href="#" className="hover:text-primary transition-all">About</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border/50 pt-8 text-center text-sm text-muted-foreground">
          <p>© 2025 SQLQuest. Learn SQL through gamification. Built with React + Framer Motion.</p>
        </div>
      </div>
    </motion.footer>
  )
}
