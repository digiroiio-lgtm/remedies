import type { Metadata } from "next";
import Link from "next/link";
import AffiliateProducts from "../components/AffiliateProducts";
import LeadGenForm from "../components/LeadGenForm";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Supplements for Erectile Dysfunction | EDRemedies",
  description:
    "Review the evidence on the best supplements and vitamins for erectile dysfunction — what works, what doesn't, and how to use them safely.",
};

export default function EDSupplementsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <nav className="text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-blue-700">Home</Link>
        <span className="mx-2">›</span>
        <span className="text-gray-700">ED Supplements</span>
      </nav>

      <h1 className="text-4xl font-bold text-gray-900 mb-4">
        Supplements for Erectile Dysfunction
      </h1>
      <p className="text-lg text-gray-600 mb-6 leading-relaxed">
        Natural supplements can support erectile health by improving blood flow,
        balancing hormones, and reducing stress. Here is what the research says
        about the most commonly used options.
      </p>

      <div className="trust-signal mb-8">
        <p className="text-sm text-blue-900">
          <strong>Medically Reviewed</strong> — Always consult your doctor
          before starting any supplement.
        </p>
      </div>

      <div className="space-y-6 mb-10">
        {[
          {
            name: "L-Arginine",
            evidence: "Strong",
            dose: "3–6g daily",
            how: "Precursor to nitric oxide, which relaxes blood vessels and improves penile blood flow. Several RCTs show benefit in mild-to-moderate ED.",
          },
          {
            name: "Zinc",
            evidence: "Moderate",
            dose: "25–45mg daily",
            how: "Essential mineral for testosterone production. Deficiency is linked to low T and reduced libido. Most effective in zinc-deficient men.",
          },
          {
            name: "Ashwagandha",
            evidence: "Moderate",
            dose: "300–600mg KSM-66 extract daily",
            how: "Adaptogen that reduces cortisol and has shown improvements in testosterone levels, sperm quality, and sexual function.",
          },
          {
            name: "Panax Ginseng",
            evidence: "Moderate",
            dose: "900mg three times daily",
            how: "Also called Korean red ginseng. Multiple trials show significant improvement in ED scores, particularly for mild-to-moderate ED.",
          },
          {
            name: "Vitamin D",
            evidence: "Emerging",
            dose: "2,000–4,000 IU daily",
            how: "Deficiency is associated with lower testosterone and higher ED rates. Supplementation shows promising results in deficient men.",
          },
          {
            name: "DHEA",
            evidence: "Limited",
            dose: "50mg daily",
            how: "Precursor to testosterone and estrogen. Shows benefit primarily in men with low DHEA levels. Requires medical supervision.",
          },
        ].map((supp) => (
          <div key={supp.name} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
            <div className="flex items-start justify-between flex-wrap gap-3 mb-2">
              <h2 className="text-xl font-bold text-gray-900">{supp.name}</h2>
              <div className="flex gap-2">
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                  supp.evidence === "Strong" ? "bg-green-100 text-green-800" :
                  supp.evidence === "Moderate" ? "bg-yellow-100 text-yellow-800" :
                  "bg-gray-100 text-gray-700"
                }`}>
                  {supp.evidence} Evidence
                </span>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-100 text-blue-800">
                  {supp.dose}
                </span>
              </div>
            </div>
            <p className="text-gray-700 text-sm leading-relaxed">{supp.how}</p>
          </div>
        ))}
      </div>

      <AffiliateProducts />
      <LeadGenForm />

      <div className="disclaimer-box mt-8">
        <p><strong>Important:</strong> Supplements are not FDA-evaluated for treating ED. Results vary. Always consult a healthcare provider, especially if you take medications or have underlying health conditions.</p>
      </div>
    </div>
  );
}
