'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import { Code, Zap, Award, Users, BookOpen, BarChart3, Settings } from 'lucide-react'

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: Zap },
  { href: '/learn', label: 'Learn', icon: BookOpen },
  { href: '/editor', label: 'Editor', icon: Code },
  { href: '/quizzes', label: 'Battle', icon: Award },
  { href: '/leaderboard', label: 'Leaderboard', icon: Users },
  { href: '/progress', label: 'Progress', icon: BarChart3 },
]

export default function Navigation() {
  const pathname = usePathname()

  return (
    <nav className="bg-sidebar border-b border-sidebar-border sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 max-w-7xl">
        <div className="flex items-center justify-between mb-4">
          <Link href="/" className="text-2xl font-mono font-bold text-primary glow-primary">
            SQL<span className="text-secondary">Quest</span>
          </Link>
        </div>
        
        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 flex-wrap">
          {navItems.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href
            return (
              <motion.div key={href} whileHover={{ scale: 1.05 }}>
                <Link
                  href={href}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-sidebar-primary text-sidebar-primary-foreground glow-primary'
                      : 'text-sidebar-foreground hover:bg-sidebar-accent/20'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{label}</span>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
