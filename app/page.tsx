import Link from "next/link";
import AffiliateProducts from "./components/AffiliateProducts";
import LeadGenForm from "./components/LeadGenForm";
import TelemedicineCTA from "./components/TelemedicineCTA";
import { articles } from "./lib/articles";

export const dynamic = "force-static";

const causes = [
  {
    icon: "🧠",
    title: "Psychological Causes",
    desc: "Stress, anxiety, depression, and performance pressure are among the most common triggers of ED, especially in younger men.",
  },
  {
    icon: "🫀",
    title: "Cardiovascular Issues",
    desc: "Poor blood circulation from hypertension, clogged arteries, or heart disease directly impairs erectile function.",
  },
  {
    icon: "⚖️",
    title: "Hormonal Imbalances",
    desc: "Low testosterone, high prolactin, or thyroid disorders disrupt the hormonal signals needed for normal erections.",
  },
  {
    icon: "💊",
    title: "Medications & Lifestyle",
    desc: "Certain antidepressants, blood pressure meds, smoking, excess alcohol, and obesity all contribute to erectile dysfunction.",
  },
];

const remedies = [
  {
    icon: "🥗",
    title: "Diet Optimization",
    desc: "A Mediterranean-style diet rich in leafy greens, nuts, and fish significantly improves erectile function.",
    href: "/foods-for-erectile-dysfunction",
  },
  {
    icon: "🏃",
    title: "Exercise & Kegels",
    desc: "Aerobic exercise and pelvic floor training can restore erectile function as effectively as medication for some men.",
    href: "/exercises-for-erectile-dysfunction",
  },
  {
    icon: "🌿",
    title: "Natural Supplements",
    desc: "L-arginine, zinc, and ashwagandha are among the supplements with clinical evidence supporting erectile health.",
    href: "/vitamins-for-erectile-dysfunction",
  },
  {
    icon: "🧘",
    title: "Stress Management",
    desc: "Mindfulness, therapy, and sleep optimization break the anxiety-ED cycle for lasting improvement.",
    href: "/erectile-dysfunction-due-to-stress",
  },
];

export default function HomePage() {
  const popularArticles = articles.slice(0, 6);

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-700 via-blue-800 to-blue-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 text-center">
          <span className="inline-block bg-blue-600 text-blue-100 text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
            Evidence-Based Information
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 text-white">
            Natural Solutions for{" "}
            <span className="text-teal-300">Erectile Dysfunction</span>
          </h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-10 leading-relaxed">
            Understand the causes, explore evidence-based remedies, and find the
            right treatment — all reviewed by licensed medical professionals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/ed-causes"
              className="px-8 py-3.5 bg-white text-blue-800 font-bold rounded-xl hover:bg-blue-50 transition-colors shadow"
            >
              Explore Causes
            </Link>
            <Link
              href="/ed-remedies"
              className="px-8 py-3.5 bg-teal-500 text-white font-bold rounded-xl hover:bg-teal-400 transition-colors shadow"
            >
              Natural Remedies
            </Link>
          </div>
          <p className="mt-8 text-sm text-blue-300">
            Trusted by thousands of men · Reviewed by licensed MDs
          </p>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-blue-50 border-y border-blue-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          {[
            { stat: "30M+", label: "Men affected in the US" },
            { stat: "40%", label: "Of men over 40" },
            { stat: "80%", label: "Treatable cases" },
            { stat: "100%", label: "Medically reviewed content" },
          ].map((item) => (
            <div key={item.label}>
              <p className="text-2xl font-extrabold text-blue-700">{item.stat}</p>
              <p className="text-sm text-gray-600 mt-0.5">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Causes */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">
            Most Common Causes of ED
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            Erectile dysfunction is a symptom, not a disease. Understanding the
            root cause is the first step to effective treatment.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {causes.map((cause) => (
            <div
              key={cause.title}
              className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="text-4xl mb-3">{cause.icon}</div>
              <h3 className="font-bold text-gray-900 text-base mb-2">
                {cause.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">{cause.desc}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link
            href="/ed-causes"
            className="inline-flex items-center px-6 py-2.5 border border-blue-700 text-blue-700 font-semibold rounded-lg hover:bg-blue-700 hover:text-white transition-colors text-sm"
          >
            Explore all causes →
          </Link>
        </div>
      </section>

      {/* Remedies */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Natural Remedies That Work
            </h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              Many men improve significantly through lifestyle changes alone.
              Here are the most effective natural approaches.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {remedies.map((remedy) => (
              <Link
                key={remedy.title}
                href={remedy.href}
                className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md hover:border-teal-400 transition-all block group"
              >
                <div className="text-4xl mb-3">{remedy.icon}</div>
                <h3 className="font-bold text-gray-900 text-base mb-2 group-hover:text-teal-700 transition-colors">
                  {remedy.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">{remedy.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Affiliate Products */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <AffiliateProducts />
      </section>

      {/* Popular Articles */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">
            Popular Articles
          </h2>
          <p className="text-gray-600">
            In-depth guides reviewed by medical professionals.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {popularArticles.map((article) => (
            <Link
              key={article.slug}
              href={`/${article.slug}`}
              className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md hover:border-blue-300 transition-all group block"
            >
              <span className="inline-block text-xs font-semibold uppercase tracking-wide text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full mb-3">
                {article.category}
              </span>
              <h3 className="font-bold text-gray-900 text-base leading-snug mb-2 group-hover:text-blue-700 transition-colors">
                {article.title}
              </h3>
              <p className="text-sm text-gray-500">{article.readingTime}</p>
            </Link>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link
            href="/blog"
            className="inline-flex items-center px-6 py-2.5 bg-blue-700 text-white font-semibold rounded-lg hover:bg-blue-800 transition-colors text-sm"
          >
            View all articles →
          </Link>
        </div>
      </section>

      {/* Lead Gen */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <LeadGenForm />
      </section>

      {/* Telemedicine CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <TelemedicineCTA />
      </section>
    </>
  );
}
