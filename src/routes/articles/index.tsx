import { createFileRoute, Link } from "@tanstack/react-router";

const STRAPI_URL = import.meta.env.VITE_STRAPI_URL || "http://localhost:1337";

export const Route = createFileRoute("/articles/")({
  loader: async () => {
    const res = await fetch(`${STRAPI_URL}/api/articles?populate=category`);
    const data = await res.json();
    return { articles: data.data };
  },
  component: ArticlesPage,
});

function ArticlesPage() {
  const { articles } = Route.useLoaderData();

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">All Articles</h1>

      <ul className="space-y-4">
        {articles.map((article: any) => {
          // I Document API finns fälten direkt på artikeln, inte under attributes
          const { title, slug, category } = article;
          return (
            <li
              key={article.id}
              className="border border-gray-200 p-4 rounded-lg hover:shadow-md transition"
            >
              <Link
                to={`/articles/${slug}`} //Error men det fungerar ändå
                className="text-xl font-semibold text-blue-600 hover:underline"
              >
                {title}
              </Link>

              {category && (
                <p className="text-sm text-gray-500">
                  Category: {category.name}
                </p>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
