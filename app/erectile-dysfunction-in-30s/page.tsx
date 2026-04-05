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

const article = articles.find((a) => a.slug === "erectile-dysfunction-in-30s")!;

export const metadata: Metadata = {
  title: article.title,
  description: article.description,
  keywords: ["erectile dysfunction in 30s", "ED at 30", "erectile dysfunction 30 year old", "ED thirties"],
};

const faqs: FAQItem[] = [
  {
    question: "Is erectile dysfunction normal in your 30s?",
    answer: "ED in your 30s is more common than most men realize — studies suggest 15–20% of men in their 30s experience at least occasional ED. While it's more common at older ages, 30s-onset ED is not simply 'normal aging.' It nearly always has an identifiable cause — most commonly stress, lifestyle factors, or early signs of cardiovascular or metabolic conditions — and is highly treatable.",
  },
  {
    question: "What causes ED in men in their 30s?",
    answer: "Men in their 30s most commonly experience ED from a combination of psychological factors (work stress, relationship issues, performance anxiety) and emerging lifestyle risk factors (weight gain, reduced exercise, poor diet, increased alcohol). Early cardiovascular changes and pre-diabetes begin appearing in this decade. Sleep deprivation from career and family demands is increasingly recognized as a significant contributor.",
  },
  {
    question: "Can ED in your 30s be reversed?",
    answer: "In the vast majority of cases, yes. The earlier ED is addressed, the better the outcomes. Most men in their 30s with ED respond well to a combination of exercise, dietary improvement, stress management, and where appropriate, short-term medication. Psychogenic causes often resolve completely with therapy.",
  },
  {
    question: "Should I take Viagra at 30?",
    answer: "PDE5 inhibitors like Viagra (sildenafil) are safe and effective for men of all ages when prescribed appropriately. In your 30s, they're often used short-term to break a performance anxiety cycle while simultaneously addressing lifestyle causes. A doctor can evaluate whether medication is appropriate and at what dose.",
  },
  {
    question: "Does low testosterone cause ED in your 30s?",
    answer: "Testosterone naturally begins declining at about 1% per year after age 30. While most men in their 30s still have adequate levels, some do experience low testosterone (hypogonadism) at this age. Get total and free testosterone tested, along with LH and FSH. If levels are confirmed low, treatment options range from lifestyle optimization to TRT.",
  },
];

const relatedArticles = [
  { title: "Erectile Dysfunction in Your 20s: Causes and Natural Solutions", href: "/erectile-dysfunction-in-20s" },
  { title: "Erectile Dysfunction Due to Stress: How to Break the Cycle", href: "/erectile-dysfunction-due-to-stress" },
  { title: "Exercises for Erectile Dysfunction: The Complete Guide", href: "/exercises-for-erectile-dysfunction" },
  { title: "Weak Erection Causes: Why It Happens and How to Fix It", href: "/weak-erection-causes" },
];

export default function ED30sPage() {
  const articleSchema = generateArticleSchema(article, "https://www.edremedies.com/erectile-dysfunction-in-30s");
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://www.edremedies.com" },
    { name: "ED Causes", url: "https://www.edremedies.com/ed-causes" },
    { name: article.title, url: "https://www.edremedies.com/erectile-dysfunction-in-30s" },
  ]);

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
          { label: "ED Causes", href: "/ed-causes" },
          { label: "ED in Your 30s", href: "/erectile-dysfunction-in-30s" },
        ]}
        articleSchema={articleSchema}
      >
        <p className="text-lg leading-relaxed text-gray-700 mb-6">
          Your 30s bring significant life changes — career pressures, relationship
          dynamics, perhaps parenthood — that can all converge to affect sexual
          health. Erectile dysfunction in your 30s is more common than many men
          expect, but it's also a decade when addressing it early can yield excellent
          long-term results.
        </p>

        <section>
          <h2>Why ED Increases in Your 30s</h2>
          <p>
            Several factors converge in the 30s to increase ED risk:
          </p>
          <ul>
            <li><strong>Testosterone begins its natural decline</strong> (about 1%/year after age 30)</li>
            <li><strong>Career and family stress peaks</strong> for many men in this decade</li>
            <li><strong>Physical activity decreases</strong> compared to teens and 20s</li>
            <li><strong>Weight gain becomes more common</strong> — adipose tissue converts testosterone to estrogen</li>
            <li><strong>Sleep becomes more disrupted</strong> — parenting, work demands reduce sleep quality</li>
            <li><strong>Cardiovascular risk factors</strong> begin emerging — hypertension, cholesterol, pre-diabetes</li>
          </ul>
        </section>

        <section>
          <h2>Distinguishing Psychological From Physical ED in Your 30s</h2>
          <p>
            In your 30s, ED often has a mixed origin — both psychological and
            physical contributors. Key clues:
          </p>
          <div className="grid sm:grid-cols-2 gap-4 my-4">
            <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
              <h3 className="font-bold text-blue-900 mb-2 text-base">Suggests Psychological Cause</h3>
              <ul className="text-sm space-y-1 text-blue-800">
                <li>✓ Normal morning/spontaneous erections</li>
                <li>✓ Normal erections with masturbation</li>
                <li>✓ ED started suddenly or after a stressful event</li>
                <li>✓ ED varies — better on some occasions</li>
                <li>✓ High anxiety about performance</li>
              </ul>
            </div>
            <div className="bg-amber-50 rounded-xl p-4 border border-amber-100">
              <h3 className="font-bold text-amber-900 mb-2 text-base">Suggests Physical Cause</h3>
              <ul className="text-sm space-y-1 text-amber-800">
                <li>✓ Absent or weak morning erections</li>
                <li>✓ Gradual onset over months/years</li>
                <li>✓ Consistent in all circumstances</li>
                <li>✓ Associated with reduced libido</li>
                <li>✓ Presence of cardiovascular risk factors</li>
              </ul>
            </div>
          </div>
        </section>

        <section>
          <h2>Most Effective Treatments for ED in Your 30s</h2>

          <h3>Lifestyle Optimization (First-Line)</h3>
          <p>
            For most men in their 30s, aggressive lifestyle optimization is the
            most appropriate starting point and often sufficient:
          </p>
          <ul>
            <li>Regular aerobic exercise (4–5× per week) + pelvic floor training</li>
            <li>Mediterranean diet and weight management</li>
            <li>Sleep optimization (7–9 hours of quality sleep)</li>
            <li>Stress management — therapy, meditation, or both</li>
            <li>Alcohol reduction (max 1–2 drinks/day)</li>
            <li>Quit smoking if applicable</li>
          </ul>

          <h3>Psychological Support</h3>
          <p>
            If performance anxiety, relationship issues, or psychological stress
            are prominent, cognitive-behavioral therapy or couples counseling
            can be transformative. Online therapy platforms have made this
            more accessible than ever.
          </p>

          <h3>Medical Evaluation and Treatment</h3>
          <p>
            A simple blood panel should include: testosterone (total/free), glucose,
            HbA1c, lipid panel, thyroid function, and prolactin. If any abnormalities
            are found, addressing them specifically (low T with TRT, pre-diabetes
            with diet/metformin) often resolves the ED.
          </p>
          <p>
            PDE5 inhibitors are appropriate if lifestyle approaches don't produce
            sufficient improvement within 3 months, or as bridge therapy while
            building healthier habits.
          </p>
        </section>

        <AffiliateProducts />
        <LeadGenForm />
        <FAQSection faqs={faqs} />
        <TelemedicineCTA />
        <RelatedArticles articles={relatedArticles} />
      </ArticleLayout>
    </>
  );
}
