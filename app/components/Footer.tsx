import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <span className="bg-blue-700 text-white rounded-md px-2 py-0.5 text-sm font-extrabold tracking-wide">
                ED
              </span>
              <span className="text-white font-bold text-lg">Remedies</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Evidence-based information on erectile dysfunction causes, natural
              remedies, supplements, and treatment options.
            </p>
          </div>

          {/* Sections */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Sections
            </h3>
            <ul className="space-y-2 text-sm">
              {[
                { label: "ED Overview", href: "/erectile-dysfunction" },
                { label: "Causes", href: "/ed-causes" },
                { label: "Remedies", href: "/ed-remedies" },
                { label: "Supplements", href: "/ed-supplements" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* More sections */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              More
            </h3>
            <ul className="space-y-2 text-sm">
              {[
                { label: "Exercises", href: "/ed-exercises" },
                { label: "Treatment", href: "/ed-treatment" },
                { label: "Blog", href: "/blog" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Disclaimer */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Medical Disclaimer
            </h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              The content on EDRemedies is for informational purposes only and
              does not constitute medical advice. Always consult a qualified
              healthcare provider before starting any treatment. This site does
              not establish a doctor-patient relationship.
            </p>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} EDRemedies. All rights reserved.</p>
          <p>
            Content reviewed by licensed medical professionals. Not a substitute
            for professional medical advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
