const products = [
  {
    name: "L-Arginine Supplement",
    rating: 4.5,
    benefit:
      "Boosts nitric oxide production to support healthy blood flow and firmer erections. Clinically studied amino acid.",
    href: "#",
  },
  {
    name: "Zinc + Magnesium Complex",
    rating: 4.4,
    benefit:
      "Supports healthy testosterone levels. Zinc deficiency is directly linked to low libido and poor erectile function.",
    href: "#",
  },
  {
    name: "Ashwagandha Root Extract",
    rating: 4.6,
    benefit:
      "Adaptogenic herb shown to reduce cortisol, boost testosterone, and improve sexual performance under stress.",
    href: "#",
  },
];

function StarRating({ rating }: { rating: number }) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <span className="flex items-center gap-0.5" aria-label={`${rating} stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${
            i < full
              ? "text-yellow-400"
              : i === full && half
              ? "text-yellow-400"
              : "text-gray-300"
          }`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className="ml-1 text-sm text-gray-600">{rating}/5</span>
    </span>
  );
}

export default function AffiliateProducts() {
  return (
    <section className="my-10 bg-amber-50 rounded-2xl p-6 sm:p-8 border border-amber-100">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        Top Supplements That May Support Erectile Function
      </h2>
      <p className="text-gray-600 text-sm mb-6">
        These are among the most studied natural supplements for male sexual
        health. Always consult a doctor before starting any supplement.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {products.map((product) => (
          <div
            key={product.name}
            className="bg-white rounded-xl p-5 shadow-sm border border-amber-100 flex flex-col gap-3"
          >
            <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
            </div>
            <h3 className="font-bold text-gray-900 text-base">{product.name}</h3>
            <StarRating rating={product.rating} />
            <p className="text-sm text-gray-600 flex-1">{product.benefit}</p>
            <a
              href={product.href}
              rel="nofollow noopener"
              target="_blank"
              className="mt-auto inline-flex items-center justify-center px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold rounded-lg transition-colors"
            >
              View on Amazon →
            </a>
          </div>
        ))}
      </div>

      <p className="mt-5 text-xs text-gray-500">
        <strong>Affiliate Disclosure & Disclaimer:</strong> Links marked "View
        on Amazon" may earn us a commission at no extra cost to you. These
        products are not evaluated by the FDA and are not intended to diagnose,
        treat, cure, or prevent any disease. Consult your doctor before use.
      </p>
    </section>
  );
}
