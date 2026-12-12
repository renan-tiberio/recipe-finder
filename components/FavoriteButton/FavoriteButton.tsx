'use client'

import { tv } from 'tailwind-variants'
import { useFavorites } from '@/context/FavoritesContext'
import type { MealSummary } from '@/lib/mealdb/types'

const favoriteButton = tv({
  base: 'inline-flex items-center gap-1.5 rounded-full border font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600',
  variants: {
    saved: {
      true: 'border-orange-600 bg-orange-600 text-white hover:bg-orange-700',
      false:
        'border-stone-300 bg-white text-stone-700 hover:border-orange-500 hover:text-orange-700',
    },
    size: {
      sm: 'px-3 py-1 text-sm',
      md: 'px-4 py-2 text-base',
    },
  },
  defaultVariants: { size: 'sm' },
})

export const FavoriteButton = ({ meal, size }: { meal: MealSummary; size?: 'sm' | 'md' }) => {
  const { isFavorite, toggleFavorite } = useFavorites()
  const saved = isFavorite({ id: meal.id })

  return (
    <button
      type="button"
      onClick={() => toggleFavorite({ meal })}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${meal.name} from favourites` : `Save ${meal.name} to favourites`}
      className={favoriteButton({ saved, size })}
    >
      <span aria-hidden="true">{saved ? '♥' : '♡'}</span>
      {saved ? 'Saved' : 'Save'}
    </button>
  )
}
