export async function getTopHeadlines(
  category = "general",
  page = 1
) {
  const apiKey = process.env.GNEWS_API_KEY;

  const response = await fetch(
    `https://gnews.io/api/v4/top-headlines?category=${category}&lang=en&country=us&max=10&page=${page}&apikey=${apiKey}`,
    {
      next: {
        revalidate: 300,
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch news");
  }

  return response.json();
}
export async function searchNews(query: string) {
  const apiKey = process.env.GNEWS_API_KEY;

  const response = await fetch(
    `https://gnews.io/api/v4/search?q=${encodeURIComponent(
      query
    )}&lang=en&max=10&apikey=${apiKey}`,
    {
      next: {
        revalidate: 300,
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to search news");
  }

  return response.json();
}