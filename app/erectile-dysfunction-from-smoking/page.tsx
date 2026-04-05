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

const article = articles.find((a) => a.slug === "erectile-dysfunction-from-smoking")!;

export const metadata: Metadata = {
  title: article.title,
  description: article.description,
  keywords: ["erectile dysfunction from smoking", "smoking causes ED", "smoking and erectile dysfunction", "quit smoking ED"],
};

const faqs: FAQItem[] = [
  {
    question: "Does smoking cause erectile dysfunction?",
    answer: "Yes. Smoking is one of the strongest modifiable risk factors for erectile dysfunction. Tobacco smoke contains more than 7,000 chemicals, many of which directly damage endothelial cells (the inner lining of blood vessels). Smokers have 1.5–2× the risk of ED compared to non-smokers, and the more heavily someone smokes, the greater the risk.",
  },
  {
    question: "How does smoking affect erections?",
    answer: "Smoking impairs erections through multiple mechanisms: nicotine acutely constricts blood vessels; carbon monoxide reduces oxygen-carrying capacity of blood; oxidative stress from tobacco chemicals damages endothelial cells and reduces nitric oxide production; and chronic smoking promotes atherosclerosis, narrowing penile arteries over time.",
  },
  {
    question: "Will quitting smoking improve erectile dysfunction?",
    answer: "Yes — in many men, significantly. Studies show erectile function improves within weeks to months of quitting. A landmark 2011 study found that smokers who quit had measurably better erectile function after 8 weeks compared to those who continued. Younger smokers and those with milder ED see the greatest recovery. Complete reversal is possible if vascular damage isn't too advanced.",
  },
  {
    question: "How long after quitting smoking does erectile dysfunction improve?",
    answer: "Some men notice improvement within 2–8 weeks of quitting. More significant improvements typically occur over 3–6 months as endothelial function normalizes. Men who smoked heavily for many years may have underlying atherosclerotic changes that persist, but even these men benefit from quitting due to stopping the ongoing damage.",
  },
  {
    question: "Does vaping cause erectile dysfunction?",
    answer: "Emerging evidence suggests yes. While e-cigarettes don't produce carbon monoxide, they still deliver nicotine — a potent vasoconstrictor. Nicotine exposure alone is sufficient to impair erectile function. A 2021 study found that e-cigarette users had significantly higher rates of ED than non-users. The long-term vascular effects of vaping aerosols are still being studied.",
  },
];

const relatedArticles = [
  { title: "Weak Erection Causes: Why It Happens and How to Fix It", href: "/weak-erection-causes" },
  { title: "Erectile Dysfunction From Diabetes: Causes and Management", href: "/erectile-dysfunction-from-diabetes" },
  { title: "Foods for Erectile Dysfunction: What to Eat for Better Erections", href: "/foods-for-erectile-dysfunction" },
  { title: "Natural Viagra Alternatives: Evidence-Based Options", href: "/natural-viagra-alternatives" },
];

export default function EDFromSmokingPage() {
  const articleSchema = generateArticleSchema(article, "https://www.edremedies.com/erectile-dysfunction-from-smoking");
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://www.edremedies.com" },
    { name: "ED Causes", url: "https://www.edremedies.com/ed-causes" },
    { name: article.title, url: "https://www.edremedies.com/erectile-dysfunction-from-smoking" },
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
          { label: "ED From Smoking", href: "/erectile-dysfunction-from-smoking" },
        ]}
        articleSchema={articleSchema}
      >
        <p className="text-lg leading-relaxed text-gray-700 mb-6">
          Smoking is one of the most potent and reversible risk factors for erectile
          dysfunction. The link is well-established: smokers are up to twice as likely
          to develop ED as non-smokers, and the damage to blood vessels is both direct
          and cumulative. The encouraging news is that the vascular system has
          significant capacity for recovery after quitting.
        </p>

        <section>
          <h2>How Smoking Damages Erectile Function</h2>
          <p>
            An erection requires rapid, large-volume blood inflow into the corpora
            cavernosa — up to 130ml of blood in seconds. This demands healthy, elastic,
            responsive blood vessels. Smoking systematically undermines every aspect
            of this process:
          </p>

          <h3>Acute Effects (Per Cigarette)</h3>
          <ul>
            <li><strong>Nicotine</strong> acutely constricts blood vessels, reducing penile arterial blood pressure</li>
            <li><strong>Carbon monoxide</strong> binds to hemoglobin, reducing oxygen delivery to penile tissue</li>
            <li>Sympathetic nervous system activation raises catecholamines, inhibiting the parasympathetic signals needed for erection</li>
          </ul>

          <h3>Chronic Effects (Long-Term Smoking)</h3>
          <ul>
            <li><strong>Endothelial dysfunction</strong> — damage to blood vessel linings reduces nitric oxide production, the key mediator of erections</li>
            <li><strong>Atherosclerosis</strong> — plaque buildup in penile arteries reduces blood flow; penile vessels are affected years before larger coronary arteries</li>
            <li><strong>Oxidative stress</strong> — tobacco oxidants destroy nitric oxide before it can act</li>
            <li><strong>Reduced testosterone</strong> — smoking raises estrogen levels and impairs hormone balance</li>
            <li><strong>Venous leak</strong> — smoking may impair the veno-occlusive mechanism needed to trap blood</li>
          </ul>
        </section>

        <section>
          <h2>The Evidence: Smoking and ED Risk</h2>
          <p>
            The association between smoking and ED is among the most robust in
            epidemiological research:
          </p>
          <ul>
            <li>Smokers have <strong>1.5–2× higher risk</strong> of ED compared to non-smokers</li>
            <li>Heavy smokers (&gt;20 cigarettes/day) have 50% higher risk than light smokers</li>
            <li>The Massachusetts Male Aging Study found smoking was an independent predictor of ED</li>
            <li>Young men who smoke have significantly higher ED rates than non-smoking peers</li>
            <li>E-cigarette users (vapers) also show elevated ED rates in recent studies</li>
          </ul>
        </section>

        <section>
          <h2>Recovery After Quitting Smoking</h2>
          <p>
            The body begins recovering quickly after quitting — and vascular function
            is among the first to improve:
          </p>
          <div className="space-y-3 my-4">
            {[
              { time: "20 minutes", change: "Blood pressure and heart rate normalize" },
              { time: "12 hours", change: "Carbon monoxide levels in blood normalize" },
              { time: "2–12 weeks", change: "Circulation improves; penile blood flow increases" },
              { time: "1–9 months", change: "Cilia in airways recover; endothelial function improves significantly" },
              { time: "1 year", change: "Coronary heart disease risk halved; erectile function substantially improved in many men" },
              { time: "5 years", change: "Stroke risk reduced to that of a non-smoker" },
            ].map((item) => (
              <div key={item.time} className="flex items-start gap-3 bg-green-50 rounded-lg p-3 border border-green-100">
                <span className="font-bold text-green-700 text-sm w-28 flex-shrink-0">{item.time}</span>
                <span className="text-sm text-gray-700">{item.change}</span>
              </div>
            ))}
          </div>
          <p>
            A 2011 study in <em>BJU International</em> found that among men who quit
            smoking, erectile function scores improved significantly within 8 weeks,
            with younger men and lighter smokers showing the greatest recovery.
          </p>
        </section>

        <section>
          <h2>Quitting Smoking: Strategies That Work</h2>
          <ul>
            <li><strong>Nicotine Replacement Therapy (NRT)</strong> — patches, gum, lozenges; reduces cravings without combustion chemicals</li>
            <li><strong>Varenicline (Chantix/Champix)</strong> — prescription medication; most effective pharmaceutical option for quitting</li>
            <li><strong>Bupropion (Zyban)</strong> — antidepressant that reduces nicotine cravings</li>
            <li><strong>Behavioral support</strong> — counseling or apps (Smoke Free, QuitNow!) substantially improve success rates</li>
            <li><strong>Combination approach</strong> — NRT + behavioral support gives the highest quit rates</li>
          </ul>
          <p className="mt-3">
            Importantly, using nicotine replacement is still better for erectile
            function than continuing to smoke — nicotine alone is far less damaging
            than full tobacco smoke.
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
