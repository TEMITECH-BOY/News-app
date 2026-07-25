import { getTopHeadlines } from "../lib/newsApi";
import NewsCard from "../components/NewsCard";

export default async function Home() {
  const data = await getTopHeadlines();

  return (
    <main className="mx-auto max-w-7xl mb-12 px-6 py-12">
      <section className="flex flex-col  text-center item-center justify-center">
        <p className="mb-4 font-semibold uppercase tracking-wider text-blue-600">
          Stay Informed
        </p>

        <h1 className="text-2xl font-semibold text-gray-900 md:text-5xl">
          The Latest News,
      <br/>
          All in One Place
        </h1>

        <p className="mt-6 text-lg text-gray-600">
          Stay updated with the latest stories from around the world.
        </p>
      </section>

      <section>
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-3xl font-bold text-gray-900">
            Latest News
          </h2>

          <span className="text-gray-500">
            {data.articles.length} articles
          </span>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {data.articles.map((article: any, index: number) => (
            <NewsCard
              key={`${article.url}-${index}`}
              article={article}
            />
          ))}
        </div>
      </section>
    </main>
  );
}