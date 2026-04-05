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

const article = articles.find((a) => a.slug === "weak-erection-causes")!;

export const metadata: Metadata = {
  title: article.title,
  description: article.description,
  keywords: ["weak erection causes", "why erections are weak", "soft erections", "how to fix weak erections"],
};

const faqs: FAQItem[] = [
  {
    question: "What causes a weak erection?",
    answer: "Weak erections (difficulty achieving full rigidity) can result from reduced blood flow (cardiovascular disease, high blood pressure), low testosterone, nerve damage (diabetes, prostate surgery), psychological factors (anxiety, depression), lifestyle factors (smoking, obesity, sedentary behavior), or medication side effects (antidepressants, blood pressure drugs). The most common cause in younger men is anxiety; in older men, vascular disease predominates.",
  },
  {
    question: "Can weak erections be fixed naturally?",
    answer: "Yes, in many cases. If the cause is primarily lifestyle-related (poor fitness, obesity, smoking, poor diet), natural interventions can produce significant improvement. Exercise, dietary changes, quitting smoking, and stress management have all shown clinical benefit. For psychogenic weak erections, CBT and sensate focus therapy are highly effective. Severe vascular or hormonal causes may require medical treatment.",
  },
  {
    question: "Is a weak erection a sign of heart disease?",
    answer: "It can be. Penile blood vessels are smaller than coronary arteries, so they often show signs of atherosclerosis earlier. ED — particularly weak, incomplete erections — can precede coronary artery disease by 3–5 years in some men. If you have risk factors (smoking, high blood pressure, high cholesterol, diabetes, family history of heart disease) and develop ED, it's worth a cardiac risk assessment.",
  },
  {
    question: "What vitamins help with weak erections?",
    answer: "L-arginine (converts to nitric oxide, improving blood flow), vitamin D (supports testosterone and endothelial function), zinc (essential for testosterone), and vitamin B3 (niacin, improves arterial health in men with high cholesterol) have the best evidence. A comprehensive approach to nutrition — Mediterranean diet — will outperform any single supplement.",
  },
  {
    question: "Does low testosterone cause weak erections?",
    answer: "Yes, low testosterone contributes to weak erections, though it's not always the primary cause. Testosterone is needed for libido and plays a role in erectile physiology. However, testosterone levels can be normal and men still experience ED due to vascular or psychological factors. A simple blood test can measure testosterone levels — treatment options include lifestyle optimization, TRT (testosterone replacement therapy), or addressing the underlying cause.",
  },
];

const relatedArticles = [
  { title: "Erectile Dysfunction Due to Stress: How to Break the Cycle", href: "/erectile-dysfunction-due-to-stress" },
  { title: "Vitamins for Erectile Dysfunction: Which Supplements Actually Work", href: "/vitamins-for-erectile-dysfunction" },
  { title: "Foods for Erectile Dysfunction: What to Eat for Better Erections", href: "/foods-for-erectile-dysfunction" },
  { title: "Natural Viagra Alternatives: Evidence-Based Options", href: "/natural-viagra-alternatives" },
];

export default function WeakErectionPage() {
  const articleSchema = generateArticleSchema(article, "https://www.edremedies.com/weak-erection-causes");
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://www.edremedies.com" },
    { name: "ED Causes", url: "https://www.edremedies.com/ed-causes" },
    { name: article.title, url: "https://www.edremedies.com/weak-erection-causes" },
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
          { label: "Weak Erection Causes", href: "/weak-erection-causes" },
        ]}
        articleSchema={articleSchema}
      >
        <p className="text-lg leading-relaxed text-gray-700 mb-6">
          A weak erection — one that isn't firm enough for satisfactory sex —
          can be frustrating and confusing. Unlike complete erectile dysfunction
          where erections don't occur at all, weak erections indicate that the
          mechanism is partially intact. This usually means the cause is more
          treatable. Here's a comprehensive look at why it happens and what you
          can do about it.
        </p>

        <section>
          <h2>What Determines Erection Strength?</h2>
          <p>
            Erection rigidity depends on how completely the corpora cavernosa (the
            two cylindrical chambers in the penis) fill with blood and are sealed
            off. Two main factors determine this:
          </p>
          <ol className="list-decimal pl-6 space-y-2 text-gray-700">
            <li><strong>Inflow:</strong> The volume and pressure of blood entering penile arteries</li>
            <li><strong>Outflow restriction:</strong> The ability of penile veins to stay compressed, trapping blood</li>
          </ol>
          <p className="mt-3">
            A weak erection usually means either insufficient inflow (vascular or
            hormonal issue), inadequate outflow restriction (venous leak), or a
            mixed picture with psychological overlay.
          </p>
        </section>

        <section>
          <h2>Most Common Causes of Weak Erections</h2>

          <h3>1. Reduced Arterial Blood Flow (Vasculogenic)</h3>
          <p>
            The most common physical cause. Atherosclerosis (buildup of plaque in
            arteries), high blood pressure, and diabetes all narrow the small penile
            arteries, reducing the blood pressure needed for full rigidity. This
            type develops gradually and is associated with the same cardiovascular
            risk factors that cause heart disease.
          </p>

          <h3>2. Venous Leak</h3>
          <p>
            During an erection, veins in the penis must compress to trap blood inside.
            When they don't seal properly — a condition called corporovenous
            insufficiency or venous leak — blood escapes faster than it enters,
            producing a weak, soft erection that may not last. Venous leak can be
            idiopathic or caused by Peyronie's disease or pelvic trauma.
          </p>

          <h3>3. Low Testosterone</h3>
          <p>
            Testosterone receptors are present in penile tissue and are needed for
            maintaining the smooth muscle health that allows erections. Low T reduces
            libido, which is the trigger for erections, and directly impairs the
            vascular response. Levels below 300 ng/dL are generally considered
            deficient and warrant treatment.
          </p>

          <h3>4. Anxiety and Performance Pressure</h3>
          <p>
            Even with physically intact plumbing, anxiety activates the sympathetic
            nervous system, causing vasoconstriction that reduces penile blood
            pressure. The erection starts but doesn't fully firm up. This is
            especially common when trying with a new partner, after a stressful event,
            or following a previous failure.
          </p>

          <h3>5. Medication Side Effects</h3>
          <p>
            Many commonly prescribed medications impair erectile quality:
          </p>
          <ul>
            <li>Beta-blockers (propranolol, metoprolol) — reduce vascular response</li>
            <li>SSRIs and SNRIs (Prozac, Zoloft, Effexor) — delay and impair erections</li>
            <li>Thiazide diuretics — reduce testosterone and circulation</li>
            <li>Finasteride (Propecia for hair loss) — can cause persistent sexual side effects</li>
            <li>Antiandrogens — directly reduce testosterone activity</li>
          </ul>

          <h3>6. Lifestyle Factors</h3>
          <ul>
            <li><strong>Smoking</strong> — carbon monoxide reduces oxygen in blood; nicotine constricts arteries</li>
            <li><strong>Obesity</strong> — excess estrogen, reduced testosterone, worsened cardiovascular function</li>
            <li><strong>Sedentary lifestyle</strong> — reduced cardiovascular capacity and testosterone</li>
            <li><strong>Excessive alcohol</strong> — depresses CNS, reduces testosterone, impairs vascular response</li>
            <li><strong>Sleep deprivation</strong> — dramatically reduces testosterone; impairs recovery</li>
          </ul>
        </section>

        <AffiliateProducts />

        <section>
          <h2>How to Fix Weak Erections: A Structured Approach</h2>

          <h3>Step 1: Identify and Address the Primary Cause</h3>
          <p>
            See a doctor for blood tests: testosterone (total and free), blood glucose,
            HbA1c, lipid panel, blood pressure, and complete blood count. This rules
            out or confirms medical contributors. The treatment approach differs
            significantly depending on the cause.
          </p>

          <h3>Step 2: Lifestyle Optimization</h3>
          <ul>
            <li>Start a progressive aerobic exercise program (30–40 min, 4–5× weekly)</li>
            <li>Add pelvic floor (Kegel) exercises — 3 sets of 15, 3× daily</li>
            <li>Adopt a Mediterranean-style diet rich in vegetables, fish, and olive oil</li>
            <li>Quit smoking — vascular improvements begin within weeks</li>
            <li>Limit alcohol to 1–2 drinks per day maximum</li>
            <li>Achieve and maintain a healthy weight</li>
            <li>Prioritize 7–9 hours of quality sleep</li>
          </ul>

          <h3>Step 3: Address Psychological Contributors</h3>
          <p>
            If anxiety or performance pressure is contributing, consider CBT, sex
            therapy, or mindfulness-based approaches. These interventions work synergistically
            with physical interventions and often produce faster improvements.
          </p>

          <h3>Step 4: Consider Medical Treatment</h3>
          <p>
            For moderate-to-severe weak erections, or when lifestyle approaches haven't
            produced sufficient improvement after 3 months, consider:
          </p>
          <ul>
            <li>PDE5 inhibitors (sildenafil, tadalafil) — available via telehealth</li>
            <li>Testosterone replacement therapy (if levels are confirmed low)</li>
            <li>Vacuum erection devices — effective for venous leak</li>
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
