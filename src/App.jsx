import { useState, useEffect } from 'react'
import { PAGES } from './data/pages.js'
import { tabFromPath, pathFor } from './lib/route.js'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import EURiskExplorer from './components/EURiskExplorer.jsx'
import GPAIExplorer from './components/GPAIExplorer.jsx'
import UKFramework from './components/UKFramework.jsx'
import Comparison from './components/Comparison.jsx'
import Assessment from './components/Assessment.jsx'
import Timeline from './components/Timeline.jsx'
import About from './components/About.jsx'
import Updates from './components/Updates.jsx'
import Footer from './components/Footer.jsx'
import styles from './App.module.css'

const BASE = import.meta.env.BASE_URL

// initialTab is set when pages are prerendered, where there is no address bar.
export default function App({ initialTab }) {
  const [activeTab, setTab] = useState(() => initialTab ?? tabFromPath(window.location.pathname, BASE))

  const show = id => {
    setTab(id)
    document.title = PAGES.find(p => p.id === id).title
    window.scrollTo(0, 0)
  }
  const navigate = id => {
    window.history.pushState(null, '', pathFor(id, BASE))
    show(id)
    window.goatcounter?.count?.({ path: window.location.pathname })
  }

  useEffect(() => {
    const onPopState = () => show(tabFromPath(window.location.pathname, BASE))
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const renderContent = () => {
    switch (activeTab) {
      case 'eu_risk': return <EURiskExplorer />
      case 'gpai': return <GPAIExplorer />
      case 'uk': return <UKFramework />
      case 'compare': return <Comparison />
      case 'timeline': return <Timeline />
      case 'assess': return <Assessment />
      case 'updates': return <Updates />
      case 'about': return <About onNavigate={navigate} />
      default: return <Hero onNavigate={navigate} />
    }
  }

  return (
    <div className={styles.app}>
      <Header activeTab={activeTab} onNavigate={navigate} />
      <main className={styles.main}>
        {renderContent()}
      </main>
      <Footer />
    </div>
  )
}
