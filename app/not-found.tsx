import Link from "next/link";

const NotFound = () => (
  <div className="flex flex-col items-start gap-3 rounded-xl border border-stone-200 bg-white p-8">
    <h1 className="text-2xl font-bold text-stone-900">Recipe not found</h1>
    <p className="text-stone-600">This page or recipe does not exist. It may have been removed from TheMealDB.</p>
    <Link href="/" className="rounded-lg bg-orange-600 px-5 py-2.5 font-semibold text-white hover:bg-orange-700">
      Back to recipes
    </Link>
  </div>
);

export default NotFound;
