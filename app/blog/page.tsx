import type { Metadata } from "next";
import Link from "next/link";
import { articles } from "../lib/articles";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Erectile Dysfunction Blog: Expert Articles & Guides | EDRemedies",
  description:
    "Browse all articles on erectile dysfunction — causes, natural remedies, exercises, supplements, and treatment. Medically reviewed content.",
};

export default function BlogPage() {
  const categories = ["All", "Causes", "Remedies", "Supplements", "Exercises"];

  const grouped = categories.slice(1).map((cat) => ({
    category: cat,
    articles: articles.filter((a) => a.category === cat),
  }));

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <nav className="text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-blue-700">Home</Link>
        <span className="mx-2">›</span>
        <span className="text-gray-700">Blog</span>
      </nav>

      <h1 className="text-4xl font-bold text-gray-900 mb-4">
        Erectile Dysfunction Articles & Guides
      </h1>
      <p className="text-lg text-gray-600 mb-10 leading-relaxed max-w-2xl">
        Evidence-based articles written and reviewed by medical professionals.
        Find answers to your questions about ED causes, treatments, and natural
        remedies.
      </p>

      {grouped.map(({ category, articles: catArticles }) =>
        catArticles.length > 0 ? (
          <section key={category} className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-5 flex items-center gap-3">
              {category}
              <span className="text-sm font-normal text-gray-500 bg-gray-100 px-2.5 py-0.5 rounded-full">
                {catArticles.length} articles
              </span>
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {catArticles.map((article) => (
                <Link
                  key={article.slug}
                  href={`/${article.slug}`}
                  className="group bg-white border border-gray-200 rounded-xl p-5 hover:border-blue-300 hover:shadow-sm transition-all block"
                >
                  <h3 className="font-semibold text-gray-900 group-hover:text-blue-700 transition-colors mb-2 leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-3 line-clamp-2">
                    {article.description}
                  </p>
                  <div className="flex items-center gap-3 text-xs text-gray-400">
                    <span>{article.readingTime}</span>
                    <span>·</span>
                    <span>Updated {new Date(article.updatedDate).toLocaleDateString("en-US", { year: "numeric", month: "short" })}</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ) : null
      )}

      {/* All articles with no category yet */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-5">All Articles</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {articles.map((article) => (
            <Link
              key={article.slug}
              href={`/${article.slug}`}
              className="group border border-gray-200 rounded-xl p-4 hover:border-blue-300 hover:shadow-sm transition-all block"
            >
              <span className="inline-block text-xs font-semibold uppercase tracking-wide text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full mb-2">
                {article.category}
              </span>
              <h3 className="font-semibold text-gray-900 group-hover:text-blue-700 transition-colors text-sm leading-snug">
                {article.title}
              </h3>
              <p className="text-xs text-gray-500 mt-2">{article.readingTime}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
