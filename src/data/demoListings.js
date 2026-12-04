import bajraImage from '../assets/bajra.jpeg'
import mothBeanImage from '../assets/moth-bean.jpeg'
import wheatStrawImage from '../assets/wheat-straw.jpeg'
import { demoListings } from './data/demoListings'

export const demoListings = [
  {
    id: 'bajra',
    name: 'Bajra',
    price: '₹27/kg',
    availability: '280 kg available',
    location: 'Chomu, Jaipur district',
    seller: 'Meena Dairy Farm',
    report: 'Report available',
    image: bajraImage,
  },
  {
    id: 'moth-bean',
    name: 'Moth Bean',
    price: '₹51/kg',
    availability: '120 kg available',
    location: 'Phulera, Jaipur district',
    seller: 'Kisan Feed Collective',
    report: 'No report',
    image: mothBeanImage,
  },
  {
    id: 'wheat-straw',
    name: 'Wheat Straw',
    price: '₹8/kg',
    availability: '640 kg available',
    location: 'Bagru, Jaipur district',
    seller: 'Sharma Dairy Farm',
    report: 'No report',
    image: wheatStrawImage,
  },
]
