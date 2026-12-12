export const Footer = () => (
  <footer className="mt-auto border-t border-stone-200 bg-white">
    <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-6 text-sm text-stone-600 sm:flex-row sm:justify-between">
      <p>Recipe Finder · CPAN 144 Group Project · Renan Tiberio Olovics &amp; Italo Carvalho</p>
      <p>
        Recipes and photos from{" "}
        <a href="https://www.themealdb.com" className="font-medium text-orange-700 underline" target="_blank" rel="noreferrer">
          TheMealDB
        </a>
      </p>
    </div>
  </footer>
);
