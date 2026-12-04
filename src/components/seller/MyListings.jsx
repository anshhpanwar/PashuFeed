import { useState } from 'react'
import { demoSellerListings } from '../../data/demoSellerData'
import { DemoDataNotice, PageHeading } from './WorkspacePrimitives'
import { useTranslation } from '../../i18n'

function MyListings({ onStartListing, onManage }) {
  const [unavailable, setUnavailable] = useState(false)
  const { t } = useTranslation()

  return (
    <>
      <PageHeading title={t('My Listings')} description={t('Manage price, quantity, and availability of your listed feed.')}>
        <button type="button" className="primary-button" onClick={onStartListing}>{t('List Surplus Feed')}</button>
      </PageHeading>
      <div className="seller-listing-grid">
        {demoSellerListings.map((listing) => (
          <article className="seller-listing-card" key={listing.id}>
            <img src={listing.image} alt={`${t(listing.name)} ${t('sample')}`} />
            <div className="seller-listing-title"><strong>{t(listing.name)}</strong><b>{listing.price.replace('/kg', `/${t('kg')}`)}</b></div>
            <p>{listing.availability.replace(' kg available', ` ${t('kg')} ${t('available')}`)} · {listing.location}</p>
            <strong className="seller-listing-farm">{listing.seller}</strong>
            <span className={`record-status listing-state ${listing.id === 'bajra' && unavailable ? 'unavailable' : ''}`}>
              {listing.id === 'bajra' && unavailable ? t('Unavailable') : t(listing.status)}
            </span>
            <span className="seller-listing-enquiries">{t(listing.enquirySummary)}</span>
            <div className="workspace-actions">
              <button type="button" className="secondary-button" onClick={() => onManage(listing)}>{t('Manage')}</button>
              <button type="button" className="secondary-button" onClick={() => onManage({ ...listing, openEnquiries: true })}>{t('Enquiries')}</button>
            </div>
          </article>
        ))}
      </div>
      <section className="seller-panel unavailable-panel">
        <h2>{t('Unavailable')}</h2>
        <div className="seller-divider" />
        <div className="inventory-row">
          <div><strong>{t('Wheat Straw')} · {t('older lot')}</strong><span>Bagru · {t('Unavailable')} · {t('0 enquiries')}</span></div>
          <span className="record-status">{t('Unavailable')}</span>
          <button type="button" className="secondary-button compact" onClick={() => setUnavailable(!unavailable)}>
            {unavailable ? t('Restore demo lot') : t('Manage')}
          </button>
        </div>
      </section>
      <DemoDataNotice>{t('These sample listings are for preview only; none are published to a marketplace.')}</DemoDataNotice>
    </>
  )
}

export default MyListings
