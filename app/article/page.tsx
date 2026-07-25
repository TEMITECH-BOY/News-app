type ArticlePageProps = {
  searchParams: Promise<{
    title?: string;
    description?: string;
    image?: string;
    url?: string;
    source?: string;
    publishedAt?: string;
  }>;
};

export default async function ArticlePage({
  searchParams,
}: ArticlePageProps) {
  const params = await searchParams;

  const title = params.title;
  const description = params.description;
  const image = params.image;
  const url = params.url;
  const source = params.source;
  const publishedAt = params.publishedAt;

  if (!title) {
    return (
      <main className="mx-auto max-w-4xl px-6 py-12">
        <h1 className="text-3xl font-bold">
          Article not found
        </h1>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      {/* Article Image */}
      {image && (
        <img
          src={image}
          alt={title}
          className="mb-8 h-[400px] w-full rounded-2xl object-cover"
        />
      )}

      {/* Source */}
      <p className="mb-4 font-semibold uppercase tracking-wider text-blue-600">
        {source}
      </p>

      {/* Title */}
      <h1 className="text-4xl font-bold leading-tight text-gray-900 md:text-5xl">
        {title}
      </h1>

      {/* Date */}
      {publishedAt && (
        <p className="mt-4 text-gray-500">
          Published on{" "}
          {new Date(publishedAt).toLocaleDateString()}
        </p>
      )}

      {/* Description */}
      <p className="mt-8 text-xl leading-8 text-gray-700">
        {description}
      </p>

      {/* Original Article */}
      {url && (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-block rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
        >
          Read Full Article →
        </a>
      )}
    </main>
  );
}