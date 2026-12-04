import Icon from './Icon'
import { useTranslation } from '../i18n'

const buyerNavItems = [
  ['Overview', 'dashboard'],
  ['Find Feed', 'search'],
  ['Browse Ingredients', 'feed'],
  ['Nearby Sellers', 'location'],
  ['Saved Listings', 'bookmark'],
  ['My Enquiries', 'enquiry'],
  ['My Purchases', 'bag'],
  ['Messages', 'message'],
  ['My Animals', 'cow'],
  ['Smart Ration Assistant', 'sliders'],
  ['My Ration Plans', 'plan'],
  ['Settings', 'gear'],
]

const sellerNavItems = [
  ['Overview', 'dashboard'],
  ['My Animals', 'cow'],
  ['Feed Inventory', 'feed'],
  ['List Surplus Feed', 'store'],
  ['My Listings', 'bookmark'],
  ['Feed Quality Reports', 'flask'],
  ['Buyer Enquiries', 'enquiry'],
  ['Messages', 'message'],
  ['Orders', 'bag'],
  ['Smart Ration Assistant', 'sliders'],
  ['My Ration Plans', 'plan'],
  ['Settings', 'gear'],
]

function Sidebar({ active, setActive, mode = 'Buying' }) {
  const { t } = useTranslation()
  const navItems = mode === 'Selling' ? sellerNavItems : buyerNavItems
  return (
    <aside className="sidebar">
      <div className="farm-card">
        <span>{t('DEMO FARM')}</span>
        <strong>{t('Sharma Dairy Farm')}</strong>
        <small>{t('Jaipur, Rajasthan')}</small>
      </div>
      <nav className="sidebar-nav" aria-label={t(mode === 'Selling' ? 'Selling workspace' : 'Buying workspace')}>
        {navItems.map(([label, icon]) => (
          <button
            type="button"
            className={active === label || (active.startsWith('Listing:') && label === 'Find Feed') ? 'nav-item active' : 'nav-item'}
            onClick={() => setActive(label)}
            aria-label={t(label)}
            aria-current={active === label ? 'page' : undefined}
            title={t(label)}
            key={label}
          >
            <Icon name={icon} size={15} />
            <span>{t(label)}</span>
          </button>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
