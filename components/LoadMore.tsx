"use client";

import { useState } from "react";
import NewsCard from "./NewsCard";

type Article = {
  title: string;
  description: string;
  image: string;
  url: string;
  publishedAt: string;
  source: {
    name: string;
  };
};

type LoadMoreProps = {
  initialArticles: Article[];
  category?: string;
};

export default function LoadMore({
  initialArticles,
  category = "general",
}: LoadMoreProps) {
  const [articles, setArticles] =
    useState<Article[]>(initialArticles);

  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  async function loadMore() {
    try {
      setLoading(true);

      const nextPage = page + 1;

      const response = await fetch(
        `/api/news?page=${nextPage}&category=${category}`
      );

      if (!response.ok) {
        throw new Error("Failed to load more articles");
      }

      const data = await response.json();

      if (!data.articles || data.articles.length === 0) {
        setHasMore(false);
        return;
      }

      setArticles((currentArticles) => [
        ...currentArticles,
        ...data.articles,
      ]);

      setPage(nextPage);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <NewsCard
            key={article.url}
            article={article}
          />
        ))}
      </div>

      {hasMore && (
        <div className="mt-12 text-center">
          <button
            onClick={loadMore}
            disabled={loading}
            className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Loading..." : "Load More"}
          </button>
        </div>
      )}
    </>
  );
}