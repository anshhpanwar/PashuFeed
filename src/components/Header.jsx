import leafLeft from '../assets/leaf-left.svg'
import leafStem from '../assets/leaf-stem.svg'
import Icon from './Icon'
import { useTranslation } from '../i18n'

function Brand({ onClick }) {
  const content = (
    <>
      <div className="brand-mark">
        <img src={leafLeft} alt="" className="brand-leaf" />
        <img src={leafStem} alt="" className="brand-stem" />
      </div>
      <span>PashuFeed</span>
    </>
  )

  if (onClick) {
    return <button type="button" className="brand brand-button" onClick={onClick}>{content}</button>
  }

  return (
    <div className="brand">
      {content}
    </div>
  )
}

function Header({
  mode,
  setMode,
  language,
  setLanguage,
  darkMode,
  setDarkMode,
  showWorkspaceControls = true,
  onHomeClick,
  onProfileClick,
}) {
  const { t } = useTranslation()
  return (
    <header className={showWorkspaceControls ? 'app-header' : 'app-header public-header'}>
      <Brand onClick={onHomeClick} />
      <div className="header-actions">
        {showWorkspaceControls && (
          <div className="mode-switcher" aria-label={t('Marketplace mode')}>
            {['Selling', 'Buying'].map((item) => (
              <button
                type="button"
                className={mode === item ? 'mode-button active' : 'mode-button'}
                onClick={() => setMode(item)}
                key={item}
              >
                {t(item)}
              </button>
            ))}
          </div>
        )}
        <label className="utility-button language-button">
          <Icon name="language" size={16} />
          <span className="visually-hidden">{t('Language')}</span>
          <select value={language} onChange={(event) => setLanguage(event.target.value)} aria-label={t('Language')}>
            <option value="English">{t('English')}</option>
            <option value="Hindi">{t('Hindi')}</option>
            <option value="Tamil">{t('Tamil')}</option>
          </select>
        </label>
        <button type="button" className="utility-button theme-button" onClick={() => setDarkMode(!darkMode)}>
          {t('Theme')}
        </button>
        {showWorkspaceControls && (
          <>
            <button type="button" className="notification-button" aria-label={t('Notifications')}>
              <Icon name="bell" size={18} />
            </button>
            <button type="button" className="utility-button messages-button">{t('Messages')}</button>
            <button type="button" className="utility-button profile-button" onClick={onProfileClick}><Icon name="profile" size={16} /> RS <span aria-hidden="true">⌄</span></button>
          </>
        )}
      </div>
    </header>
  )
}

export default Header
