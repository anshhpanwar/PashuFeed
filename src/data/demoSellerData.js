import { demoListings } from './demoListings'

export const demoSellerStats = [
  { label: 'Active listings', value: '1', note: '1 awaiting review', icon: 'store' },
  { label: 'Available stock', value: '280 kg', note: 'Currently listed', icon: 'feed' },
  { label: 'Buyer enquiries', value: '1', note: 'Needs a reply', icon: 'clock' },
  { label: 'Confirmed orders', value: '1', note: 'Pickup to arrange', icon: 'bag' },
]

export const demoSellerListings = demoListings.map((listing, index) => ({
  ...listing,
  seller: 'Sharma Dairy Farm',
  status: ['Active', 'Pending', 'Sold Out'][index],
  enquirySummary: ['1 enquiry · Report available', 'No enquiries · No report', 'No enquiries · Report available'][index],
}))

export const demoInventory = [
  { id: 'bajra', name: 'Bajra', amount: '280 kg', place: 'Chomu', status: 'Listed' },
  { id: 'moth-bean', name: 'Moth Bean', amount: '120 kg', place: 'Feed shed', status: 'On hand' },
  { id: 'wheat-straw', name: 'Wheat Straw', amount: '640 kg', place: 'Storage yard', status: 'On hand' },
]
