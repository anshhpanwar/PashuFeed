import sellerFeedImage from '../../assets/seller-feed-harvest.jpeg'
import { demoSellerStats } from '../../data/demoSellerData'
import Icon from '../Icon'
import { DemoDataNotice, PageHeading } from './WorkspacePrimitives'
import { useTranslation } from '../../i18n'

function SellerDashboard({ onNavigate, onStartListing }) {
  const { t } = useTranslation()
  return (
    <>
      <PageHeading
        title="Good morning, Ramesh"
        description="Track your stock, publish feed and respond to buyers from your selling workspace."
      >
        <button type="button" className="primary-button" onClick={onStartListing}>{t('List Surplus Feed')}</button>
        <button type="button" className="secondary-button" onClick={() => onNavigate('Feed Quality Reports')}>{t('Assess Feed Quality')}</button>
      </PageHeading>

      <section className="seller-stats-grid" aria-label={t('Demo seller summary')}>
        {demoSellerStats.map((stat) => (
          <article className="seller-stat-card" key={stat.label}>
            <div className="seller-stat-title">{t(stat.label)}<Icon name={stat.icon} size={16} /></div>
            <strong>{stat.value}</strong>
            <span>{t(stat.note)}</span>
          </article>
        ))}
      </section>

      <section className="seller-spotlight">
        <div>
          <h2>{t('Turn surplus feed into your next sale')}</h2>
          <p>{t('Create a listing, add a sample photo and show buyers what is available.')}</p>
          <button type="button" className="primary-button" onClick={onStartListing}>{t('List Surplus Feed')}</button>
        </div>
        <img src={sellerFeedImage} alt={t('Farmer handling a bowl of feed grains')} />
      </section>

      <div className="seller-activity-grid">
        <section className="seller-panel">
          <h2>{t('Recent activity')}</h2>
          <div className="seller-record">
            <div><strong>{t('Bajra listing received an enquiry')}</strong><span>{t('Meena Dairy Farm · Today')}</span></div>
            <span className="record-status viewed">{t('New')}</span>
            <button type="button" className="secondary-button compact" onClick={() => onNavigate('Buyer Enquiries')}>{t('View enquiry')}</button>
          </div>
          <div className="seller-divider" />
          <div className="seller-record">
            <div><strong>{t('Wheat Straw order confirmed')}</strong><span>50 {t('kg')} · {t('Yesterday')}</span></div>
            <span className="record-status confirmed">{t('Confirmed')}</span>
            <button type="button" className="secondary-button compact" onClick={() => onNavigate('Orders')}>{t('View order')}</button>
          </div>
        </section>
        <section className="seller-panel">
          <h2>{t('Recent messages')}</h2>
          <div className="seller-divider" />
          <div className="seller-record message-record">
            <div><strong>{t('Meena Dairy Farm')}</strong><span>{t('Is the Bajra available for pickup on Friday?')}</span></div>
            <span className="record-status viewed">{t('1 unread')}</span>
            <button type="button" className="secondary-button compact" onClick={() => onNavigate('Messages')}>{t('Open chat')}</button>
          </div>
        </section>
      </div>
      <DemoDataNotice>{t('Amounts and activity are examples for this prototype. No listings or orders are live.')}</DemoDataNotice>
    </>
  )
}

export default SellerDashboard
