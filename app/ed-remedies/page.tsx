import type { Metadata } from "next";
import Link from "next/link";
import AffiliateProducts from "../components/AffiliateProducts";
import TelemedicineCTA from "../components/TelemedicineCTA";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Natural Remedies for Erectile Dysfunction | EDRemedies",
  description:
    "Discover the most effective natural remedies for erectile dysfunction, including diet, exercise, supplements, and stress management techniques.",
};

const remedyGroups = [
  {
    title: "Dietary Changes",
    icon: "🥗",
    href: "/foods-for-erectile-dysfunction",
    items: [
      "Mediterranean diet high in vegetables, fish, and olive oil",
      "Dark leafy greens (spinach, kale) boost nitric oxide",
      "Beets and pomegranate for vascular health",
      "Avoid ultra-processed foods and excess sugar",
      "Limit alcohol to 1–2 drinks per day maximum",
    ],
  },
  {
    title: "Exercise & Physical Activity",
    icon: "🏃",
    href: "/exercises-for-erectile-dysfunction",
    items: [
      "30 minutes of aerobic exercise 5× per week",
      "Kegel (pelvic floor) exercises for stronger erections",
      "Resistance training to boost testosterone naturally",
      "Yoga and stretching to reduce stress hormones",
      "Walking is among the best-studied ED exercises",
    ],
  },
  {
    title: "Natural Supplements",
    icon: "🌿",
    href: "/vitamins-for-erectile-dysfunction",
    items: [
      "L-arginine: amino acid that boosts nitric oxide production",
      "Zinc: critical for testosterone synthesis",
      "Ashwagandha: reduces cortisol and improves sexual function",
      "Panax ginseng: shown in studies to improve ED",
      "Vitamin D: deficiency linked to lower testosterone",
    ],
  },
  {
    title: "Stress & Mental Health",
    icon: "🧘",
    href: "/erectile-dysfunction-due-to-stress",
    items: [
      "Cognitive-behavioral therapy (CBT) for performance anxiety",
      "Mindfulness meditation to reduce cortisol",
      "Improve sleep quality (7–9 hours per night)",
      "Open communication with partner",
      "Reduce work-related stress and burnout",
    ],
  },
];

export default function EDRemediesPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <nav className="text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-blue-700">Home</Link>
        <span className="mx-2">›</span>
        <span className="text-gray-700">ED Remedies</span>
      </nav>

      <h1 className="text-4xl font-bold text-gray-900 mb-4">
        Natural Remedies for Erectile Dysfunction
      </h1>
      <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-3xl">
        Many men experience significant improvement in erectile function through
        lifestyle changes alone. This page covers the most evidence-based
        natural remedies for ED.
      </p>

      <div className="trust-signal mb-8">
        <p className="text-sm text-blue-900">
          <strong>Medically Reviewed</strong> — Dr. James Carter, MD. Updated
          June 2024.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-6 mb-12">
        {remedyGroups.map((group) => (
          <div
            key={group.title}
            className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">{group.icon}</span>
              <h2 className="text-xl font-bold text-gray-900">{group.title}</h2>
            </div>
            <ul className="space-y-2 mb-5">
              {group.items.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="mt-1.5 w-1.5 h-1.5 bg-teal-500 rounded-full flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href={group.href}
              className="text-sm font-semibold text-blue-700 hover:underline"
            >
              Learn more →
            </Link>
          </div>
        ))}
      </div>

      <AffiliateProducts />
      <TelemedicineCTA />
    </div>
  );
}
