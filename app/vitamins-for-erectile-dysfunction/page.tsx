import type { Metadata } from "next";
import { articles } from "../lib/articles";
import { generateArticleSchema, generateBreadcrumbSchema } from "../lib/schema";
import ArticleLayout from "../components/ArticleLayout";
import FAQSection from "../components/FAQSection";
import AffiliateProducts from "../components/AffiliateProducts";
import LeadGenForm from "../components/LeadGenForm";
import TelemedicineCTA from "../components/TelemedicineCTA";
import RelatedArticles from "../components/RelatedArticles";
import { FAQItem } from "../lib/articles";

export const dynamic = "force-static";

const article = articles.find((a) => a.slug === "vitamins-for-erectile-dysfunction")!;

export const metadata: Metadata = {
  title: article.title,
  description: article.description,
  keywords: ["vitamins for erectile dysfunction", "supplements for ED", "best vitamins for ED", "ED supplements"],
};

const faqs: FAQItem[] = [
  {
    question: "What is the best vitamin for erectile dysfunction?",
    answer: "Vitamin D is the vitamin most consistently linked to erectile function — deficiency is associated with significantly higher rates of ED. L-arginine, while technically an amino acid rather than a vitamin, has the strongest direct evidence for improving erectile function by boosting nitric oxide. Zinc is critical for testosterone production, and vitamin B3 (niacin) has shown benefit in men with high cholesterol.",
  },
  {
    question: "Does vitamin D help with erectile dysfunction?",
    answer: "Yes. Multiple studies show that men with vitamin D deficiency have significantly higher rates of ED, and supplementation in deficient men improves both testosterone levels and erectile function. The mechanism involves vitamin D's role in endothelial function and testosterone synthesis. Get your levels tested — the optimal range is 40–60 ng/mL.",
  },
  {
    question: "How much L-arginine should I take for erectile dysfunction?",
    answer: "Clinical studies have used doses of 3,000–6,000mg daily, often split across 2–3 doses. L-arginine should be taken on an empty stomach for best absorption. Results are typically seen within 4–8 weeks. Do not take L-arginine if you have herpes (it can trigger outbreaks) or are taking blood pressure medications without consulting your doctor.",
  },
  {
    question: "Does zinc help with erectile dysfunction?",
    answer: "Zinc supplementation helps primarily in men with zinc deficiency, which is surprisingly common. Zinc is essential for testosterone synthesis, and low zinc directly correlates with low testosterone and reduced sexual function. Oysters, red meat, and pumpkin seeds are excellent dietary sources. Supplement dose is typically 25–45mg elemental zinc daily.",
  },
  {
    question: "Are ED supplements safe to take with Viagra?",
    answer: "Most supplements can interact with medications. L-arginine combined with Viagra (sildenafil) can cause dangerous drops in blood pressure. Always inform your doctor about any supplements you're taking before starting ED medications. Natural supplements are generally safer when taken as standalone approaches rather than alongside prescription ED drugs.",
  },
];

const relatedArticles = [
  { title: "Foods for Erectile Dysfunction: What to Eat for Better Erections", href: "/foods-for-erectile-dysfunction" },
  { title: "Natural Viagra Alternatives: Evidence-Based Options", href: "/natural-viagra-alternatives" },
  { title: "Exercises for Erectile Dysfunction: The Complete Guide", href: "/exercises-for-erectile-dysfunction" },
];

export default function VitaminsEDPage() {
  const articleSchema = generateArticleSchema(article, "https://www.edremedies.com/vitamins-for-erectile-dysfunction");
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://www.edremedies.com" },
    { name: "ED Supplements", url: "https://www.edremedies.com/ed-supplements" },
    { name: article.title, url: "https://www.edremedies.com/vitamins-for-erectile-dysfunction" },
  ]);

  const supplements = [
    {
      name: "L-Arginine",
      evidence: "★★★★☆",
      dose: "3,000–6,000mg/day",
      how: "Converted to nitric oxide, which relaxes penile smooth muscle and allows blood inflow. Most studied natural supplement for ED.",
      caution: "May interact with blood pressure meds and Viagra. Avoid if prone to herpes outbreaks.",
    },
    {
      name: "Vitamin D",
      evidence: "★★★★☆",
      dose: "2,000–4,000 IU/day",
      how: "Critical for testosterone synthesis and endothelial function. Deficiency is strongly linked to ED. Test levels before supplementing.",
      caution: "Fat-soluble — take with food. High doses over long term can be toxic. Stay under 10,000 IU/day.",
    },
    {
      name: "Zinc",
      evidence: "★★★☆☆",
      dose: "25–45mg elemental zinc/day",
      how: "Essential cofactor for testosterone synthesis. Supplementation most effective in men with confirmed deficiency.",
      caution: "Long-term high-dose zinc depletes copper. Balance with 1–2mg copper. Take zinc picolinate or zinc bisglycinate for best absorption.",
    },
    {
      name: "Panax Ginseng",
      evidence: "★★★★☆",
      dose: "900mg 3× daily",
      how: "Korean red ginseng has the best evidence of any herbal supplement for ED. Multiple controlled trials show significant improvement in IIEF scores.",
      caution: "Can affect blood sugar and blood pressure. Cycle use (8 weeks on, 2 weeks off).",
    },
    {
      name: "Ashwagandha (KSM-66)",
      evidence: "★★★☆☆",
      dose: "300–600mg/day",
      how: "Reduces cortisol, modestly increases testosterone (8–15% in studies), and improves sexual function scores. Particularly useful for stress-related ED.",
      caution: "May interact with thyroid medications. Avoid if autoimmune conditions present.",
    },
    {
      name: "Vitamin B3 (Niacin)",
      evidence: "★★★☆☆",
      dose: "1,500mg/day (extended release)",
      how: "A 2011 RCT found niacin alone significantly improved erectile function in men with high cholesterol. May work by improving arterial health.",
      caution: "Can cause facial flushing. Start low and increase gradually. Extended-release form preferred.",
    },
    {
      name: "DHEA",
      evidence: "★★☆☆☆",
      dose: "50mg/day",
      how: "Precursor to testosterone and estrogen. May help men with confirmed low DHEA-S levels. Limited evidence in men with normal levels.",
      caution: "Requires physician oversight. Can affect hormone-sensitive conditions.",
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ArticleLayout
        title={article.title}
        description={article.description}
        publishedDate={article.publishedDate}
        updatedDate={article.updatedDate}
        readingTime={article.readingTime}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "ED Supplements", href: "/ed-supplements" },
          { label: "Vitamins for ED", href: "/vitamins-for-erectile-dysfunction" },
        ]}
        articleSchema={articleSchema}
      >
        <p className="text-lg leading-relaxed text-gray-700 mb-6">
          The supplement aisle is flooded with products promising to fix erectile
          dysfunction. Most don't have credible evidence. This guide cuts through
          the noise and reviews the supplements with actual clinical research behind
          them — including doses, mechanisms, and honest limitations.
        </p>

        <section>
          <h2>How Supplements Can Support Erectile Function</h2>
          <p>
            Natural supplements can help with ED through several mechanisms:
          </p>
          <ul>
            <li><strong>Improving blood flow</strong> — by boosting nitric oxide (L-arginine, L-citrulline)</li>
            <li><strong>Supporting testosterone</strong> — by providing essential nutrients (zinc, vitamin D)</li>
            <li><strong>Reducing stress hormones</strong> — adaptogens like ashwagandha lower cortisol</li>
            <li><strong>Improving cardiovascular health</strong> — antioxidants and omega-3s protect blood vessels</li>
          </ul>
          <p>
            Supplements work best as part of a comprehensive approach — not as
            standalone replacements for lifestyle changes or medical treatment.
          </p>
        </section>

        <section>
          <h2>Evidence-Ranked Supplements for ED</h2>
          <div className="space-y-5 my-6">
            {supplements.map((supp) => (
              <div key={supp.name} className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
                <div className="flex items-start justify-between flex-wrap gap-2 mb-2">
                  <h3 className="text-lg font-bold text-gray-900">{supp.name}</h3>
                  <div className="flex gap-2 flex-wrap">
                    <span className="text-amber-500 text-sm">{supp.evidence}</span>
                    <span className="bg-blue-50 text-blue-800 text-xs font-medium px-2.5 py-1 rounded-full">{supp.dose}</span>
                  </div>
                </div>
                <p className="text-sm text-gray-700 mb-2"><strong>How it works:</strong> {supp.how}</p>
                <p className="text-xs text-gray-500 bg-gray-50 rounded-lg p-2.5">⚠️ {supp.caution}</p>
              </div>
            ))}
          </div>
        </section>

        <AffiliateProducts />

        <section>
          <h2>Supplements That Don't Have Strong Evidence</h2>
          <p>
            Many supplements are marketed aggressively for ED without solid clinical
            backing. These include:
          </p>
          <ul>
            <li><strong>Horny goat weed (Epimedium)</strong> — animal studies only; no quality human RCTs</li>
            <li><strong>Tribulus terrestris</strong> — studies show minimal to no testosterone effect in humans</li>
            <li><strong>Maca root</strong> — improves libido in some studies but minimal effect on erectile function</li>
            <li><strong>Yohimbe</strong> — some evidence, but significant safety concerns including heart palpitations and anxiety</li>
          </ul>
        </section>

        <section>
          <h2>Important Safety Notes</h2>
          <ul>
            <li>Always consult a doctor before starting supplements, especially if taking medications</li>
            <li>L-arginine and ginseng can interact with ED medications (sildenafil, tadalafil)</li>
            <li>Buy from brands with third-party testing (NSF, USP, or Informed Sport certified)</li>
            <li>Give any supplement 8–12 weeks before evaluating effectiveness</li>
            <li>Supplements are not FDA-evaluated for treating any medical condition</li>
          </ul>
        </section>

        <LeadGenForm />
        <FAQSection faqs={faqs} />
        <TelemedicineCTA />
        <RelatedArticles articles={relatedArticles} />
      </ArticleLayout>
    </>
  );
}
