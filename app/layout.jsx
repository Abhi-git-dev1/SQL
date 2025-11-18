import './globals.css'

export const metadata = {
  title: 'SQLQuest - Gamified SQL Learning Platform',
  description: 'Learn SQL through an immersive dual-world cyberpunk game experience with XP, levels, and achievements',
  generator: 'v0.app',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className="font-sans antialiased bg-background text-foreground">
        {children}
      </body>
    </html>
  )
}
