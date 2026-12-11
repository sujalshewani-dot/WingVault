import { useCallback, useRef, useState } from 'react'
import { defaultProducts } from '../data/defaultProducts'
import { StoreDataContext } from './StoreDataContext'

const STORAGE_KEY = 'wingvault_store_preview_v1'

function loadStore() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) return { products: defaultProducts, orders: [], error: '' }
    const parsed = JSON.parse(stored)
    if (!Array.isArray(parsed.products) || !Array.isArray(parsed.orders)) {
      throw new Error('Saved store data has an invalid shape.')
    }
    return { products: parsed.products, orders: parsed.orders, error: '' }
  } catch (error) {
    console.error('Unable to load WingVault preview data from this browser.', error)
    return {
      products: defaultProducts,
      orders: [],
      error: 'Saved preview data could not be read. Changes may not persist in this browser.',
    }
  }
}

function createOrderId(existingOrders) {
  const date = new Date()
  const datePart = [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('')
  let id
  do {
    const randomPart = window.crypto?.randomUUID
      ? window.crypto.randomUUID().replace(/-/g, '').slice(0, 8).toUpperCase()
      : Math.random().toString(36).slice(2, 10).toUpperCase()
    id = `WV-${datePart}-${randomPart}`
  } while (existingOrders.some((order) => order.id === id))
  return id
}

function getTier(product, size) {
  return product?.tiers.find((tier) => String(tier.size) === String(size))
}

export default function StoreDataProvider({ children }) {
  const [store, setStore] = useState(loadStore)
  const storeRef = useRef(store)

  const commit = useCallback((update) => {
    let next = update(storeRef.current)
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({
        products: next.products,
        orders: next.orders,
      }))
      next = { ...next, error: '' }
    } catch (error) {
      console.error('Unable to save WingVault preview data in this browser.', error)
      next = {
        ...next,
        error: 'Browser storage is unavailable or full. Changes will not persist after refresh.',
      }
    }
    storeRef.current = next
    setStore(next)
  }, [])

  const addProduct = useCallback((product) => {
    let createdProduct
    commit((current) => {
      const nextNumber = current.products.reduce((max, item) => {
        const number = Number(item.productCode?.match(/^WV-(\d+)$/)?.[1]) || 0
        return Math.max(max, number)
      }, 0) + 1
      createdProduct = {
        ...product,
        productCode: `WV-${String(nextNumber).padStart(4, '0')}`,
      }
      return { ...current, products: [...current.products, createdProduct] }
    })
    return createdProduct
  }, [commit])

  const updateProduct = useCallback((product) => {
    commit((current) => ({
      ...current,
      products: current.products.map((item) => item.id === product.id ? product : item),
    }))
  }, [commit])

  const archiveProduct = useCallback((productId) => {
    commit((current) => ({
      ...current,
      products: current.products.map((item) => item.id === productId
        ? { ...item, published: false }
        : item),
    }))
  }, [commit])

  const validateOrder = useCallback((items) => {
    const current = storeRef.current
    for (const item of items) {
      const product = current.products.find((candidate) => candidate.id === item.model.id)
      const tier = getTier(product, item.tier.size)
      if (!product || !tier) return `${item.model.name} is no longer available. Refresh and try again.`
      if (tier.stock !== null && tier.stock < item.quantity) {
        return `${product.name} (${tier.label}) has only ${tier.stock} in stock.`
      }
    }
    return ''
  }, [])

  const createOrder = useCallback(({ customer, items, deliveryFee }) => {
    const order = {
      id: createOrderId(storeRef.current.orders),
      createdAt: new Date().toISOString(),
      customer,
      items: items.map(({ model, tier, quantity }) => ({
        productId: model.id,
        productCode: model.productCode,
        productName: model.name,
        airline: model.airline,
        image: model.images?.[0] || '',
        tier: { size: tier.size, label: tier.label, scale: tier.scale || '', price: tier.price },
        quantity,
      })),
      subtotal: items.reduce((total, item) => total + item.tier.price * item.quantity, 0),
      deliveryFee,
      total: items.reduce((total, item) => total + item.tier.price * item.quantity, deliveryFee),
      paymentStatus: 'pending',
      orderStatus: 'awaiting-payment',
    }
    commit((current) => ({ ...current, orders: [order, ...current.orders] }))
    return order
  }, [commit])

  const confirmOrderPayment = useCallback((orderId) => {
    let result = { ok: false, message: 'Order not found.' }
    commit((current) => {
      const order = current.orders.find((item) => item.id === orderId)
      if (!order) return current
      if (order.paymentStatus === 'confirmed') {
        result = { ok: true, message: 'Payment was already confirmed.' }
        return current
      }

      const requiredByProduct = new Map()
      for (const item of order.items) {
        const key = `${item.productId}:${item.tier.size}`
        requiredByProduct.set(key, (requiredByProduct.get(key) || 0) + item.quantity)
      }
      for (const [key, quantity] of requiredByProduct) {
        const [productId, size] = key.split(':')
        const product = current.products.find((item) => item.id === productId)
        const tier = getTier(product, size)
        if (!product || !tier) {
          result = { ok: false, message: `Inventory record missing for ${product?.name || productId}.` }
          return current
        }
        if (tier.stock !== null && tier.stock < quantity) {
          result = {
            ok: false,
            message: `Not enough ${tier.label} stock for ${product.name}; ${tier.stock} available, ${quantity} required.`,
          }
          return current
        }
      }

      const products = current.products.map((product) => ({
        ...product,
        tiers: product.tiers.map((tier) => {
          const quantity = requiredByProduct.get(`${product.id}:${tier.size}`)
          return quantity && tier.stock !== null
            ? { ...tier, stock: tier.stock - quantity }
            : tier
        }),
      }))
      const orders = current.orders.map((item) => item.id === orderId
        ? {
            ...item,
            paymentStatus: 'confirmed',
            orderStatus: 'processing',
            paymentConfirmedAt: new Date().toISOString(),
          }
        : item)
      result = { ok: true, message: 'Payment confirmed. Any configured size stock has been reduced.' }
      return { ...current, products, orders }
    })
    return result
  }, [commit])

  const updateOrderStatus = useCallback((orderId, orderStatus) => {
    commit((current) => ({
      ...current,
      orders: current.orders.map((order) => order.id === orderId
        ? { ...order, orderStatus }
        : order),
    }))
  }, [commit])

  const value = {
    products: store.products,
    orders: store.orders,
    storageError: store.error,
    addProduct,
    updateProduct,
    archiveProduct,
    validateOrder,
    createOrder,
    confirmOrderPayment,
    updateOrderStatus,
  }

  return <StoreDataContext.Provider value={value}>{children}</StoreDataContext.Provider>
}
