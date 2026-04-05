import Link from "next/link";

interface RelatedArticle {
  title: string;
  href: string;
}

interface RelatedArticlesProps {
  articles: RelatedArticle[];
}

export default function RelatedArticles({ articles }: RelatedArticlesProps) {
  if (!articles.length) return null;

  return (
    <section className="my-10 bg-gray-50 rounded-xl p-6 border border-gray-200">
      <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
        <svg
          className="w-5 h-5 text-blue-700"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 9l3 3-3 3m-6-3h9m6 0a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        Read Also
      </h2>
      <ul className="space-y-3">
        {articles.map((article) => (
          <li key={article.href} className="flex items-start gap-2">
            <span className="mt-1.5 w-1.5 h-1.5 bg-blue-700 rounded-full flex-shrink-0" />
            <Link
              href={article.href}
              className="text-blue-700 hover:text-blue-900 hover:underline font-medium text-sm leading-snug transition-colors"
            >
              {article.title}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
