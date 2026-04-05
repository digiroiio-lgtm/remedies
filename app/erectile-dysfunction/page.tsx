import type { Metadata } from "next";
import Link from "next/link";
import AffiliateProducts from "../components/AffiliateProducts";
import TelemedicineCTA from "../components/TelemedicineCTA";
import LeadGenForm from "../components/LeadGenForm";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Erectile Dysfunction: Causes, Symptoms & Treatment",
  description:
    "A comprehensive overview of erectile dysfunction — what it is, who it affects, common causes, and the most effective treatment options available today.",
};

export default function ErectileDysfunctionPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <nav className="text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-blue-700">Home</Link>
        <span className="mx-2">›</span>
        <span className="text-gray-700">Erectile Dysfunction Overview</span>
      </nav>

      <h1 className="text-4xl font-bold text-gray-900 mb-4">
        Erectile Dysfunction: A Complete Overview
      </h1>
      <p className="text-lg text-gray-600 mb-8 leading-relaxed">
        Erectile dysfunction (ED) is the consistent inability to achieve or
        maintain an erection firm enough for satisfactory sexual activity. It
        affects an estimated 30 million men in the United States and hundreds of
        millions worldwide — yet it remains one of the most undertreated
        conditions in men's health.
      </p>

      <div className="trust-signal mb-8">
        <p className="text-sm text-blue-900">
          <strong>Medically Reviewed</strong> — Content reviewed by Dr. James
          Carter, MD, Urologist. Last updated June 2024.
        </p>
      </div>

      <div className="prose-health space-y-8">
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">What Is Erectile Dysfunction?</h2>
          <p className="text-gray-700 leading-relaxed">
            An erection involves a complex interaction between the brain, nerves,
            blood vessels, and hormones. When any part of this system is
            disrupted, ED can result. Occasional difficulty achieving an erection
            is normal and doesn't constitute ED — but consistent problems over
            several weeks or months warrant medical attention.
          </p>
          <p className="text-gray-700 leading-relaxed mt-3">
            ED is often an early warning sign of underlying cardiovascular
            disease, diabetes, or hormonal imbalance. Treating it promptly can
            improve both sexual health and overall wellbeing.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How Common Is ED?</h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li>Approximately 40% of men over 40 experience some degree of ED</li>
            <li>By age 70, the prevalence rises to approximately 70%</li>
            <li>Younger men (under 40) represent 25% of new ED cases</li>
            <li>ED significantly impacts quality of life and intimate relationships</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Types of ED</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { title: "Psychogenic ED", desc: "Caused by mental health factors like anxiety, depression, or stress. Most common in younger men." },
              { title: "Vasculogenic ED", desc: "Results from impaired blood flow to the penis. Often linked to cardiovascular disease or diabetes." },
              { title: "Neurogenic ED", desc: "Caused by nerve damage from conditions like multiple sclerosis, Parkinson's, or spinal cord injury." },
              { title: "Hormonal ED", desc: "Caused by low testosterone, elevated prolactin, or thyroid disorders." },
            ].map((type) => (
              <div key={type.title} className="bg-gray-50 rounded-xl p-5 border border-gray-200">
                <h3 className="font-bold text-gray-900 mb-2">{type.title}</h3>
                <p className="text-sm text-gray-600">{type.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Explore By Topic</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { label: "Causes of ED", href: "/ed-causes" },
              { label: "Natural Remedies", href: "/ed-remedies" },
              { label: "Supplements for ED", href: "/ed-supplements" },
              { label: "Exercises for ED", href: "/ed-exercises" },
              { label: "Medical Treatment Options", href: "/ed-treatment" },
              { label: "All Articles", href: "/blog" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center gap-2 bg-blue-50 hover:bg-blue-100 border border-blue-100 rounded-lg px-4 py-3 text-blue-700 font-medium text-sm transition-colors"
              >
                <span>→</span> {link.label}
              </Link>
            ))}
          </div>
        </section>
      </div>

      <div className="mt-10">
        <AffiliateProducts />
        <LeadGenForm />
        <TelemedicineCTA />
      </div>
    </div>
  );
}
