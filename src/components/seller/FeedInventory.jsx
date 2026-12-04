import { demoInventory } from '../../data/demoSellerData'
import { DemoDataNotice, PageHeading } from './WorkspacePrimitives'
import { useTranslation } from '../../i18n'

function FeedInventory({ onNavigate }) {
  const { t } = useTranslation()
  return (
    <>
      <PageHeading title={t('Feed Inventory')} description={t('Track the feed available for your own animals or for selling.')} />
      <section className="seller-panel inventory-panel">
        <h2>{t('Current stock')}</h2>
        {demoInventory.map((item) => (
          <div className="inventory-row" key={item.id}>
            <div><strong>{t(item.name)}</strong><span>{item.amount} · {t(item.place)}</span></div>
            <span className="record-status">{t(item.status)}</span>
            {item.status === 'Listed' && (
              <button type="button" className="secondary-button compact" onClick={() => onNavigate('My Listings')}>{t('View listing')}</button>
            )}
          </div>
        ))}
      </section>
      <div className="workspace-actions">
        <button type="button" className="primary-button" onClick={() => onNavigate('List Surplus Feed')}>{t('List surplus')}</button>
        <button type="button" className="secondary-button" onClick={() => onNavigate('Feed Quality Reports')}>{t('Assess a sample')}</button>
      </div>
      <DemoDataNotice>{t('Stock amounts are illustrative demo data and are not connected to a farm inventory.')}</DemoDataNotice>
    </>
  )
}

export default FeedInventory
