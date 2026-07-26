"use client";

import { useEffect, useState } from "react";
import NewsCard from "@/components/NewsCard";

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

export default function BookmarksPage() {
  const [bookmarks, setBookmarks] = useState<Article[]>([]);

  useEffect(() => {
    const savedArticles = JSON.parse(
      localStorage.getItem("bookmarks") || "[]"
    );

    setBookmarks(savedArticles);
  }, []);

  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <section className="mb-10">
        <p className="font-semibold uppercase tracking-wider text-blue-600">
          Your Collection
        </p>

        <h1 className="mt-3 text-4xl font-bold">
          Saved Articles
        </h1>
      </section>

      {bookmarks.length === 0 ? (
        <div className="rounded-xl border p-10 text-center">
          <p className="text-lg text-gray-600">
            You have no saved articles yet.
          </p>

          <p className="mt-2 text-gray-500">
            Save articles to read them later.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {bookmarks.map((article) => (
            <NewsCard
              key={article.url}
              article={article}
            />
          ))}
        </div>
      )}
    </main>
  );
}