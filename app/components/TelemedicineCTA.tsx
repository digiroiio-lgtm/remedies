export default function TelemedicineCTA() {
  return (
    <section className="my-10 bg-teal-700 rounded-2xl p-8 text-white">
      <div className="max-w-2xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-teal-600 rounded-full px-4 py-1.5 text-sm font-medium mb-4">
          <span className="w-2 h-2 bg-teal-300 rounded-full animate-pulse" />
          FDA-Approved Options Available
        </div>

        <h2 className="text-2xl sm:text-3xl font-bold mb-3">
          Online ED Treatment Options
        </h2>
        <p className="text-teal-100 text-lg mb-6 leading-relaxed">
          Compare FDA-approved ED treatments — available via telehealth without
          the awkward in-office visit. Discreet shipping, licensed physicians,
          and competitive pricing.
        </p>

        <a
          href="/ed-treatment"
          className="inline-flex items-center px-8 py-3.5 bg-white text-teal-800 font-bold text-base rounded-xl hover:bg-teal-50 transition-colors shadow-sm"
        >
          View treatment options →
        </a>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
          {[
            {
              name: "Sildenafil (Generic Viagra)",
              desc: "Fast-acting, 4–6 hour window. The most widely used ED medication.",
            },
            {
              name: "Tadalafil (Generic Cialis)",
              desc: "Long-lasting up to 36 hours. Can be taken daily for spontaneous intimacy.",
            },
          ].map((treatment) => (
            <div
              key={treatment.name}
              className="bg-teal-600 rounded-xl p-4 flex items-start gap-3"
            >
              <svg
                className="w-5 h-5 text-teal-300 flex-shrink-0 mt-0.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <div>
                <p className="font-semibold text-sm">{treatment.name}</p>
                <p className="text-teal-200 text-xs mt-0.5">{treatment.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-5 text-xs text-teal-300">
          Prescription required. A licensed physician will review your health
          history before prescribing.
        </p>
      </div>
    </section>
  );
}
