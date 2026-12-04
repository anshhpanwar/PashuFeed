export const demoConversations = [
  {
    id: 'priya',
    name: 'Priya Meena',
    initials: 'PM',
    listing: 'Bajra',
    seller: 'Meena Dairy Farm',
    preview: 'Yes, I have 280 kg available.',
    messages: [
      { sender: 'You', text: 'Hello, is the Bajra available for pickup on Friday?' },
      { sender: 'Priya Meena', text: 'Yes, I have 280 kg available. How much do you need?' },
    ],
  },
  {
    id: 'kisan',
    name: 'Kisan Feed Collective',
    initials: 'KC',
    listing: 'Moth Bean',
    seller: 'Kisan Feed Collective',
    preview: 'Pickup times vary by day.',
    messages: [{ sender: 'You', text: 'Hello, when is this lot available to collect?' }],
  },
  {
    id: 'sharma',
    name: 'Sharma Dairy Farm',
    initials: 'SD',
    listing: 'Wheat Straw',
    seller: 'Sharma Dairy Farm',
    preview: 'Please confirm your pickup time.',
    messages: [{ sender: 'You', text: 'Can I arrange pickup this week?' }],
  },
]

export const demoEnquiries = [
  { id: 'PF-E101', listing: 'Bajra', person: 'Meena Dairy Farm', quantity: 50, price: 27, status: 'Pending', location: 'Chomu, Jaipur district' },
  { id: 'PF-E098', listing: 'Wheat Straw', person: 'Sharma Dairy Farm', quantity: 50, price: 8, status: 'Accepted', location: 'Bagru, Jaipur district' },
]

export const demoOrders = [
  { id: 'PF-1048', listing: 'Wheat Straw', quantity: 50, price: 8, total: 400, location: 'Bagru', seller: 'Sharma Dairy Farm', status: 'Confirmed' },
  { id: 'PF-1051', listing: 'Bajra', quantity: 50, price: 27, total: 1350, location: 'Chomu', seller: 'Meena Dairy Farm', status: 'Pending' },
  { id: 'PF-1025', listing: 'Wheat Straw', quantity: 80, price: 8, total: 640, location: 'Bagru', seller: 'Sharma Dairy Farm', status: 'Completed' },
  { id: 'PF-1018', listing: 'Moth Bean', quantity: 50, price: 51, total: 2550, location: 'Phulera', seller: 'Kisan Feed Collective', status: 'Cancelled' },
]
