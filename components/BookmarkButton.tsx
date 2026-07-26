"use client";

import { useEffect, useState } from "react";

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

type BookmarkButtonProps = {
  article: Article;
};

export default function BookmarkButton({
  article,
}: BookmarkButtonProps) {
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    const savedArticles = JSON.parse(
      localStorage.getItem("bookmarks") || "[]"
    );

    const alreadySaved = savedArticles.some(
      (savedArticle: Article) =>
        savedArticle.url === article.url
    );

    setIsSaved(alreadySaved);
  }, [article.url]);

  function toggleBookmark() {
    const savedArticles = JSON.parse(
      localStorage.getItem("bookmarks") || "[]"
    );

    if (isSaved) {
      const updatedArticles = savedArticles.filter(
        (savedArticle: Article) =>
          savedArticle.url !== article.url
      );

      localStorage.setItem(
        "bookmarks",
        JSON.stringify(updatedArticles)
      );

      setIsSaved(false);
    } else {
      const updatedArticles = [
        ...savedArticles,
        article,
      ];

      localStorage.setItem(
        "bookmarks",
        JSON.stringify(updatedArticles)
      );

      setIsSaved(true);
    }
  }

  return (
    <button
      onClick={toggleBookmark}
      className="rounded-lg border px-4 py-2 font-semibold hover:bg-gray-100"
    >
      {isSaved ? "🔖 Saved" : "🔖 Save Article"}
    </button>
  );
}