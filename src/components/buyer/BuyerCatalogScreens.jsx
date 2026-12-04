
import ListingCard from '../ListingCard'
import { PageHeading } from '../seller/WorkspacePrimitives'
import { useTranslation } from '../../i18n'

function BrowseIngredients({ onListingAction, onCompare, savedIds, ingredients = [] }) {
  const { t } = useTranslation()

  return (
    <>
      <PageHeading
        eyebrow={t('BUYING WORKSPACE')}
        title={t('Browse Ingredients')}
        description={t('Browse available feed ingredients and compare listings.')}
      />

      <div className="listing-grid">
        {ingredients.map((listing) => (
          <ListingCard
            listing={listing}
            key={listing.id}
            saved={savedIds.includes(listing.id)}
            onAction={onListingAction}
          />
        ))}
      </div>

      <button type="button" className="primary-button" onClick={onCompare}>
        {t('Compare nearby listings')}
      </button>
    </>
  )
}

function NearbySellers({ onSelect, ingredients = [] }) {
  const { t } = useTranslation()

  return (
    <>
      <PageHeading
        eyebrow={t('BUYING WORKSPACE')}
        title={t('Nearby Sellers')}
        description={t('Browse available sellers and their feed listings.')}
      />

      <section className="seller-panel nearby-seller-panel">
        <h2>{t('Available Sellers')}</h2>

        {ingredients.map((listing) => (
          <div className="inventory-row" key={listing.id}>
            <div>
              <strong>{t(listing.seller || 'Seller')}</strong>
              <span>
                {t(listing.location || 'Location unavailable')} · {t(listing.name)}
              </span>
            </div>

            <span className="record-status">{t('Listed')}</span>

            <button
              type="button"
              className="secondary-button compact"
              onClick={() => onSelect(listing)}
            >
              {t('View listing')}
            </button>
          </div>
        ))}
      </section>

      <button
        type="button"
        className="secondary-button"
        onClick={() => onSelect('location')}
      >
        {t('Change search radius')}
      </button>
    </>
  )
}

function SavedListings({ listings, onListingAction, onBrowse }) {
  const { t } = useTranslation()

  return (
    <>
      <PageHeading
        eyebrow={t('BUYING WORKSPACE')}
        title={t(listings.length ? 'Saved Listings' : 'No saved listings yet')}
        description={t(
          listings.length
            ? 'Pick up where you left off.'
            : 'Save any listing to compare it here later.'
        )}
      />

      {listings.length ? (
        <div className="listing-grid">
          {listings.map((listing) => (
            <ListingCard
              listing={listing}
              key={listing.id}
              saved
              onAction={onListingAction}
            />
          ))}
        </div>
      ) : (
        <button type="button" className="primary-button" onClick={onBrowse}>
          {t('Find feed')}
        </button>
      )}
    </>
  )
}

export { BrowseIngredients, NearbySellers, SavedListings }
