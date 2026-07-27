import { getTopHeadlines } from "../lib/newsApi";
import LoadMore from "../components/LoadMore";

export default async function Home() {
  const data = await getTopHeadlines();

  return (
    <main className="mx-auto mb-12 max-w-7xl px-6 py-12">
      <section className="flex flex-col items-center justify-center text-center">
        <p className="mb-4 font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          Stay Informed
        </p>

        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white md:text-5xl">
          The Latest News,
          <br />
          All in One Place
        </h1>

        <p className="mt-6 text-lg text-gray-600 dark:text-gray-400">
          Stay updated with the latest stories from around the world.
        </p>
      </section>

      <section className="mt-12">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            Latest News
          </h2>

          <span className="text-gray-500 dark:text-gray-400">
            {data.articles.length} articles
          </span>
        </div>

        <LoadMore
          initialArticles={data.articles}
          category="general"
        />
      </section>
    </main>
  );
}