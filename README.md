# SQLQuest - Gamified SQL Learning Platform

A futuristic cyberpunk-themed SQL learning platform built entirely in JSX that makes mastering databases fun and addictive. Learn SQL through an immersive game experience with missions, battles, achievements, and competitive leaderboards across two distinct game worlds.

## Overview

SQLQuest is a fully functional, production-ready gamified SQL learning platform featuring:

- **8 Interactive Pages**: Dashboard, Learning Academy, SQL Editor, Battle Arena, Leaderboard, Progress Analytics, Cheatsheets, and Rewards
- **Dual-World Theme**: Switch instantly between Sky Realm (light mode) and Shadow Realm (dark mode)
- **Real SQL Execution**: Functional query parser with mock database execution and actual error messages
- **Animated UI**: Smooth Framer Motion animations throughout the entire platform
- **Complete Gamification**: XP system, achievements, daily missions, spin wheel, and global leaderboards

## Features

### Learning Experience
- **Dashboard (Game HQ)**: Real-time player stats, XP progress, level tracking, achievements, skill tree, and daily mission overview
- **Training Academy**: 8 progressive SQL modules (SELECT, WHERE, JOIN, GROUP BY, Subqueries, Window Functions, Indexing, Views & Procedures) with interactive lessons and XP rewards
- **Interactive Lessons**: Story-based missions with animated progression and completion celebrations
- **Test Modules**: Practice quizzes with auto-evaluation

### SQL Code Editor (Fully Functional)
- **Real Query Execution**: Execute SQL on 3 mock databases (users, orders, products)
- **Actual Error Messages**: Shows real SQL errors without auto-correction
- **Database Schema Explorer**: View available tables and columns
- **Result Tables**: Formatted output with row counts and execution times
- **Query History**: Copy and clear utilities

### Battle Arena (Gamified Quizzes)
- **Timed Challenges**: 30-second time limit per question
- **Lives System**: Start with 3 hearts, lose one per wrong answer
- **Instant Feedback**: Visual indicators (green for correct, red for wrong)
- **Score Tracking**: Real-time XP and accuracy percentage
- **Results Analysis**: Comprehensive performance metrics

### Analytics & Progress
- **Skill Observatory**: Topic mastery rings with percentage tracking
- **Mastery Heatmaps**: Visual progress across all SQL topics
- **Achievement Timeline**: Date-based milestone tracking
- **Overall Statistics**: Total XP, level, streak, and achievements

### Gamification Elements
- **XP & Leveling**: Earn experience from lessons, quizzes, and missions (50 levels total)
- **Achievement Badges**: Unlock collectible badges with rarity tiers (Common, Rare, Epic, Legendary)
- **Daily Missions**: 4 daily challenges with XP rewards
- **Spin Wheel**: Random daily reward generator with mystery boxes and bonuses
- **Global Leaderboard**: Live rankings with podium, badges, streaks, and player stats

### Additional Features
- **Cheatsheet Library**: Quick reference guides with syntax, examples, and pro tips
- **Bookmarking**: Save favorite cheatsheets for quick access
- **Theme Toggle**: Instant switching between Sky Realm and Shadow Realm aesthetics
- **Mobile Responsive**: Fully functional on all device sizes

## Tech Stack

- **Frontend**: React 18+ with JSX only (no TypeScript)
- **Framework**: Next.js 15+ (App Router)
- **Animations**: Framer Motion
- **Styling**: Tailwind CSS v4 with custom cyberpunk theme
- **UI Framework**: Shadcn UI components
- **Font**: Geist (sans) and Geist Mono

## Project Structure

\`\`\`
app/
├── page.jsx                    # Landing page with theme toggle
├── layout.jsx                  # Root layout
├── globals.css                 # Dual-world theme and styling
├── dashboard/
│   └── page.jsx               # Player dashboard
├── learn/
│   ├── page.jsx               # Learning academy
│   └── [id]/
│       └── page.jsx           # Individual lesson
├── editor/
│   └── page.jsx               # SQL code editor
├── quizzes/
│   └── page.jsx               # Battle arena
├── leaderboard/
│   └── page.jsx               # Global rankings
├── progress/
│   └── page.jsx               # Analytics
├── cheatsheets/
│   └── page.jsx               # Quick reference
├── rewards/
│   └── page.jsx               # Badges & missions
└── test-modules/
    └── page.jsx               # Practice tests

components/
├── Navigation.jsx             # Main navigation
├── footer.jsx                 # Footer
├── confetti.jsx               # Celebration effects
├── dashboard/
│   ├── DashboardHeader.jsx
│   ├── XPBar.jsx
│   ├── MissionGrid.jsx
│   ├── AchievementBadges.jsx
│   └── SkillTree.jsx
├── learn/
│   ├── ModuleCard.jsx
│   └── LessonView.jsx
├── editor/
│   ├── SQLEditor.jsx
│   ├── QueryOutput.jsx
│   └── DatabaseExplorer.jsx
├── quizzes/
│   ├── QuizSelector.jsx
│   ├── BattleArena.jsx
│   ├── QuestionCard.jsx
│   └── BattleResults.jsx
├── leaderboard/
│   ├── GlobalLeaderboard.jsx
│   └── LeaderboardStats.jsx
├── progress/
│   ├── ProgressAnalytics.jsx
│   ├── MasteryRings.jsx
│   └── TimelineView.jsx
├── cheatsheets/
│   └── CheatsheetLibrary.jsx
└── rewards/
    ├── BadgeCollection.jsx
    ├── DailyMissions.jsx
    └── SpinWheel.jsx
\`\`\`

## Getting Started

### Installation

\`\`\`bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open browser to http://localhost:3000
\`\`\`

### Building for Production

\`\`\`bash
npm run build
npm start
\`\`\`

## Dual-World Theme

### Sky Realm (Light Mode)
- Bright neon blues, cyan accents
- Floating island aesthetic
- Crystal and cloud visuals
- Dreamy glow effects

### Shadow Realm (Dark Mode)
- Dark neon purples, hologram panels
- Sci-fi cyberpunk aesthetic
- Glitch effects and shadows
- Futuristic UI styling

Toggle instantly between worlds using the button on the landing page!

## SQL Learning Path

### Beginner Level (1-2)
- SELECT Statement - Basic data retrieval
- WHERE Clause - Data filtering

### Intermediate Level (3-4)
- JOIN Operations - Combining tables
- GROUP BY & HAVING - Data aggregation

### Advanced Level (5-8)
- Subqueries - Nested queries
- Window Functions - Advanced analytics
- Indexes & Performance - Query optimization
- Views & Procedures - Reusable objects

## Mock Databases

Practice SQL on three realistic databases:

**users table**: id, name, email, age
**orders table**: id, user_id, product, total
**products table**: id, name, price, stock

Execute real SELECT queries and get actual results without risk!

## Key Features Explained

### Real SQL Execution
The editor parses SQL queries and executes them against mock in-memory databases. Invalid syntax returns actual error messages instead of auto-correcting.

### Battle Arena System
- Answer questions within 30 seconds
- Lose a life for wrong answers
- Game ends when lives reach zero
- Earn XP based on accuracy
- Perfect scores grant bonus rewards

### Leaderboard
- Animated podium with top 3 rankings
- Individual player cards with stats
- Global, weekly, and daily boards
- Medal indicators and badge collection

### Progress Tracking
- Circular mastery rings show SQL proficiency
- Topic-by-topic breakdown
- Timeline of achievements
- Weak area identification

### Gamification
- 50 achievable levels
- Badges with rarity system
- Streaks for consistency
- Daily mission bonuses
- XP multipliers for challenges

## Animations & Effects

- **Particle effects** on landing page and mission completion
- **XP bar animations** with gradient fills
- **Smooth page transitions** between routes
- **Hover effects** on all interactive elements
- **Glow effects** using CSS shadows
- **Spinning wheel** animations for rewards
- **Podium animations** on leaderboard
- **Question animations** in battle arena

## Customization

Edit `app/globals.css` to modify:
- Color schemes for each realm
- Glow intensities
- Animation timing
- Border styles
- Theme tokens

## Performance Optimizations

- Lazy component loading
- GPU-accelerated animations
- Efficient state management
- Optimized re-renders
- Smooth 60fps transitions

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Future Enhancements

- Database persistence (Supabase/Neon)
- Real SQL execution engine
- Multiplayer battles
- User-generated challenges
- Mobile app version
- Team/guild system
- Advanced analytics dashboard
- Certificate system

## Contributing

Contributions are welcome! Feel free to submit issues and pull requests for improvements.

## License

MIT License - feel free to use this project for educational purposes.

## Support

For issues or questions, please open an issue on GitHub.

---

**SQLQuest**: Master SQL in two dimensions. Choose your realm and start your quest!
\`\`\`
#   S Q L  
 