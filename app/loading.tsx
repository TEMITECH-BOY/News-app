export default function Loading() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <div className="mb-10">
        <div className="h-4 w-32 animate-pulse rounded bg-gray-200" />

        <div className="mt-4 h-12 w-3/4 animate-pulse rounded bg-gray-200" />

        <div className="mt-4 h-6 w-1/2 animate-pulse rounded bg-gray-200" />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div
            key={item}
            className="overflow-hidden rounded-xl border"
          >
            <div className="h-52 animate-pulse bg-gray-200" />

            <div className="space-y-4 p-5">
              <div className="h-4 animate-pulse rounded bg-gray-200" />
              <div className="h-6 animate-pulse rounded bg-gray-200" />
              <div className="h-16 animate-pulse rounded bg-gray-200" />
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}