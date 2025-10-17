import { createFileRoute } from "@tanstack/react-router";
import { BlocksRenderer } from "@strapi/blocks-react-renderer";

const STRAPI_URL = import.meta.env.VITE_STRAPI_URL || "http://localhost:1337";

export const Route = createFileRoute("/articles/$slug")({
  loader: async ({ params }) => {
    const res = await fetch(
      `${STRAPI_URL}/api/articles?filters[slug][$eq]=${params.slug}&populate=category`
    );
    const data = await res.json();
    const article = data.data[0] || null;
    return { article };
  },
  component: ArticlePage,
});

function ArticlePage() {
  const { article } = Route.useLoaderData();

  if (!article)
    return <p className="text-center mt-10">Artikel hittades inte 😢</p>;

  // I Document API finns fälten direkt på artikeln
  const { title, content, category } = article;

  return (
    <article className="prose lg:prose-xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-4">{title}</h1>
      {category && (
        <p className="text-gray-500 mb-4">Category: {category.name}</p>
      )}

      <BlocksRenderer content={content} />
    </article>
  );
}
