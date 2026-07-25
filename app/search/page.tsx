import { searchNews } from "@/lib/newsApi";
import NewsCard from "@/components/NewsCard";

type SearchPageProps = {
  searchParams: Promise<{
    q?: string;
  }>;
};

export default async function SearchPage({
  searchParams,
}: SearchPageProps) {
  const params = await searchParams;
  const query = params.q;

  if (!query) {
    return (
      <main className="mx-auto max-w-7xl px-6 py-12">
        <h1 className="text-4xl font-bold">
          Search News
        </h1>

        <p className="mt-4 text-gray-600">
          Enter a search term to find news articles.
        </p>
      </main>
    );
  }

  const data = await searchNews(query);

  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <section className="mb-10">
        <p className="font-semibold uppercase tracking-wider text-blue-600">
          Search Results
        </p>

        <h1 className="mt-3 text-4xl font-bold">
          Results for: "{query}"
        </h1>
      </section>

      {data.articles.length === 0 ? (
        <p className="text-gray-600">
          No articles found.
        </p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {data.articles.map((article: any, index: number) => (
            <NewsCard
              key={`${article.url}-${index}`}
              article={article}
            />
          ))}
        </div>
      )}
    </main>
  );
}