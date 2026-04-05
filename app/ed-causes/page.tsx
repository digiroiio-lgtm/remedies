import type { Metadata } from "next";
import Link from "next/link";
import { articles } from "../lib/articles";
import LeadGenForm from "../components/LeadGenForm";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Causes of Erectile Dysfunction | EDRemedies",
  description:
    "Learn about the physical and psychological causes of erectile dysfunction, from cardiovascular disease and diabetes to stress and medication side effects.",
};

const causeCategories = [
  {
    title: "Physical / Medical Causes",
    icon: "🫀",
    items: [
      { name: "Cardiovascular Disease", href: "/ed-causes", desc: "High blood pressure and clogged arteries reduce penile blood flow." },
      { name: "Diabetes", href: "/erectile-dysfunction-from-diabetes", desc: "Damages nerves and blood vessels essential for erections." },
      { name: "Obesity", href: "/ed-causes", desc: "Excess weight lowers testosterone and worsens circulation." },
      { name: "Smoking", href: "/erectile-dysfunction-from-smoking", desc: "Tobacco constricts blood vessels and damages endothelial function." },
      { name: "Low Testosterone", href: "/ed-causes", desc: "Hormonal deficiency reduces libido and erectile capability." },
    ],
  },
  {
    title: "Psychological Causes",
    icon: "🧠",
    items: [
      { name: "Stress & Anxiety", href: "/erectile-dysfunction-due-to-stress", desc: "Activates fight-or-flight response, inhibiting arousal signals." },
      { name: "Depression", href: "/erectile-dysfunction-due-to-stress", desc: "Alters neurochemistry and is often worsened by antidepressants." },
      { name: "Performance Anxiety", href: "/erectile-dysfunction-in-20s", desc: "The fear of failure creates a self-reinforcing cycle of ED." },
      { name: "Relationship Issues", href: "/erectile-dysfunction-due-to-stress", desc: "Conflict, lack of intimacy, or communication problems." },
    ],
  },
  {
    title: "Lifestyle Causes",
    icon: "🍔",
    items: [
      { name: "Poor Diet", href: "/foods-for-erectile-dysfunction", desc: "High-fat, low-nutrient diets impair cardiovascular health." },
      { name: "Physical Inactivity", href: "/exercises-for-erectile-dysfunction", desc: "Sedentary lifestyle reduces testosterone and circulation." },
      { name: "Alcohol & Drugs", href: "/ed-causes", desc: "Both acutely and chronically impair erectile function." },
      { name: "Poor Sleep", href: "/ed-causes", desc: "Testosterone is primarily produced during deep sleep." },
    ],
  },
];

export default function EDCausesPage() {
  const causeArticles = articles.filter((a) => a.category === "Causes");

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <nav className="text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-blue-700">Home</Link>
        <span className="mx-2">›</span>
        <span className="text-gray-700">ED Causes</span>
      </nav>

      <h1 className="text-4xl font-bold text-gray-900 mb-4">
        Causes of Erectile Dysfunction
      </h1>
      <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-3xl">
        Erectile dysfunction has dozens of possible causes, ranging from
        physical health conditions to psychological factors. Identifying the
        underlying cause is critical for effective treatment.
      </p>

      <div className="trust-signal mb-8">
        <p className="text-sm text-blue-900">
          <strong>Medically Reviewed</strong> — Dr. James Carter, MD, Urologist.
          Updated June 2024.
        </p>
      </div>

      <div className="space-y-10">
        {causeCategories.map((category) => (
          <section key={category.title}>
            <h2 className="text-2xl font-bold text-gray-900 mb-5 flex items-center gap-2">
              <span className="text-2xl">{category.icon}</span>
              {category.title}
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {category.items.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="bg-white border border-gray-200 rounded-xl p-5 hover:border-blue-300 hover:shadow-sm transition-all group"
                >
                  <h3 className="font-bold text-gray-900 mb-1 group-hover:text-blue-700 transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className="mt-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          Articles on ED Causes
        </h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {causeArticles.map((article) => (
            <Link
              key={article.slug}
              href={`/${article.slug}`}
              className="border border-gray-200 rounded-xl p-5 hover:border-blue-300 hover:shadow-sm transition-all group"
            >
              <h3 className="font-semibold text-gray-900 group-hover:text-blue-700 transition-colors text-sm leading-snug">
                {article.title}
              </h3>
              <p className="text-xs text-gray-500 mt-1">{article.readingTime}</p>
            </Link>
          ))}
        </div>
      </section>

      <div className="mt-10">
        <LeadGenForm />
      </div>
    </div>
  );
}
