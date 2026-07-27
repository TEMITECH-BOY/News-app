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

type NewsCardProps = {
  article: Article;
};

export default function NewsCard({ article }: NewsCardProps) {
  return (
    <article className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:shadow-lg dark:border-gray-800 dark:bg-gray-900">
      {article.image ? (
        <img
          src={article.image}
          alt={article.title}
          className="h-52 w-full object-cover"
        />
      ) : (
        <div className="flex h-52 items-center justify-center bg-gray-200 dark:bg-gray-800">
          <p className="text-gray-500 dark:text-gray-400">
            No image available
          </p>
        </div>
      )}

      <div className="p-5">
        <p className="mb-2 text-sm text-blue-600 dark:text-blue-400">
          {article.source.name}
        </p>

        <h2 className="mb-3 text-xl font-bold text-gray-900 dark:text-white">
          {article.title}
        </h2>

        <p className="line-clamp-3 text-gray-600 dark:text-gray-400">
          {article.description ||
            "No description available for this article."}
        </p>

        <div className="mt-5 flex items-center justify-between">
          <p className="text-sm text-gray-500 dark:text-gray-500">
            {new Date(article.publishedAt).toLocaleDateString()}
          </p>

          <a
            href={`/article?title=${encodeURIComponent(
              article.title
            )}&description=${encodeURIComponent(
              article.description
            )}&image=${encodeURIComponent(
              article.image
            )}&url=${encodeURIComponent(
              article.url
            )}&source=${encodeURIComponent(
              article.source.name
            )}&publishedAt=${encodeURIComponent(
              article.publishedAt
            )}`}
            className="font-semibold text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
          >
            Read More →
          </a>
        </div>
      </div>
    </article>
  );
}