
import { useEffect, useState } from 'react'
import './App.css'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import OnboardingFlow from './components/OnboardingFlow'
import SellerWorkspace from './components/SellerWorkspace'
import BuyerWorkspace from './components/buyer/BuyerWorkspace'
import { initialDemoRationPlans } from './data/demoAnimals'
import { demoListings } from './data/demoListings'
import { LanguageProvider } from './i18n'


const API = 'http://127.0.0.1:8000'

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

  const [animals, setAnimals] = useState([])
  const [ingredients, setIngredients] = useState(demoListings)
  const [selectedAnimalId, setSelectedAnimalId] = useState('')
  const [rationPlans, setRationPlans] = useState(initialDemoRationPlans)

  useEffect(() => {
    fetch(`${API}/animals/`)
      .then((response) => {
        if (!response.ok) throw new Error('Could not load animals')
        return response.json()
      })
      .then(setAnimals)
      .catch((error) => setNotice(error.message))
  }, [])

  useEffect(() => {
    fetch(`${API}/ingredients/`)
      .then((response) => {
        if (!response.ok) throw new Error('Could not load ingredients')
        return response.json()
      })
      .then((data) => {
        setIngredients(data.map((item) => {
          const image = demoListings.find(
            (demo) => demo.name.toLowerCase() === item.name.toLowerCase()
          )?.image

          return {
            ...item,
            price: `₹${item.pricePerKg}/kg`,
            availability: `${item.availableQuantityKg} kg available`,
            report: item.reportAvailable ? 'Report available' : 'No report',
            image,
          }
        }))
      })
      .catch((error) => setNotice(error.message))
  }, [])

  const saveAnimal = async (details) => {
    const isEditing = Boolean(details.recordId)

    const url = isEditing
      ? `${API}/animals/${details.recordId}`
      : `${API}/animals/`

    const response = await fetch(url, {
      method: isEditing ? 'PUT' : 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(details),
    })

    const savedAnimal = await response.json()

    if (!response.ok) {
      throw new Error(savedAnimal.detail || 'Could not save animal')
    }

    setAnimals((current) =>
      isEditing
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
                ingredients={ingredients}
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
                ingredients={ingredients}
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
          </main>
        </div>
      </div>
    </LanguageProvider>
  )
}

export default App
