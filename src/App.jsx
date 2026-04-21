import React, { useState, useEffect } from 'react'
import './index.css'
import Header from './components/Header'
import HomePage from './pages/HomePage'
import DashboardPage from './pages/DashboardPage'
import ReportPage from './pages/ReportPage'
import CinematicPage from './pages/CinematicPage'

const PAGES = ['home', 'dashboard', 'report', 'cinematic']

export default function App() {
  const [activePage, setActivePage] = useState(() => {
    const hash = window.location.hash.replace('#', '')
    return PAGES.includes(hash) ? hash : 'home'
  })

  useEffect(() => {
    const onHash = () => {
      const hash = window.location.hash.replace('#', '')
      if (PAGES.includes(hash)) setActivePage(hash)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const navigate = (page) => {
    setActivePage(page)
    window.location.hash = page
    window.scrollTo(0, 0)
  }

  const isCinematic = activePage === 'cinematic'

  return (
    <>
      {!isCinematic && <Header activePage={activePage} navigate={navigate} />}
      <div className="page-enter">
        {activePage === 'home'      && <HomePage navigate={navigate} />}
        {activePage === 'dashboard' && <DashboardPage navigate={navigate} />}
        {activePage === 'report'    && <ReportPage navigate={navigate} />}
        {isCinematic               && <CinematicPage navigate={navigate} />}
      </div>
    </>
  )
}