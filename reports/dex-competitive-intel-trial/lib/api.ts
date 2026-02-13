import { SAMPLE_PLACES } from "./data"

export interface Place {
  id: string
  name: string
  area: string
  tags: string[]
  wifiLikely: boolean
  price: number
  rating: number
  addressHint: string
  highlights: string[]
  menu: MenuItem[]
}

export interface MenuItem {
  item: string
  kcal: number
  protein: number
  fiber: number
  sugar: number
  sodium: number
}

// Enhanced places data with more restaurants
const ENHANCED_PLACES: Place[] = [
  ...SAMPLE_PLACES,
  {
    id: "may-veggie",
    name: "May Veggie Home",
    area: "Sukhumvit",
    tags: ["Vegan", "Thai"],
    wifiLikely: true,
    price: 2,
    rating: 4.5,
    addressHint: "Sukhumvit Soi 16",
    highlights: ["Authentic Thai vegan", "Ask for less oil"],
    menu: [
      { item: "Pad Thai (vegan)", kcal: 580, protein: 18, fiber: 8, sugar: 12, sodium: 1100 },
      { item: "Green Curry (less coconut)", kcal: 450, protein: 15, fiber: 6, sugar: 8, sodium: 950 },
    ],
  },
  {
    id: "ethos",
    name: "Ethos",
    area: "Siam/Chidlom",
    tags: ["Vegan", "Organic"],
    wifiLikely: true,
    price: 3,
    rating: 4.7,
    addressHint: "Siam Paragon",
    highlights: ["Organic ingredients", "Customizable bowls"],
    menu: [
      { item: "Superfood Bowl", kcal: 550, protein: 24, fiber: 16, sugar: 9, sodium: 720 },
      { item: "Quinoa Power", kcal: 490, protein: 20, fiber: 12, sugar: 7, sodium: 680 },
    ],
  },
  {
    id: "soul-food",
    name: "Soul Food Mahanakorn",
    area: "Old Town/Riverside",
    tags: ["Healthy", "Thai"],
    wifiLikely: false,
    price: 2,
    rating: 4.4,
    addressHint: "Charoen Krung",
    highlights: ["Traditional with healthy options", "Request steamed"],
    menu: [
      { item: "Steamed Fish + Veggies", kcal: 420, protein: 35, fiber: 8, sugar: 5, sodium: 850 },
      { item: "Tom Yum (clear)", kcal: 280, protein: 20, fiber: 4, sugar: 6, sodium: 1200 },
    ],
  },
]

/**
 * Fetch places data
 * In production, this would call a real API
 * For now, we'll use enhanced sample data and potentially fetch from a public API
 */
export async function fetchPlacesData(): Promise<Place[]> {
  try {
    // Try to fetch from a public API (example: using a mock API or real restaurant data)
    // For demo purposes, we'll use enhanced sample data
    // In production, you could integrate with:
    // - Google Places API
    // - Foursquare API
    // - OpenStreetMap Nominatim
    // - Custom backend API

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    // Return enhanced places data
    return ENHANCED_PLACES
  } catch (error) {
    console.error("Error fetching places:", error)
    // Fallback to sample data
    return SAMPLE_PLACES
  }
}

/**
 * Fetch nutrition data for a food item
 * In production, this could call a nutrition API like:
 * - USDA FoodData Central API
 * - Edamam Food Database API
 * - Nutritionix API
 */
export async function fetchNutritionData(foodName: string): Promise<MenuItem | null> {
  try {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 300))

    // In production, make actual API call here
    // Example:
    // const response = await fetch(`https://api.edamam.com/api/food-database/v2/parser?q=${foodName}&app_id=YOUR_APP_ID&app_key=YOUR_APP_KEY`)
    // const data = await response.json()
    // return transformNutritionData(data)

    return null
  } catch (error) {
    console.error("Error fetching nutrition data:", error)
    return null
  }
}

/**
 * Search for restaurants using a public API
 * This is a placeholder for real API integration
 */
export async function searchRestaurants(query: string, area?: string): Promise<Place[]> {
  try {
    // In production, integrate with:
    // - Google Places API Text Search
    // - Foursquare Places API
    // - Yelp Fusion API

    // For now, filter existing data
    const allPlaces = await fetchPlacesData()
    const lowerQuery = query.toLowerCase()

    return allPlaces.filter(
      (place) =>
        place.name.toLowerCase().includes(lowerQuery) ||
        place.area.toLowerCase().includes(lowerQuery) ||
        place.tags.some((tag) => tag.toLowerCase().includes(lowerQuery))
    )
  } catch (error) {
    console.error("Error searching restaurants:", error)
    return []
  }
}

