import { getTopHeadlines } from "@/lib/newsApi";
import LoadMore from "@/components/LoadMore";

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
    <main className="mx-auto mb-12 max-w-7xl bg-white px-6 py-12 dark:bg-gray-950">
      <section className="mb-10">
        <p className="mb-3 font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          News Category
        </p>

        <h1 className="text-4xl font-bold text-gray-900 dark:text-white md:text-5xl">
          {categoryName} News
        </h1>

        <p className="mt-4 text-gray-600 dark:text-gray-400">
          Latest news and stories from the{" "}
          {categoryName.toLowerCase()} category.
        </p>
      </section>

      <LoadMore
        initialArticles={data.articles}
        category={category}
      />
    </main>
  );
}