import type { MealSummary } from '@/lib/mealdb/types'

const FAVORITES_KEY = 'recipe-finder:favorites'

// The saved value can be edited by hand in DevTools, so only well-formed recipes are kept.
const isMealSummary = (value: unknown): value is MealSummary =>
  typeof value === 'object' &&
  value !== null &&
  typeof (value as MealSummary).id === 'string' &&
  typeof (value as MealSummary).name === 'string'

export const loadFavorites = (): MealSummary[] => {
  const saved = localStorage.getItem(FAVORITES_KEY)
  if (!saved) return []

  try {
    const parsed: unknown = JSON.parse(saved)
    return Array.isArray(parsed) ? parsed.filter(isMealSummary) : []
  } catch {
    return []
  }
}

export const saveFavorites = ({ favorites }: { favorites: MealSummary[] }) => {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites))
}
