import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { FavoriteButton } from '@/components/FavoriteButton/FavoriteButton'
import { IngredientChecklist } from '@/components/IngredientChecklist/IngredientChecklist'
import { getMeal } from '@/lib/mealdb/get-meal'

export const RecipeDetails = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params
  const meal = await getMeal({ id })
  if (!meal) notFound()

  const { instructions, ingredients, tags, youtube, ...summary } = meal

  return (
    <article className="flex flex-col gap-8">
      <Link href="/" className="w-fit text-sm font-medium text-orange-700 hover:underline">
        ← Back to recipes
      </Link>

      <header className="grid gap-6 md:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-xl bg-stone-100">
          <Image
            src={meal.thumbnail}
            alt={meal.name}
            fill
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col gap-4">
          <h1 className="text-3xl font-bold text-stone-900 sm:text-4xl">{meal.name}</h1>
          <p className="text-stone-600">{[meal.category, meal.area].filter(Boolean).join(' · ')}</p>
          {tags.length > 0 && (
            <ul className="flex flex-wrap gap-2" aria-label="Tags">
              {tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full bg-stone-100 px-3 py-1 text-sm text-stone-700"
                >
                  {tag}
                </li>
              ))}
            </ul>
          )}
          <div className="flex flex-wrap gap-3">
            <FavoriteButton meal={summary} size="md" />
            {youtube && (
              <a
                href={youtube}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center rounded-full border border-stone-300 bg-white px-4 py-2 font-medium text-stone-700 hover:border-orange-500 hover:text-orange-700"
              >
                Watch on YouTube
              </a>
            )}
          </div>
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-[1fr_2fr]">
        <IngredientChecklist ingredients={ingredients} />
        <section
          aria-labelledby="steps-heading"
          className="rounded-xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6"
        >
          <h2 id="steps-heading" className="text-xl font-semibold text-stone-900">
            Instructions
          </h2>
          <ol className="mt-3 flex list-decimal flex-col gap-3 pl-5 text-stone-800 marker:font-semibold marker:text-orange-700">
            {instructions.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        </section>
      </div>
    </article>
  )
}
