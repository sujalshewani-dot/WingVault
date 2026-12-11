import { aircraftCatalog } from './aircraftCatalog'
import { pricingTiers } from './pricingTiers'

const featuredProductIds = new Set([
  'pakistan-international-airlines-boeing-747',
  'emirates-airbus-a380',
  'qatar-airways-airbus-a380',
  'saudia-boeing-777',
  'turkish-airlines-boeing-777',
  'azerbaijan-airlines-boeing-787-dreamliner',
  'lufthansa-airbus-a380',
  'fedex-express-boeing-777f',
])

const aircraftProducts = aircraftCatalog.map((model, index) => ({
  ...model,
  productCode: `WV-${String(index + 1).padStart(4, '0')}`,
  type: 'aircraft',
  description: '',
  published: true,
  featured: featuredProductIds.has(model.id),
  tiers: pricingTiers.map((tier) => ({ ...tier, stock: null })),
}))

const accessoryProduct = {
  id: 'vintage-cruiser-motorcycle',
  productCode: `WV-${String(aircraftProducts.length + 1).padStart(4, '0')}`,
  type: 'accessory',
  name: 'Vintage Harley-Davidson Style Cruiser Motorcycle Metal Model',
  airline: 'Accessory',
  manufacturer: 'Motorcycle model',
  aircraftName: 'Vintage cruiser motorcycle',
  family: 'Die-cast motorcycle',
  description: 'A heavy-duty die-cast metal cruiser with vintage-inspired black styling—an eye-catching showpiece for an office desk, shelf, or home décor.',
  images: [
    '/media/accessories/harley-cruiser-lifestyle.jpeg',
    '/media/accessories/harley-cruiser-side.jpeg',
    '/media/accessories/harley-cruiser-detail.jpeg',
  ],
  specs: [
    ['Style', 'Vintage cruiser'],
    ['Material', 'Die-cast metal'],
    ['Finish', 'Black'],
    ['Display', 'Office or home décor'],
  ],
  published: true,
  featured: false,
  tiers: [{ size: 'one-size', label: 'One size', price: 15000, stock: null }],
}

export const defaultProducts = [...aircraftProducts, accessoryProduct]
