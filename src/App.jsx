import { useEffect, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Departments from './components/Departments'
import BookingSystem from './components/BookingSystem'
import EmergencyBanner from './components/EmergencyBanner'
import InfoCards from './components/InfoCards'
import Footer from './components/Footer'

function getInitialTheme() {
  if (typeof window === 'undefined') return false
  const stored = window.localStorage.getItem('cc-theme')
  if (stored) return stored === 'dark'
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

export default function App() {
  const [darkMode, setDarkMode] = useState(getInitialTheme)

  useEffect(() => {
    const root = document.documentElement
    if (darkMode) {
      root.classList.add('dark')
      window.localStorage.setItem('cc-theme', 'dark')
    } else {
      root.classList.remove('dark')
      window.localStorage.setItem('cc-theme', 'light')
    }
  }, [darkMode])

  const scrollToBooking = () => {
    const el = document.getElementById('book')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="min-h-screen bg-surface-light font-sans text-slate-800 antialiased transition-colors duration-300 dark:bg-surface-dark dark:text-slate-100">
      <Header
        darkMode={darkMode}
        onToggleDark={() => setDarkMode((v) => !v)}
        onBookNow={scrollToBooking}
      />
      <main>
        <Hero onBookNow={scrollToBooking} />
        <Departments />
        <BookingSystem />
        <EmergencyBanner />
        <InfoCards />
      </main>
      <Footer />
    </div>
  )
}
