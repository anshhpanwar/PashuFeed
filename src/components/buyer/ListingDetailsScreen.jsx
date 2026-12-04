import { DemoDataNotice, PageHeading } from '../seller/WorkspacePrimitives'
import { useTranslation } from '../../i18n'

function ListingDetailsScreen({ listing, onAction, onBack }) {
  const { t } = useTranslation()
  const isBajra = listing.id === 'bajra'
  return (
    <>
      <PageHeading
        eyebrow="BUYING WORKSPACE"
        title={t(isBajra ? 'Bajra (Pearl Millet)' : listing.name)}
        description={t('Feed listing · Approximate pickup location only.')}
      />
      <div className="listing-detail-top">
        <img src={listing.image} alt={`${t(listing.name)} ${t('feed')}`} />
        <section className="seller-form-panel listing-detail-copy">
          <h2>{listing.price} · {t(listing.availability)}</h2>
          <div className="seller-divider" />
          <strong>{t(listing.seller)}</strong>
          <p>{t(listing.location)}</p>
          <div className="seller-divider" />
          <strong>{t(isBajra ? 'About this lot' : 'Pickup details')}</strong>
          <p>{t(isBajra
            ? 'Dry, loose pearl millet stored in covered bags. Pickup by arrangement; 50 kg minimum.'
            : 'Pickup by arrangement. Ask the seller to confirm price and stock.')}</p>
        </section>
      </div>
      <div className="workspace-actions">
        <button type="button" className="primary-button" onClick={() => onAction('Contact Seller', listing)}>{t('Contact Seller')}</button>
        <button type="button" className="secondary-button" onClick={() => onAction('Send Enquiry', listing)}>{t('Send Enquiry')}</button>
      </div>
      <section className="seller-panel report-detail-panel">
        <h2>{t('Feed Quality & Nutritional Information')}</h2>
        {listing.report === 'Report available' ? (
          <>
            <p>{t(listing.name)} · {t('Demo sample')} PF-028</p>
            <div className="report-card-grid">
              <div><span>{t('Image observations')}</span><strong>{t('Likely')} {t(listing.name)}</strong><p>{t('A photo cannot establish contamination or chemical composition.')}</p></div>
              <div><span>{t('Simulated sensor readings')}</span><strong>500 g · 12.0% {t('moisture')}</strong><p>{t('Example values only. No physical sample was measured.')}</p></div>
              <div><span>{t('Calculated from moisture')}</span><strong>88.0% {t('dry matter')}</strong><p>{t('Dry matter = 100% − simulated moisture.')}</p></div>
            </div>
            <h3>{t('Reference-based nutritional estimate')}</h3>
            <p>{t('Values are illustrative references, not measurements of this lot.')}</p>
            <div className="nutrition-values">
              <span>{t('Crude protein')} <b>12.5% DM</b></span><span>{t('Ash')} <b>2.8% DM</b></span>
              <span>{t('Crude fibre')} <b>3.2% DM</b></span><span>{t('Calcium')} <b>0.5 g/kg DM</b></span>
              <span>{t('Crude fat')} <b>4.8% DM</b></span><span>{t('Phosphorus')} <b>3.3 g/kg DM</b></span>
            </div>
          </>
        ) : (
          <DemoDataNotice>{t('This listing has no quality report. Ask the seller for sample details. A photo cannot determine chemical composition.')}</DemoDataNotice>
        )}
      </section>
      <button type="button" className="secondary-button back-to-feed" onClick={onBack}>{t('Back to Find Feed')}</button>
    </>
  )
}

export default ListingDetailsScreen
