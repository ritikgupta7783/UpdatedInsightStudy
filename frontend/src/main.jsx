import { StrictMode, useEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, useLocation } from 'react-router-dom'
import { initializeAnalytics, trackPageView } from './lib/analytics.js'

initializeAnalytics()

function AnalyticsRouteTracker() {
  const { pathname } = useLocation()
  const previousPath = useRef(null)

  useEffect(() => {
    if (previousPath.current === pathname) return

    previousPath.current = pathname
    trackPageView(pathname)
  }, [pathname])

  return null
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AnalyticsRouteTracker />
      <App />
    </BrowserRouter>
  </StrictMode>,
)
