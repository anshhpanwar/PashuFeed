
import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import OnboardingFlow from './components/OnboardingFlow'
import SellerWorkspace from './components/SellerWorkspace'
import BuyerWorkspace from './components/buyer/BuyerWorkspace'
import { initialDemoAnimals, initialDemoRationPlans } from './data/demoAnimals'
import { LanguageProvider } from './i18n'

const supportedLanguages = ['English', 'Hindi', 'Tamil']

function getSavedLanguage() {
  const savedLanguage = window.localStorage.getItem('pashufeed-language')
  return supportedLanguages.includes(savedLanguage) ? savedLanguage : 'English'
}

function App() {
  const [view, setView] = useState('dashboard')
  const [mode, setMode] = useState('Buying')
  const [language, setLanguage] = useState(getSavedLanguage)
  const [darkMode, setDarkMode] = useState(false)
  const [activeNav, setActiveNav] = useState('Overview')
  const [notice, setNotice] = useState('')
  const [animals, setAnimals] = useState(initialDemoAnimals)
  const [selectedAnimalId, setSelectedAnimalId] = useState('')
  const [rationPlans, setRationPlans] = useState(initialDemoRationPlans)

  const saveAnimal = (details) => {
    const savedAnimal = {
      ...details,
      recordId: details.recordId ?? `animal-${Date.now()}`,
    }
    setAnimals((current) => details.recordId
      ? current.map((animal) => animal.recordId === details.recordId ? savedAnimal : animal)
      : [...current, savedAnimal])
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

  if (view === 'onboarding') {
    return (
      <LanguageProvider language={language}>
        <OnboardingFlow
          language={language}
          setLanguage={changeLanguage}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          onDashboard={() => setView('dashboard')}
        />
      </LanguageProvider>
    )
  }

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
        <Sidebar active={activeNav} setActive={setActiveNav} mode={mode} />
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
            <button type="button" className="demo-notice" onClick={() => setNotice('')}>
              Demo action: {notice}
            </button>
          )}
        </main>
      </div>
    </div>
    </LanguageProvider>
  )
}

export default App
