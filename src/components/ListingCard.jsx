import { useTranslation } from '../i18n'

function ListingCard({ listing, onAction, saved = false }) {
  const { t } = useTranslation()
  return (
    <article className="listing-card">
      <img className="listing-image" src={listing.image} alt={`${t(listing.name)} ${t('feed')} ${t('listing')}`} />
      <div className="listing-heading">
        <h3>{t(listing.name)}</h3>
        <strong>{listing.price}</strong>
      </div>
      <p className="listing-availability">{t(listing.availability)} · {t(listing.location)}</p>
      <p className="listing-seller">{t(listing.seller)}</p>
      <span className={listing.report === 'Report available' ? 'report-badge report-available' : 'report-badge'}>
        {t(listing.report)}
      </span>
      <div className="listing-actions">
        <button type="button" className="secondary-button" onClick={() => onAction('View Details', listing)}>{t('View Details')}</button>
        <button type="button" className="secondary-button" onClick={() => onAction('Contact Seller', listing)}>{t('Contact Seller')}</button>
        <button
          type="button"
          className="secondary-button save-button"
          aria-pressed={saved}
          onClick={() => onAction('Save', listing)}
        >
          {t(saved ? 'Saved' : 'Save')}
        </button>
      </div>
    </article>
  )
}

export default ListingCard
