
import { useEffect, useMemo, useState } from 'react'
import { getListings } from '../../api/marketplace'
import ListingCard from '../ListingCard'
import ActivityPanels from '../ActivityPanels'
import { demoListings } from '../../data/demoListings'
import FindFeedScreen from './FindFeedScreen'
import ListingDetailsScreen from './ListingDetailsScreen'
import { BrowseIngredients, NearbySellers, SavedListings } from './BuyerCatalogScreens'
import DeliverySettingsScreen from './DeliverySettingsScreen'
import CommerceWorkspace from '../CommerceWorkspace'
import HerdPlanningWorkspace from '../HerdPlanningWorkspace'
import { DemoDataNotice, PageHeading } from '../seller/WorkspacePrimitives'
import dairyFarmImage from '../../assets/dairy-farm.jpeg'
import { useTranslation } from '../../i18n'

function BuyerDashboard({ onNavigate, onAction, savedIds, onListingAction }) {
  const { t } = useTranslation()

  return (
    <>
      <section className="screen-introduction">
        <span>{t('BUYING WORKSPACE')}</span>
        <h1>{t('Find feed for your herd')}</h1>
        <p>{t('Explore local listings, compare prices and plan what your animals need.')}</p>
      </section>

      <section className="spotlight-card">
        <div className="spotlight-copy">
          <h2>{t('Not sure what feed your livestock needs?')}</h2>
          <p>{t('Answer simple questions about your animals before you decide what to buy.')}</p>

          <div className="spotlight-actions">
            <button
              type="button"
              className="primary-button"
              onClick={() => onNavigate('Smart Ration Assistant')}
            >
              {t('Get AI Feed Assistance')}
            </button>

            <button
              type="button"
              className="secondary-button"
              onClick={() => onNavigate('Find Feed')}
            >
              {t('Browse feed manually')}
            </button>
          </div>
        </div>

        <img src={dairyFarmImage} alt="Cattle at a dairy farm" />
      </section>

      <form
        className="search-card"
        onSubmit={(event) => {
          event.preventDefault()
          onNavigate('Find Feed')
        }}
      >
        <h2>{t('Search feed ingredients')}</h2>
        <label htmlFor="feed-search">{t('Ingredient or feed seller')}</label>
        <input
          id="feed-search"
          type="search"
          placeholder={t('Search Bajra, Moth Bean or Wheat Straw')}
        />
        <button type="submit" className="primary-button">
          {t('Search nearby feed')}
        </button>
      </form>

      <section className="listing-grid" aria-label={t('Demo feed listings')}>
        {demoListings.map((listing) => (
          <ListingCard
            listing={listing}
            key={listing.id}
            saved={savedIds.includes(listing.id)}
            onAction={onListingAction}
          />
        ))}
      </section>

      <ActivityPanels onAction={onAction} />

      <DemoDataNotice>
        {t('Prices, sellers, enquiries and stock in this workspace are illustrative demo data. Listings are not live.')}
      </DemoDataNotice>
    </>
  )
}

function BuyerWorkspace({
  activeNav,
  setActiveNav,
  onAction,
  animals,
  selectedAnimalId,
  setSelectedAnimalId,
  plans,
  onSaveAnimal,
  onSavePlan,
}) {
  const { t } = useTranslation()

  const [feedStage, setFeedStage] = useState('search')
  const [searchText, setSearchText] = useState('')
  const [savedIds, setSavedIds] = useState([])
  const [selectedId, setSelectedId] = useState(null)
  const [notice, setNotice] = useState('')

  const [listings, setListings] = useState([])
  const [loadingListings, setLoadingListings] = useState(true)
  const [listingsError, setListingsError] = useState('')

  // Fetch real listings from the backend.
  useEffect(() => {
    async function loadListings() {
      try {
        setLoadingListings(true)
        setListingsError('')

        const data = await getListings()

        const mappedListings = data.map((item) => {
          const fallback = demoListings.find(
            (demo) =>
              demo.name.toLowerCase() === item.ingredient_name.toLowerCase()
          )

          return {
            id: item.id,
            name: item.ingredient_name,
            price: `₹${item.price_per_kg}/kg`,
            availability: `${item.quantity_kg} kg available`,
            location: item.pickup_area,
            seller: item.seller_name,
            image: item.image_url || fallback?.image,
            report: 'No report',
          }
        })

        setListings(mappedListings)

        if (mappedListings.length > 0) {
          setSelectedId(mappedListings[0].id)
        }
      } catch (error) {
        setListingsError(error.message)
      } finally {
        setLoadingListings(false)
      }
    }

    loadListings()
  }, [])

  // Search through the backend listings.
  const filteredListings = useMemo(() => {
    const term = searchText.trim().toLowerCase()

    if (!term) return listings

    return listings.filter((item) =>
      `${item.name} ${item.seller} ${item.location}`
        .toLowerCase()
        .includes(term)
    )
  }, [searchText, listings])

  const savedListings = listings.filter((listing) =>
    savedIds.includes(listing.id)
  )

  const selectedListing =
    listings.find((listing) => listing.id === selectedId) ?? listings[0]

  const navigate = (section) => setActiveNav(section)

  const selectListing = (listing) => {
    if (listing) {
      setSelectedId(listing.id)
    }

    navigate(`Listing:${listing?.id ?? selectedId}`)
  }

  const listingAction = (action, listing) => {
    if (action === 'View Details') {
      selectListing(listing)
    } else if (action === 'Save') {
      setSavedIds((current) =>
        current.includes(listing.id)
          ? current.filter((id) => id !== listing.id)
          : [...current, listing.id]
      )

      setNotice(
        savedIds.includes(listing.id)
          ? `${listing.name} removed from saved listings`
          : `${listing.name} saved for this demo session`
      )

      onAction('Save', listing)
    } else {
      onAction(action, listing)
    }
  }

  if (activeNav === 'Overview') {
    return (
      <BuyerDashboard
        onNavigate={navigate}
        onAction={onAction}
        savedIds={savedIds}
        onListingAction={listingAction}
      />
    )
  }

  if (activeNav === 'Find Feed') {
    if (loadingListings) {
      return <div className="workspace-feedback">Loading marketplace listings...</div>
    }

    if (listingsError) {
      return (
        <div className="workspace-feedback" role="alert">
          Could not load marketplace listings: {listingsError}
        </div>
      )
    }

    return (
      <>
        <FindFeedScreen
          stage={feedStage}
          searchText={searchText}
          setSearchText={setSearchText}
          results={filteredListings}
          onSearch={(value) => {
            setSearchText(value)

            const term = value.trim().toLowerCase()

            const matching = listings.filter((item) =>
              `${item.name} ${item.seller} ${item.location}`
                .toLowerCase()
                .includes(term)
            )

            setFeedStage(matching.length ? 'results' : 'empty')
          }}
          onLocation={() => navigate('Delivery & search area')}
          onEditSearch={() => setFeedStage('search')}
          onSelect={selectListing}
          onListingAction={listingAction}
          savedIds={savedIds}
        />

        {notice && (
          <div className="workspace-feedback" role="status">
            {notice}
          </div>
        )}
      </>
    )
  }

  if (activeNav.startsWith('Enquiry:')) {
    const enquiryListing =
      listings.find(
        (item) => String(item.id) === activeNav.slice('Enquiry:'.length)
      ) ?? selectedListing

    return (
      <CommerceWorkspace
        key={activeNav}
        mode="Buying"
        activeNav={activeNav}
        onNavigate={navigate}
        listing={enquiryListing}
      />
    )
  }

  if (
    activeNav.startsWith('Chat:') ||
    activeNav === 'Messages' ||
    activeNav === 'My Enquiries' ||
    activeNav === 'My Purchases'
  ) {
    return (
      <CommerceWorkspace
        key={activeNav}
        mode="Buying"
        activeNav={activeNav}
        onNavigate={navigate}
      />
    )
  }

  if (activeNav.startsWith('Listing:')) {
    if (!selectedListing) {
      return (
        <div className="workspace-feedback">
          No listing selected. Please return to Find Feed.
        </div>
      )
    }

    return (
      <ListingDetailsScreen
        listing={selectedListing}
        onAction={(action, listing) => {
          if (action === 'Send Enquiry') {
            setSelectedId(listing.id)
            navigate(`Enquiry:${listing.id}`)
          } else if (action === 'Contact Seller') {
            navigate(`Chat:${listing.id}`)
          } else {
            onAction(action, listing)
          }
        }}
        onBack={() => navigate('Find Feed')}
      />
    )
  }

  if (activeNav === 'Browse Ingredients') {
    return (
      <BrowseIngredients
        onListingAction={listingAction}
        onCompare={() => navigate('Find Feed')}
        savedIds={savedIds}
      />
    )
  }

  if (activeNav === 'Nearby Sellers') {
    return (
      <NearbySellers
        onSelect={(listing) =>
          listing === 'location'
            ? navigate('Delivery & search area')
            : selectListing(listing)
        }
      />
    )
  }

  if (activeNav === 'Saved Listings') {
    return (
      <SavedListings
        listings={savedListings}
        onListingAction={listingAction}
        onBrowse={() => navigate('Find Feed')}
      />
    )
  }

  if (activeNav === 'Delivery & search area') {
    return (
      <DeliverySettingsScreen
        onBack={() => navigate('Find Feed')}
        onSave={() => {
          setNotice('Location saved in this demo session')
          navigate('Find Feed')
        }}
      />
    )
  }

  if (
    activeNav === 'My Animals' ||
    activeNav === 'Smart Ration Assistant' ||
    activeNav === 'My Ration Plans'
  ) {
    return (
      <HerdPlanningWorkspace
        activeNav={activeNav}
        mode="Buying"
        animals={animals}
        selectedAnimalId={selectedAnimalId}
        setSelectedAnimalId={setSelectedAnimalId}
        plans={plans}
        onSaveAnimal={onSaveAnimal}
        onSavePlan={onSavePlan}
        onNavigate={navigate}
      />
    )
  }

  const descriptions = {
    'My Enquiries': 'Review your demo enquiries and replies.',
    'My Purchases': 'Track confirmed demo orders and pickup details.',
    Messages: 'Your demo conversations will appear here.',
    'My Animals': 'Manage animal profiles and feed needs.',
    'Smart Ration Assistant': 'Explore a demo ration planning flow.',
    'My Ration Plans': 'View your saved demo ration plans.',
    Settings: 'Manage your workspace preferences.',
  }

  return (
    <>
      <PageHeading
        eyebrow={t('BUYING WORKSPACE')}
        title={t(activeNav)}
        description={t(descriptions[activeNav] ?? 'Buyer workspace')}
      />

      <DemoDataNotice>
        {t('This buyer screen will be implemented in a following batch. No backend or live account data is connected.')}
      </DemoDataNotice>
    </>
  )
}

export default BuyerWorkspace
