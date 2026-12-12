'use client'

import { createContext, type ReactNode, useContext, useEffect, useState } from 'react'
import type { MealSummary } from '@/lib/mealdb/types'
import { loadFavorites, saveFavorites } from '@/utils/localStorage'

type FavoritesContextValue = {
  favorites: MealSummary[]
  isLoaded: boolean
  isFavorite: (params: { id: string }) => boolean
  toggleFavorite: (params: { meal: MealSummary }) => void
  clearFavorites: () => void
}

const FavoritesContext = createContext<FavoritesContextValue | null>(null)

export const FavoritesProvider = ({ children }: { children: ReactNode }) => {
  // null means "not read from localStorage yet".
  const [savedFavorites, setSavedFavorites] = useState<MealSummary[] | null>(null)

  // localStorage only exists in the browser, so it is read once the page is mounted.
  // Reading it during the first render would make the server HTML and the browser HTML differ.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSavedFavorites(loadFavorites())
  }, [])

  const favorites = savedFavorites ?? []

  const updateFavorites = ({ next }: { next: MealSummary[] }) => {
    setSavedFavorites(next)
    saveFavorites({ favorites: next })
  }

  const isFavorite = ({ id }: { id: string }) => favorites.some((meal) => meal.id === id)

  const toggleFavorite = ({ meal }: { meal: MealSummary }) => {
    if (isFavorite({ id: meal.id })) {
      updateFavorites({
        next: favorites.filter((saved) => saved.id !== meal.id),
      })
      return
    }
    updateFavorites({ next: [...favorites, meal] })
  }

  const clearFavorites = () => updateFavorites({ next: [] })

  return (
    <FavoritesContext
      value={{
        favorites,
        isLoaded: savedFavorites !== null,
        isFavorite,
        toggleFavorite,
        clearFavorites,
      }}
    >
      {children}
    </FavoritesContext>
  )
}

export const useFavorites = () => {
  const context = useContext(FavoritesContext)
  if (!context) {
    throw new Error('useFavorites must be used inside <FavoritesProvider>')
  }
  return context
}
