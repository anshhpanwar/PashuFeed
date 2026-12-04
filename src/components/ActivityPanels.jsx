import { useTranslation } from '../i18n'

function ActivityPanels({ onAction }) {
  const { t } = useTranslation()
  return (
    <div className="activity-grid">
      <section className="activity-panel">
        <h2>{t('Recently viewed & saved')}</h2>
        <div className="activity-divider" />
        <div className="activity-record">
          <div className="activity-copy">
            <strong>{t('Bajra')} · {t('Meena Dairy Farm')}</strong>
            <span>{t('280 kg available · Chomu')}</span>
          </div>
          <span className="record-status viewed">{t('Viewed')}</span>
          <button type="button" className="secondary-button compact" onClick={() => onAction('View recent listing')}>{t('View')}</button>
        </div>
        <div className="activity-divider" />
        <div className="activity-record">
          <div className="activity-copy">
            <strong>{t('Saved listings')}</strong>
            <span>{t('Keep feed options for later')}</span>
          </div>
          <button type="button" className="secondary-button compact wide" onClick={() => onAction('View saved listings')}>{t('View saved')}</button>
        </div>
      </section>

      <section className="activity-panel">
        <h2>{t('Recent enquiries & active orders')}</h2>
        <div className="activity-divider" />
        <div className="activity-record enquiry-record">
          <div className="activity-copy">
            <strong>{t('Bajra')} · 50 {t('kg')}</strong>
            <span>{t('Awaiting reply from Meena Dairy Farm')}</span>
          </div>
          <span className="record-status pending">{t('Pending')}</span>
          <button type="button" className="secondary-button compact" onClick={() => onAction('Open enquiries')}>{t('Open enquiries')}</button>
        </div>
        <div className="activity-divider" />
        <div className="activity-record">
          <div className="activity-copy">
            <strong>{t('Wheat Straw')} · 50 {t('kg')}</strong>
            <span>{t('Pickup to arrange')}</span>
          </div>
          <span className="record-status confirmed">{t('Confirmed')}</span>
          <button type="button" className="secondary-button compact" onClick={() => onAction('Open orders')}>{t('Open orders')}</button>
        </div>
      </section>
    </div>
  )
}

export default ActivityPanels
