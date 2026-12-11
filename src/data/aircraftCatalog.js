const imageModules = import.meta.glob('../assets/AirModels/**/*.jpg', {
  eager: true,
  query: '?url',
  import: 'default',
})

const imageOrders = {
  'AirAsia Airbus A320': [3, 1, 2],
  'Airbus Beluga XL': [2, 1, 3],
  'British Airways Airbus A380': [5, 3, 1],
  'Coca-Cola Airbus A380': [1, 3, 2],
  'Emirates Airbus A380': [3, 6, 4],
  'Etihad Airways Airbus A380': [6, 1, 4],
  'FedEx Express Airbus A380': [1, 2, 3],
  'Malaysia Airlines Airbus A380': [3, 1, 2],
  'Oman Air Airbus A330': [2, 3, 1],
  'Pepsi Airbus A380': [3, 2, 1],
  'Philippine Airlines Airbus A380': [2, 1, 3],
  'Qantas Airbus A380': [2, 3, 6],
  'Qatar Airways Airbus A380': [2, 3, 1],
  'SriLankan Airlines Airbus A320': [2, 1, 3],
  'SriLankan Airlines Airbus A330': [2, 1, 3],
  'Vietnam Airlines Airbus A321': [1, 3, 2],
  'Virgin Atlantic Airbus A340': [3, 1, 2],
  'Air Canada Boeing 777': [2, 3, 1],
  'Air China Boeing 777': [2, 3, 1],
  'Air New Zealand Boeing 747': [3, 2, 1],
  'Air New Zealand Boeing 777': [1, 2, 3],
  'American Airlines Boeing 777': [3, 2, 1],
  'Azerbaijan Airlines Boeing 787 Dreamliner': [3, 1, 2],
  'Cathay Pacific Boeing 747': [2, 3, 1],
  'DHL Boeing 757': [3, 1, 2],
  'EgyptAir Boeing 777': [3, 2, 1],
  'FedEx Express Boeing 777F': [3, 1, 2],
  'flydubai Boeing 737 MAX 8': [3, 2, 1],
  'Gulf Air Boeing 787 Dreamliner': [2, 3, 1],
  'Japan Airlines Boeing 777': [2, 1, 3],
  'KLM Boeing 747': [3, 1, 2],
  'Korean Air Boeing 747': [2, 3, 1],
  'Pakistan International Airlines Boeing 747': [2, 3, 1],
  'Qatar Airways Boeing 777': [2, 3, 1],
  'Saudia Boeing 747': [1, 3, 2],
  'Saudia Boeing 777': [3, 1, 2],
  'Singapore Airlines Boeing 777': [2, 1, 3],
  'South African Airways Boeing 747': [2, 1, 3],
  'Swissair Boeing 747': [2, 3, 1],
  'Thai Airways Boeing 747': [2, 3, 1],
  'Thai Airways Boeing 777': [3, 1, 2],
  'Turkish Airlines Boeing 777': [2, 3, 1],
  'UPS Boeing 747': [3, 1, 2],
  'Uzbekistan Airways Boeing 787 Dreamliner': [2, 1, 3],
  'Antonov An-225 Mriya': [3, 2, 1],
  'ATR 72 Regional Turboprop': [1, 3, 2],
  'Qatar Executive Gulfstream G650': [1, 3, 2],
}

export const aircraftCatalog = Object.entries(imageModules).reduce((models, [path, url]) => {
  const segments = path.split('/').filter(Boolean)
  const categoryFolder = segments[segments.length - 3]
  const folderName = segments[segments.length - 2]
  const imageNumber = Number(path.match(/_(\d+)\.jpg$/)?.[1]) || 0
  if (!folderName) return models

  let model = models.find((item) => item.name === folderName)
  if (!model) {
    model = {
      id: folderName.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      name: folderName,
      manufacturer: categoryFolder === 'Boeing'
        ? 'Boeing'
        : categoryFolder === 'Airbus'
          ? 'Airbus'
          : 'Regional & Heavy',
      airline: folderName.split(/\s(?:Airbus|Boeing|ATR|Gulfstream|Mriya)/i)[0],
      aircraftName: folderName.match(/(?:Airbus|Boeing|ATR|Gulfstream|An-225|A\d+|7\d\d|G650).*/)?.[0]
        || folderName,
      family: folderName.match(/A\d+|7\d\d|An-225|G650|ATR/)?.[0] || 'Aircraft',
      images: [],
    }
    models.push(model)
  }
  model.images.push({ url, imageNumber })
  return models
}, []).map((model) => {
  const order = imageOrders[model.name] || []
  const rank = (image) => {
    const preference = order.indexOf(image.imageNumber)
    return preference === -1 ? order.length + image.imageNumber : preference
  }

  return {
    ...model,
    images: model.images
      .sort((a, b) => rank(a) - rank(b))
      .slice(0, 3)
      .map((image) => image.url),
  }
})
