import Image from "next/image";
import Link from "next/link";
import BookmarkButton from "@/components/BookmarkButton";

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

        <Link
          href="/"
          className="mt-6 inline-block text-blue-600 hover:underline"
        >
          ← Back to latest news
        </Link>
      </main>
    );
  }

  const article = {
    title,
    description: description || "",
    image: image || "",
    url: url || "",
    publishedAt: publishedAt || "",
    source: {
      name: source || "",
    },
  };

  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      {/* Back Button */}
      <Link
        href="/"
        className="mb-8 inline-block text-sm font-semibold text-blue-600 hover:underline"
      >
        ← Back to latest news
      </Link>

      {/* Source */}
      <p className="mb-4 font-semibold uppercase tracking-wider text-blue-600">
        {source}
      </p>

      {/* Title */}
      <h1 className="text-4xl font-bold leading-tight text-gray-900 md:text-6xl">
        {title}
      </h1>

      {/* Date */}
      {publishedAt && (
        <p className="mt-5 text-gray-500">
          Published on{" "}
          {new Date(publishedAt).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      )}

      {/* Image */}
      {image && (
       <div className="relative mt-8 h-[300px] w-full overflow-hidden rounded-2xl md:h-[500px]">
  <Image
    src={image}
    alt={title}
    fill
    priority
    className="object-cover"
  />
</div>
      )}

      {/* Description */}
      {description && (
        <p className="mt-8 text-xl leading-9 text-gray-700">
          {description}
        </p>
      )}

      {/* Actions */}
      <div className="mt-10 flex flex-wrap gap-4">
        <BookmarkButton article={article} />

        {url && (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Read Full Article →
          </a>
        )}
      </div>
    </main>
  );
}