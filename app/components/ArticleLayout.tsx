import Link from "next/link";

interface BreadcrumbItem {
  label: string;
  href: string;
}

interface ArticleLayoutProps {
  children: React.ReactNode;
  title: string;
  description: string;
  publishedDate: string;
  updatedDate: string;
  readingTime: string;
  breadcrumbs: BreadcrumbItem[];
  articleSchema: object;
}

export default function ArticleLayout({
  children,
  title,
  description,
  publishedDate,
  updatedDate,
  readingTime,
  breadcrumbs,
  articleSchema,
}: ArticleLayoutProps) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1 text-sm text-gray-500">
            {breadcrumbs.map((crumb, i) => (
              <li key={crumb.href} className="flex items-center gap-1">
                {i > 0 && <span className="text-gray-400">›</span>}
                {i < breadcrumbs.length - 1 ? (
                  <Link
                    href={crumb.href}
                    className="hover:text-blue-700 transition-colors"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-gray-700" aria-current="page">
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        {/* Article header */}
        <header className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight mb-4">
            {title}
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed mb-5">
            {description}
          </p>

          {/* Meta row */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 border-t border-b border-gray-100 py-3">
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {readingTime}
            </span>
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Updated:{" "}
              {new Date(updatedDate).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          </div>

          {/* Trust signal */}
          <div className="trust-signal mt-5">
            <p className="text-sm text-blue-900">
              <strong>Medically Reviewed</strong> — This article has been
              reviewed by Dr. James Carter, MD (Urologist) for medical accuracy.
              Published{" "}
              {new Date(publishedDate).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
              . Information is updated regularly.
            </p>
          </div>
        </header>

        {/* Article content */}
        <div className="prose-health">{children}</div>

        {/* Bottom disclaimer */}
        <div className="disclaimer-box mt-10">
          <p>
            <strong>Medical Disclaimer:</strong> The information on this page is
            for educational purposes only and should not be considered medical
            advice. Erectile dysfunction can have serious underlying causes.
            Always consult a qualified healthcare provider for diagnosis and
            treatment.
          </p>
        </div>
      </div>
    </>
  );
}
