import SellerDashboard from './seller/SellerDashboard'
import FeedInventory from './seller/FeedInventory'
import ListingWizard from './seller/ListingWizard'
import MyListings from './seller/MyListings'
import { PageHeading, DemoDataNotice } from './seller/WorkspacePrimitives'
import CommerceWorkspace from './CommerceWorkspace'
import HerdPlanningWorkspace from './HerdPlanningWorkspace'
import { useTranslation } from '../i18n'

function SellerWorkspace({ activeNav, setActiveNav, animals, ingredients = [], selectedAnimalId, setSelectedAnimalId, plans, onSaveAnimal, onSavePlan }) {
  const { t } = useTranslation()
  const navigate = (section) => setActiveNav(section)

  if (activeNav === 'Overview') {
    return (
      <SellerDashboard
        onNavigate={navigate}
        onStartListing={() => navigate('List Surplus Feed')}
      />
    )
  }

  if (activeNav === 'Feed Inventory') {
    return <FeedInventory onNavigate={navigate} />
  }

  if (activeNav === 'List Surplus Feed') {
    return <ListingWizard onNavigate={navigate} />
  }

  if (activeNav === 'Manage Listing') {
    return <ListingWizard initialStep="manage" onNavigate={navigate} />
  }

  if (activeNav === 'My Listings') {
    return (
      <MyListings
        onStartListing={() => navigate('List Surplus Feed')}
        onManage={() => navigate('Manage Listing')}
      />
    )
  }

  if (activeNav === 'Feed Quality Reports') {
    return <ListingWizard initialStep="report" onNavigate={navigate} />
  }

  if (activeNav === 'Messages' || activeNav === 'Buyer Enquiries' || activeNav === 'Orders') {
    return <CommerceWorkspace key={activeNav} mode="Selling" activeNav={activeNav} onNavigate={navigate} />
  }

  if (activeNav === 'My Animals' || activeNav === 'Smart Ration Assistant' || activeNav === 'My Ration Plans') {
    return (
      <HerdPlanningWorkspace
        activeNav={activeNav}
        mode="Selling"
        animals={animals}
        ingredients={ingredients}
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
    'My Animals': 'Manage animal profiles and feed needs.',
    'Buyer Enquiries': 'Review and respond to buyer enquiries.',
    Messages: 'Your demo conversations appear here.',
    Orders: 'Review confirmed demo orders and pickup details.',
    'Smart Ration Assistant': 'Build a feed plan around your animals.',
    Settings: 'Manage your farm and workspace preferences.',
  }

  return (
    <>
      <PageHeading title={t(activeNav)} description={t(descriptions[activeNav] ?? 'Selling workspace')} />
      <DemoDataNotice>{t('This seller screen will be implemented in a following batch. No backend or live account data is connected.')}</DemoDataNotice>
    </>
  )
}

export default SellerWorkspace
