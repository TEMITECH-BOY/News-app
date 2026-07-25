import { getTopHeadlines } from "@/lib/newsApi";
import NewsCard from "@/components/NewsCard";

type CategoryPageProps = {
  params: Promise<{
    category: string;
  }>;
};

export default async function CategoryPage({
  params,
}: CategoryPageProps) {
  const { category } = await params;

  const data = await getTopHeadlines(category);

  const categoryName =
    category.charAt(0).toUpperCase() + category.slice(1);

  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <section className="mb-10">
        <p className="mb-3 font-semibold uppercase tracking-wider text-blue-600">
          News Category
        </p>

        <h1 className="text-4xl font-bold text-gray-900 md:text-5xl">
          {categoryName} News
        </h1>

        <p className="mt-4 text-gray-600">
          Latest news and stories from the {categoryName.toLowerCase()} category.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {data.articles.map((article: any, index: number) => (
          <NewsCard
            key={`${article.url}-${index}`}
            article={article}
          />
        ))}
      </section>
    </main>
  );
}