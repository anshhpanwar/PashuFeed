import ListingCard from '../ListingCard'
import { DemoDataNotice, PageHeading } from '../seller/WorkspacePrimitives'
import { useTranslation } from '../../i18n'

function SearchField({ label, children }) {
  const { t } = useTranslation()
  return (
    <label className="buyer-filter">
      <span>{t(label)}</span>
      {children}
    </label>
  )
}

function FindFeedScreen({
  stage,
  searchText,
  setSearchText,
  results,
  onSearch,
  onLocation,
  onEditSearch,
  onSelect,
  onListingAction,
  savedIds,
}) {
  const { t } = useTranslation()
  if (stage === 'empty') {
    return (
      <>
        <PageHeading eyebrow="BUYING WORKSPACE" title="No matching feed yet" description="There are no listings for this combination of filters." />
        <DemoDataNotice>
          <strong>{t('Try a wider area')}</strong>
          {' '}{t('Increase the search radius or remove the minimum quantity.')}
        </DemoDataNotice>
        <div className="workspace-actions">
          <button type="button" className="primary-button" onClick={() => { setSearchText(''); onSearch('') }}>{t('Reset filters')}</button>
          <button type="button" className="secondary-button" onClick={() => onSearch('Bajra')}>{t('Expand search radius')}</button>
        </div>
      </>
    )
  }

  if (stage === 'results') {
    return (
      <>
        <PageHeading eyebrow={t('BUYING WORKSPACE')} title={t('Feed near Chomu')} description={`${t(searchText || 'Bajra')} · ${t('Within 25 km')} · ${t('50 kg or more')} · ${t('Demo results')}`} />
        <section className="seller-form-panel buyer-refine-panel">
          <h2>{t('Refine your search')}</h2>
          <div className="buyer-filter-grid">
            <SearchField label="Ingredient">
              <select value={searchText || 'Bajra'} onChange={(event) => onSearch(event.target.value)}>
                {['Bajra', 'Moth Bean', 'Wheat Straw'].map((item) => <option key={item} value={item}>{t(item)}</option>)}
              </select>
            </SearchField>
            <SearchField label="Radius">
              <select defaultValue="25 km"><option value="10 km">10 {t('km')}</option><option value="25 km">25 {t('km')}</option><option value="50 km">50 {t('km')}</option><option value="100 km">100 {t('km')}</option></select>
            </SearchField>
            <SearchField label="Sort by">
              <select defaultValue="low"><option value="low">{t('Price: low to high')}</option><option value="high">{t('Price: high to low')}</option></select>
            </SearchField>
          </div>
          <div className="workspace-actions">
            <button type="button" className="secondary-button" onClick={() => onSearch('')}>{t('Clear filters')}</button>
            <button type="button" className="secondary-button" onClick={onEditSearch}>{t('Edit search')}</button>
            <button type="button" className="secondary-button" onClick={onLocation}>{t('Change location')}</button>
          </div>
        </section>
        {results.map((listing) => (
            <article className="buyer-result-card" key={listing.id}>
              <img src={listing.image} alt={`${t(listing.name)} ${t('feed')}`} />
              <div className="buyer-result-info">
                <div className="buyer-result-title"><h2>{t(listing.name)}</h2><strong>{listing.price}</strong></div>
                <p>{t(listing.availability)} · {t(listing.location)}</p>
                <strong className="seller-listing-farm">{t(listing.seller)}</strong>
                <span className="report-badge">{t(listing.report)}</span>
                <div className="workspace-actions">
                  <button type="button" className="secondary-button" onClick={() => onSelect(listing)}>{t('View Details')}</button>
                  <button type="button" className="secondary-button" onClick={() => onListingAction('Contact Seller', listing)}>{t('Contact Seller')}</button>
                  <button
                    type="button"
                    className="secondary-button"
                    aria-pressed={savedIds.includes(listing.id)}
                    onClick={() => onListingAction('Save', listing)}
                  >
                    {t(savedIds.includes(listing.id) ? 'Saved' : 'Save')}
                  </button>
                </div>
              </div>
            </article>
          ))}
        <DemoDataNotice>{t('Listed locations are approximate. Exact distance is not shown without reliable location data.')}</DemoDataNotice>
      </>
    )
  }

  return (
    <>
      <PageHeading eyebrow={t('BUYING WORKSPACE')} title={t('Find Feed')} description={t('Browse available feed in and around Jaipur district.')} />
      <form className="seller-form-panel buyer-search-panel" onSubmit={(event) => { event.preventDefault(); onSearch(searchText || 'Bajra') }}>
        <h2>{t('Search & filter')}</h2>
        <SearchField label="Search ingredients">
          <input value={searchText} onChange={(event) => setSearchText(event.target.value)} placeholder={t('Bajra, Moth Bean or Wheat Straw')} />
        </SearchField>
        <div className="buyer-filter-grid">
          <SearchField label="Ingredient"><select defaultValue="all"><option value="all">{t('All supported ingredients')}</option><option value="Bajra">{t('Bajra')}</option><option value="Moth Bean">{t('Moth Bean')}</option><option value="Wheat Straw">{t('Wheat Straw')}</option></select></SearchField>
          <SearchField label="Location & radius"><select defaultValue="chomu"><option value="chomu">{t('Chomu · 25 km')}</option><option value="jaipur">{t('Jaipur · 50 km')}</option><option value="set">{t('Set location')}</option></select></SearchField>
          <SearchField label="Price range (₹/kg)"><select defaultValue="any"><option value="any">{t('Any price')}</option><option value="under20">{t('Under ₹20/kg')}</option><option value="20to50">{t('₹20–₹50/kg')}</option></select></SearchField>
          <SearchField label="Available quantity"><select defaultValue="50"><option value="50">{t('50 kg or more')}</option><option value="100">{t('100 kg or more')}</option><option value="250">{t('250 kg or more')}</option></select></SearchField>
          <SearchField label="Sort by"><select defaultValue="low"><option value="low">{t('Price: low to high')}</option><option value="high">{t('Price: high to low')}</option></select></SearchField>
        </div>
        <div className="workspace-actions">
          <button type="submit" className="primary-button">{t('Apply filters')}</button>
          <button type="button" className="secondary-button" onClick={onLocation}>{t('Location settings')}</button>
        </div>
      </form>
      <section className="seller-panel available-summary">
        <h2>{t('Available listings')}</h2>
        <div className="seller-divider" />
        <strong>{results.length} {t('demo listings')}</strong>
        <p>{t('Only approximate locations are shown.')}</p>
      </section>
      <div className="listing-grid">
        {results.map((listing) => (
          <ListingCard listing={listing} key={listing.id} saved={savedIds.includes(listing.id)} onAction={onListingAction} />
        ))}
      </div>
    </>
  )
}

export default FindFeedScreen
