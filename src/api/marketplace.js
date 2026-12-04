
const API_BASE_URL = 'http://127.0.0.1:8000'

// Reusable request function with existing login authentication.
export async function marketplaceRequest(endpoint, options = {}) {
  const token = localStorage.getItem('pashufeed_token')

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  })

  if (!response.ok) {
    let message = 'Something went wrong.'

    try {
      const error = await response.json()
      message = error.detail || message
    } catch {
      // Keep the default error message.
    }

    throw new Error(message)
  }

  if (response.status === 204) return null

  return response.json()
}

// Fetch available marketplace listings.
export function getListings(filters = {}) {
  const params = new URLSearchParams()

  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      params.set(key, value)
    }
  })

  const query = params.toString()

  return marketplaceRequest(
    `/api/listings/${query ? `?${query}` : ''}`
  )
}

// Fetch one listing by its numeric ID.
export function getListing(listingId) {
  return marketplaceRequest(`/api/listings/${listingId}`)
}
