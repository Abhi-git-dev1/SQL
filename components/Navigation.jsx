'use client'

import { motion } from 'framer-motion'
import { useRouter, usePathname } from 'next/navigation'
import { useState } from 'react'

export default function Navigation() {
  const router = useRouter()
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { label: 'Dashboard', href: '/dashboard', icon: '◆' },
    { label: 'Learn', href: '/learn', icon: '◇' },
    { label: 'Editor', href: '/editor', icon: '▲' },
    { label: 'Quizzes', href: '/quizzes', icon: '◀' },
    { label: 'Leaderboard', href: '/leaderboard', icon: '★' },
    { label: 'Progress', href: '/progress', icon: '◎' },
    { label: 'Shop', href: '/shop', icon: '◈' }, // Added Shop link
    { label: 'Pricing', href: '/pricing', icon: '◈' },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-card/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <motion.div
          onClick={() => router.push('/')}
          className="text-2xl font-bold font-mono text-primary cursor-pointer shadow-[0_0_25px_rgba(152,58,235,0.8)]"
          whileHover={{ scale: 1.05 }}
        >
          SQLQuest
        </motion.div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-2">
          {navItems.map((item) => (
            <motion.button
              key={item.href}
              onClick={() => router.push(item.href)}
              className={`px-4 py-2 rounded-lg font-mono text-sm font-bold transition-all ${
                pathname === item.href
                  ? `bg-primary text-primary-foreground shadow-[0_0_25px_rgba(152,58,235,0.8)]`
                  : 'text-foreground hover:bg-primary/20'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {item.icon} {item.label}
            </motion.button>
          ))}
        </div>

        {/* Mobile Menu Toggle */}
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded-lg hover:bg-primary/20"
          whileTap={{ scale: 0.95 }}
        >
          ☰
        </motion.button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-card border-t border-border p-4 space-y-2"
        >
          {navItems.map((item) => (
            <motion.button
              key={item.href}
              onClick={() => {
                router.push(item.href)
                setIsOpen(false)
              }}
              className={`w-full text-left px-4 py-2 rounded-lg font-mono text-sm font-bold transition-all ${
                pathname === item.href
                  ? 'bg-primary text-primary-foreground'
                  : 'text-foreground hover:bg-primary/20'
              }`}
              whileTap={{ scale: 0.95 }}
            >
              {item.icon} {item.label}
            </motion.button>
          ))}
        </motion.div>
      )}
    </nav>
  )
}
