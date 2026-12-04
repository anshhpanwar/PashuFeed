
import { useState, useEffect } from 'react'
import './App.css'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import OnboardingFlow from './components/OnboardingFlow'
import SellerWorkspace from './components/SellerWorkspace'
import BuyerWorkspace from './components/buyer/BuyerWorkspace'
import { initialDemoRationPlans } from './data/demoAnimals'
import { LanguageProvider } from './i18n'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://pashufeed.onrender.com'

const supportedLanguages = ['English', 'Hindi', 'Tamil']

function getSavedLanguage() {
  const savedLanguage = window.localStorage.getItem('pashufeed-language')

  return supportedLanguages.includes(savedLanguage)
    ? savedLanguage
    : 'English'
}

function App() {
  // Check authentication before deciding which screen to show.
  const [view, setView] = useState('checking')
  const [currentUser, setCurrentUser] = useState(null)

  const [mode, setMode] = useState('Buying')
  const [language, setLanguage] = useState(getSavedLanguage)
  const [darkMode, setDarkMode] = useState(false)
  const [activeNav, setActiveNav] = useState('Overview')
  const [notice, setNotice] = useState('')

  // Existing demo workspace data is preserved for now.
  const [animals, setAnimals] = useState([])
  const [selectedAnimalId, setSelectedAnimalId] = useState('')
  const [rationPlans, setRationPlans] = useState(initialDemoRationPlans)

  // Restore an existing login session.
  useEffect(() => {
    let cancelled = false

    const checkSession = async () => {
      const token = localStorage.getItem('pashufeed_token')

      if (!token) {
        if (!cancelled) setView('onboarding')
        return
      }

      try {
        const response = await fetch(`${API_BASE_URL}/api/auth/me`, {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        if (!response.ok) {
          localStorage.removeItem('pashufeed_token')

          if (!cancelled) {
            setCurrentUser(null)
            setView('onboarding')
          }

          return
        }

        const user = await response.json()

        if (!cancelled) {
          setCurrentUser(user)
          setView('dashboard')
        }
      } catch (error) {
        console.error('Session verification failed:', error)

        // Keep the token if the backend is temporarily unavailable.
        // The user can retry after the backend starts.
        if (!cancelled) {
          setView('onboarding')
        }
      }
    }

    checkSession()

    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    if (view !== 'dashboard') return

    let cancelled = false

    const loadAnimals = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/animals/`)
        if (!response.ok) throw new Error('Could not load animals')

        const data = await response.json()
        if (!cancelled) setAnimals(data)
      } catch (error) {
        console.error('Animal loading failed:', error)
        if (!cancelled) setNotice('Could not load animals from the server')
      }
    }

    loadAnimals()

    return () => {
      cancelled = true
    }
  }, [view])

  const handleLoginSuccess = async () => {
    const token = localStorage.getItem('pashufeed_token')

    if (!token) {
      setView('onboarding')
      return
    }

    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/me`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        localStorage.removeItem('pashufeed_token')
        setCurrentUser(null)
        setView('onboarding')
        return
      }

      const user = await response.json()
      setCurrentUser(user)
      setView('dashboard')
    } catch (error) {
      console.error('Could not verify login:', error)
      setView('onboarding')
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('pashufeed_token')
    setCurrentUser(null)
    setView('onboarding')
  }

  const saveAnimal = async (details) => {
    const isUpdate = details.recordId != null
    const url = isUpdate
      ? `${API_BASE_URL}/api/animals/${details.recordId}`
      : `${API_BASE_URL}/api/animals/`

    const response = await fetch(url, {
      method: isUpdate ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(details),
    })

    if (!response.ok) {
      const message = await response.text()
      throw new Error(message || 'Could not save animal')
    }

    const savedAnimal = await response.json()

    setAnimals((current) =>
      isUpdate
        ? current.map((animal) =>
            animal.recordId === savedAnimal.recordId ? savedAnimal : animal
          )
        : [...current, savedAnimal]
    )

    return savedAnimal
  }

  const saveRationPlan = (details) => {
    const plan = {
      ...details,
      id: `draft-${Date.now()}`,
      title: `${details.animal.name} · feed profile`,
      createdAt: new Date().toISOString(),
    }

    setRationPlans((current) => [plan, ...current])
    return plan
  }

  const handleAction = (action, listing) => {
    setNotice(listing ? `${action}: ${listing.name}` : action)
  }

  const changeMode = (nextMode) => {
    setMode(nextMode)
    setActiveNav('Overview')
  }

  const changeLanguage = (nextLanguage) => {
    if (!supportedLanguages.includes(nextLanguage)) return

    window.localStorage.setItem('pashufeed-language', nextLanguage)
    setLanguage(nextLanguage)
  }

  // Show a loading screen while checking the saved session.
  if (view === 'checking') {
    return (
      <div className="auth-app" style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        Checking your session...
      </div>
    )
  }

  // Authentication / onboarding screen.
  if (view === 'onboarding') {
    return (
      <LanguageProvider language={language}>
        <OnboardingFlow
          language={language}
          setLanguage={changeLanguage}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          onDashboard={handleLoginSuccess}
        />
      </LanguageProvider>
    )
  }

  // Main application dashboard.
  return (
    <LanguageProvider language={language}>
      <div className={darkMode ? 'dashboard dark-theme' : 'dashboard'}>
        <Header
          mode={mode}
          setMode={changeMode}
          language={language}
          setLanguage={changeLanguage}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          onProfileClick={() => setView('onboarding')}
        />

        <div className="application-layout">
          <Sidebar
            active={activeNav}
            setActive={setActiveNav}
            mode={mode}
          />

          <main className="screen-content">
            {mode === 'Selling' ? (
              <SellerWorkspace
                activeNav={activeNav}
                setActiveNav={setActiveNav}
                animals={animals}
                selectedAnimalId={selectedAnimalId}
                setSelectedAnimalId={setSelectedAnimalId}
                plans={rationPlans}
                onSaveAnimal={saveAnimal}
                onSavePlan={saveRationPlan}
              />
            ) : (
              <BuyerWorkspace
                activeNav={activeNav}
                setActiveNav={setActiveNav}
                onAction={handleAction}
                animals={animals}
                selectedAnimalId={selectedAnimalId}
                setSelectedAnimalId={setSelectedAnimalId}
                plans={rationPlans}
                onSaveAnimal={saveAnimal}
                onSavePlan={saveRationPlan}
              />
            )}

            {notice && (
              <button
                type="button"
                className="demo-notice"
                onClick={() => setNotice('')}
              >
                Demo action: {notice}
              </button>
            )}

            {currentUser && (
              <div style={{ display: 'none' }}>
                {currentUser.name}
              </div>
            )}
          </main>
        </div>
      </div>
    </LanguageProvider>
  )
}

export default App
