
import { useState } from 'react'
import Header from './Header'
import Icon from './Icon'
import authDairyFarmImage from '../assets/auth-dairy-farm.jpeg'
import { useTranslation } from '../i18n'

const API_BASE_URL = 'http://127.0.0.1:8000'

const modeOptions = [
  {
    id: 'selling',
    title: 'Sell Surplus Feed',
    description: 'List your available feed ingredients, connect with buyers and earn from your agricultural surplus.',
    icon: 'flask',
  },
  {
    id: 'buying',
    title: 'Buy Feed',
    description: 'Discover available feed ingredients, compare sellers and find affordable feed near you.',
    icon: 'store',
  },
  {
    id: 'both',
    title: 'Buy and Sell',
    description: 'Manage your feed requirements and sell your surplus using one account.',
    icon: 'gear',
  },
]

function FarmStoryCard() {
  const { t } = useTranslation()

  return (
    <aside className="auth-story">
      <img src={authDairyFarmImage} alt={t('Dairy cow in a green pasture')} />
      <h2>{t('Better feed decisions, together.')}</h2>
      <p>{t('One PashuFeed account for your livestock, your feed and the people you trade with.')}</p>
    </aside>
  )
}

function AuthField({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  ...inputProps
}) {
  const { t } = useTranslation()

  return (
    <label className="auth-field">
      <span>{t(label)}</span>
      <input
        value={value}
        onChange={onChange}
        placeholder={t(placeholder)}
        type={type}
        {...inputProps}
      />
    </label>
  )
}

function NoticeCard({ title, children, tone = 'info' }) {
  const { t } = useTranslation()

  return (
    <div
      className={`auth-notice ${tone}`}
      role={tone === 'error' ? 'alert' : undefined}
    >
      <strong>{t(title)}</strong>
      <p>{t(children)}</p>
    </div>
  )
}

function OnboardingFlow({
  language,
  setLanguage,
  darkMode,
  setDarkMode,
  onDashboard,
}) {
  const { t } = useTranslation()

  const [screen, setScreen] = useState('choose')
  const [selectedModes, setSelectedModes] = useState([])
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [authError, setAuthError] = useState('')
  const [authLoading, setAuthLoading] = useState(false)
  const [termsAccepted, setTermsAccepted] = useState(false)

  const [location, setLocation] = useState({
    state: 'Rajasthan',
    district: 'Jaipur',
    town: 'Chomu',
    pin: '303702',
    delivery: 'Same as above',
    radius: '25 km',
  })

  const toggleMode = (modeId) => {
    setSelectedModes((modes) =>
      modes.includes(modeId)
        ? modes.filter((item) => item !== modeId)
        : [...modes, modeId]
    )
  }

  const goToCreateAccount = () => {
    setAuthError('')
    setScreen('create-account')
  }

  // Convert selected frontend modes into the backend's supported value.
  const getAccountMode = () => {
    if (
      selectedModes.includes('both') ||
      (selectedModes.includes('buying') &&
        selectedModes.includes('selling'))
    ) {
      return 'both'
    }

    return selectedModes[0] || 'both'
  }

  // Register or log in using the FastAPI authentication endpoints.
  const handleAuth = async (event, isSignIn) => {
    event.preventDefault()

    setAuthError('')
    setAuthLoading(true)

    try {
      const endpoint = isSignIn ? 'login' : 'register'

      const requestBody = isSignIn
        ? {
            phone: phone.trim(),
            password,
          }
        : {
            name: name.trim(),
            phone: phone.trim(),
            email: email.trim() || null,
            password,
            account_mode: getAccountMode(),
          }

      const response = await fetch(
        `${API_BASE_URL}/api/auth/${endpoint}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(requestBody),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        const message = Array.isArray(data.detail)
          ? data.detail.map((item) => item.msg).join(', ')
          : data.detail || 'Authentication failed'

        throw new Error(message)
      }

      if (!data.access_token) {
        throw new Error('Authentication succeeded but no token was returned.')
      }

      // Save JWT for authenticated API requests.
      localStorage.setItem('pashufeed_token', data.access_token)

      if (isSignIn) {
        onDashboard()
      } else {
        setScreen('set-location')
      }
    } catch (error) {
      setAuthError(
        error.message === 'Failed to fetch'
          ? 'Cannot connect to the server. Make sure the backend is running.'
          : error.message
      )
    } finally {
      setAuthLoading(false)
    }
  }

  const titleAndSubtitle = {
    'create-account': [
      'Create your account',
      'One account for buying, selling and managing your animals.',
    ],
    'welcome-back': [
      'Welcome back',
      'Sign in to your PashuFeed account.',
    ],
    'set-location': [
      'Set your location',
      'Choose a delivery area if buying, or a public pickup area if selling.',
    ],
    google: [
      'Continue with Google',
      'This design does not connect to a Google account.',
    ],
  }

  const renderModeSelection = () => (
    <>
      <div className="auth-step-label">
        {t('STEP 01 / CHOOSE YOUR MODE')}
      </div>

      <h1>{t('How would you like to use PashuFeed?')}</h1>

      <p className="auth-description">
        {t('Choose how you want to participate. You can change your preferences anytime.')}
      </p>

      <div className="mode-choice-grid">
        {modeOptions.map((option) => {
          const selected = selectedModes.includes(option.id)

          return (
            <button
              type="button"
              key={option.id}
              className={selected ? 'mode-choice selected' : 'mode-choice'}
              onClick={() => toggleMode(option.id)}
              aria-pressed={selected}
            >
              <span className="mode-choice-top">
                <span className="mode-choice-icon" aria-hidden="true">
                  <Icon name={option.icon} size={22} />
                </span>

                <span className="mode-choice-status">
                  {t(selected ? 'Selected' : 'Select')}
                </span>
              </span>

              <strong>{t(option.title)}</strong>

              <span className="mode-choice-description">
                {t(option.description)}
              </span>
            </button>
          )
        })}
      </div>

      <div className="auth-actions">
        <button
          type="button"
          className="secondary-button"
          onClick={onDashboard}
        >
          {t('Back')}
        </button>

        <button
          type="button"
          className="primary-button"
          disabled={!selectedModes.length}
          onClick={goToCreateAccount}
        >
          {t('Continue')}
        </button>
      </div>

      <NoticeCard title="One account, both options">
        You can enable buying or selling at any time from Settings.
      </NoticeCard>
    </>
  )

  const renderAccountForm = (isSignIn) => (
    <>
      <div className="auth-step-label">
        PASHUFEED&nbsp; / &nbsp;{t('GET STARTED')}
      </div>

      <h1>{t(titleAndSubtitle[screen][0])}</h1>

      <p className="auth-description">
        {t(titleAndSubtitle[screen][1])}
      </p>

      <button
        type="button"
        className="secondary-button google-button"
        onClick={() => setScreen('google')}
      >
        {t('Continue with Google')}
      </button>

      <form
        className="auth-form"
        onSubmit={(event) => handleAuth(event, isSignIn)}
      >
        <h2>
          {t(
            isSignIn
              ? 'Sign in with your phone'
              : 'Sign up with your phone'
          )}
        </h2>

        {!isSignIn && (
          <AuthField
            label="Full name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Your full name"
            required
            minLength={2}
          />
        )}

        <AuthField
          label="Mobile number"
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          placeholder="+91  98••• ••210"
          type="tel"
          required
          minLength={10}
          maxLength={15}
        />

        {!isSignIn && (
          <>
            <AuthField
              label="Email address · optional"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter email address"
              type="email"
            />

            <label className="auth-field">
              <span>{t('Terms and privacy')}</span>

              <span className="terms-field">
                <input
                  type="checkbox"
                  checked={termsAccepted}
                  onChange={(event) =>
                    setTermsAccepted(event.target.checked)
                  }
                  required
                />

                {t('I agree to the Terms of Use and Privacy Policy.')}
              </span>
            </label>
          </>
        )}

        <AuthField
          label="Password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Enter password"
          type="password"
          required
          minLength={8}
          maxLength={128}
        />

        {authError && (
          <NoticeCard title="Authentication error" tone="error">
            {authError}
          </NoticeCard>
        )}

        <button
          type="submit"
          className="primary-button"
          disabled={authLoading}
        >
          {authLoading
            ? 'Please wait...'
            : isSignIn
              ? 'Sign in'
              : 'Create account'}
        </button>
      </form>

      <div className="auth-actions">
        <button
          type="button"
          className="secondary-button"
          onClick={() => {
            setAuthError('')
            setPassword('')
            setScreen(
              isSignIn ? 'create-account' : 'welcome-back'
            )
          }}
        >
          {t(
            isSignIn
              ? 'Create an account'
              : 'Already have an account? Log in'
          )}
        </button>

        {!isSignIn && (
          <button
            type="button"
            className="secondary-button"
            onClick={() => setScreen('choose')}
          >
            {t('Back')}
          </button>
        )}
      </div>
    </>
  )

  const renderInfoState = () => {
    if (screen === 'google') {
      return (
        <>
          <div className="auth-step-label">
            PASHUFEED&nbsp; / &nbsp;{t('GET STARTED')}
          </div>

          <h1>{t(titleAndSubtitle.google[0])}</h1>

          <p className="auth-description">
            {t(titleAndSubtitle.google[1])}
          </p>

          <NoticeCard title="Demo only">
            No identity provider is connected. Google sign-in is not available yet.
          </NoticeCard>

          <div className="auth-actions">
            <button
              type="button"
              className="primary-button"
              onClick={() => setScreen('create-account')}
            >
              {t('Back to sign up')}
            </button>

            <button
              type="button"
              className="secondary-button"
              onClick={() => setScreen('welcome-back')}
            >
              {t('Back to sign in')}
            </button>
          </div>
        </>
      )
    }

    return null
  }

  const renderLocationForm = () => (
    <>
      <div className="auth-step-label">
        PASHUFEED&nbsp; / &nbsp;{t('GET STARTED')}
      </div>

      <h1>{t(titleAndSubtitle['set-location'][0])}</h1>

      <p className="auth-description">
        {t(titleAndSubtitle['set-location'][1])}
      </p>

      <form
        className="auth-form location-form"
        onSubmit={(event) => {
          event.preventDefault()
          onDashboard()
        }}
      >
        <h2>{t('Your area')}</h2>

        <div className="location-grid">
          <AuthField
            label="State"
            value={location.state}
            onChange={(event) =>
              setLocation({ ...location, state: event.target.value })
            }
          />

          <AuthField
            label="District"
            value={location.district}
            onChange={(event) =>
              setLocation({ ...location, district: event.target.value })
            }
          />

          <AuthField
            label="Village or town"
            value={location.town}
            onChange={(event) =>
              setLocation({ ...location, town: event.target.value })
            }
          />

          <AuthField
            label="PIN code"
            value={location.pin}
            onChange={(event) =>
              setLocation({ ...location, pin: event.target.value })
            }
          />

          <AuthField
            label="Preferred delivery location"
            value={location.delivery}
            onChange={(event) =>
              setLocation({ ...location, delivery: event.target.value })
            }
          />

          <label className="auth-field radius-field">
            <span>{t('Preferred search radius')}</span>

            <select
              value={location.radius}
              onChange={(event) =>
                setLocation({ ...location, radius: event.target.value })
              }
            >
              {['10 km', '25 km', '50 km', '100 km'].map((radius) => (
                <option key={radius} value={radius}>
                  {radius.replace(' km', '')} {t('km')}
                </option>
              ))}
            </select>
          </label>

          <AuthField
            label="Public pickup area"
            value={`${location.town}, ${location.district} ${t('district')}`}
            onChange={() => {}}
            readOnly
          />
        </div>

        <p className="auth-help">
          {t('Sellers show approximate area only.')}
        </p>

        <div className="auth-actions inline">
          <button type="submit" className="primary-button">
            {t('Save and continue')}
          </button>
        </div>
      </form>
    </>
  )

  const hasStory = [
    'create-account',
    'welcome-back',
    'google',
  ].includes(screen)

  const page =
    screen === 'choose'
      ? renderModeSelection()
      : screen === 'create-account'
        ? renderAccountForm(false)
        : screen === 'welcome-back'
          ? renderAccountForm(true)
          : screen === 'set-location'
            ? renderLocationForm()
            : renderInfoState()

  return (
    <div
      className={
        darkMode
          ? 'dashboard dark-theme auth-app'
          : 'dashboard auth-app'
      }
    >
      <Header
        language={language}
        setLanguage={setLanguage}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        showWorkspaceControls={false}
        onHomeClick={onDashboard}
      />

      <main
        className={
          screen === 'choose'
            ? 'auth-page choose-page'
            : screen === 'set-location'
              ? 'auth-page location-page'
              : 'auth-page'
        }
      >
        {screen === 'set-location' ? (
          <div className="auth-single-column">{page}</div>
        ) : (
          <>
            <section className="auth-main-column">
              {page}
            </section>

            {hasStory && <FarmStoryCard />}
          </>
        )}
      </main>
    </div>
  )
}

export default OnboardingFlow
