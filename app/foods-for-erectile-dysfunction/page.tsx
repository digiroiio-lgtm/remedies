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

const article = articles.find((a) => a.slug === "foods-for-erectile-dysfunction")!;

export const metadata: Metadata = {
  title: article.title,
  description: article.description,
  keywords: ["foods for erectile dysfunction", "ED diet", "foods that help erections", "diet for ED"],
};

const faqs: FAQItem[] = [
  {
    question: "What is the best food to eat for erectile dysfunction?",
    answer: "Research points to a Mediterranean-style diet as most beneficial for erectile function. Key foods include dark leafy greens (high in nitrates that boost nitric oxide), fatty fish (omega-3s for cardiovascular health), nuts and seeds (zinc, arginine), berries and pomegranate (antioxidants that protect blood vessels), and olive oil. A 2021 study found men closely following a Mediterranean diet had a 22% lower risk of ED.",
  },
  {
    question: "Can watermelon help with erectile dysfunction?",
    answer: "Watermelon contains citrulline, an amino acid that the body converts to arginine, which then boosts nitric oxide production. Nitric oxide relaxes blood vessel walls, improving blood flow. While watermelon won't work as fast or reliably as medication, regular consumption as part of a healthy diet may offer modest support for erectile function.",
  },
  {
    question: "Are there foods that cause erectile dysfunction?",
    answer: "Yes. Highly processed foods, trans fats, excessive sugar, and refined carbohydrates worsen cardiovascular health and promote inflammation, both of which impair erections. Excessive alcohol is also a significant cause — both acutely (CNS depressant) and chronically (lowers testosterone). Soy in very high amounts may have minor effects on estrogen levels in some men.",
  },
  {
    question: "How quickly can diet improve erectile dysfunction?",
    answer: "Dietary changes take time to show full benefit, but some men report improvements within 4–8 weeks of adopting a healthier diet. The timeline depends on the severity of underlying cardiovascular issues. Combining dietary changes with exercise, better sleep, and stress management accelerates results significantly.",
  },
  {
    question: "Does caffeine affect erectile dysfunction?",
    answer: "Interestingly, moderate caffeine consumption may actually help. A 2015 study from the University of Texas found men who consumed 85–170mg of caffeine daily (roughly 1–2 cups of coffee) had lower rates of ED, likely due to caffeine's vasodilatory effects. However, excessive caffeine can increase anxiety, which may worsen psychogenic ED.",
  },
];

const relatedArticles = [
  { title: "Vitamins for Erectile Dysfunction: Which Supplements Actually Work", href: "/vitamins-for-erectile-dysfunction" },
  { title: "Exercises for Erectile Dysfunction: The Complete Guide", href: "/exercises-for-erectile-dysfunction" },
  { title: "Natural Viagra Alternatives: Evidence-Based Options", href: "/natural-viagra-alternatives" },
];

export default function FoodsEDPage() {
  const articleSchema = generateArticleSchema(article, "https://www.edremedies.com/foods-for-erectile-dysfunction");
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://www.edremedies.com" },
    { name: "ED Remedies", url: "https://www.edremedies.com/ed-remedies" },
    { name: article.title, url: "https://www.edremedies.com/foods-for-erectile-dysfunction" },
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
          { label: "ED Remedies", href: "/ed-remedies" },
          { label: "Foods for ED", href: "/foods-for-erectile-dysfunction" },
        ]}
        articleSchema={articleSchema}
      >
        <p className="text-lg leading-relaxed text-gray-700 mb-6">
          What you eat directly affects your cardiovascular health, testosterone
          levels, and the quality of penile blood flow — all three of which are
          essential for healthy erections. The right diet won't work overnight like
          a pill, but research shows it can produce lasting, significant improvements
          in erectile function over weeks and months.
        </p>

        <section>
          <h2>The Diet-ED Connection: Why Food Matters</h2>
          <p>
            Erections depend on nitric oxide expanding blood vessels in the penis.
            This process requires healthy endothelial cells (the inner lining of
            blood vessels), normal hormone levels, and good nerve signaling. All
            three are directly influenced by diet:
          </p>
          <ul>
            <li><strong>Poor diet</strong> leads to atherosclerosis (clogged arteries), reducing penile blood flow</li>
            <li><strong>High sugar intake</strong> promotes insulin resistance and inflammation, damaging blood vessels</li>
            <li><strong>Low-nutrient diets</strong> deplete zinc, vitamin D, and other nutrients essential for testosterone</li>
            <li><strong>Processed foods</strong> reduce nitric oxide availability and promote oxidative stress</li>
          </ul>
        </section>

        <section>
          <h2>Top Foods That Support Erectile Function</h2>

          <h3>1. Dark Leafy Greens (Spinach, Kale, Arugula)</h3>
          <p>
            Dark greens are exceptionally high in dietary nitrates, which the body
            converts into nitric oxide. A 2021 study found spinach consumption
            significantly increased nitric oxide levels in healthy adults. Arugula
            has the highest nitrate content of any leafy green.
          </p>

          <h3>2. Beets and Beet Juice</h3>
          <p>
            Beets are among the richest sources of dietary nitrates after greens.
            Athletes use beetroot juice to improve performance — and the same
            mechanism (improved blood flow via nitric oxide) directly benefits
            erectile function. Studies show significant blood pressure reductions
            within 2–3 hours of drinking beet juice.
          </p>

          <h3>3. Fatty Fish (Salmon, Mackerel, Sardines)</h3>
          <p>
            Omega-3 fatty acids in oily fish support cardiovascular health, reduce
            inflammation, and improve blood vessel function. A Mediterranean-style
            diet heavy in fish is consistently associated with better erectile
            function in large observational studies.
          </p>

          <h3>4. Pomegranate</h3>
          <p>
            Pomegranate juice has demonstrated erectile function improvement in
            a controlled clinical trial. It's rich in antioxidants that protect
            nitric oxide from degradation and reduce oxidative stress in blood vessels.
          </p>

          <h3>5. Nuts (Especially Walnuts and Pistachios)</h3>
          <p>
            Nuts provide L-arginine (the precursor to nitric oxide), zinc
            (essential for testosterone), and healthy fats. A Turkish study found
            that men who ate 100g of pistachios daily for 3 weeks showed significant
            improvement in erectile function scores compared to controls.
          </p>

          <h3>6. Oysters and Shellfish</h3>
          <p>
            Oysters are the richest dietary source of zinc on the planet. Zinc
            is essential for testosterone synthesis and sperm health. Even mild
            zinc deficiency is linked to lower testosterone levels and reduced
            sexual function.
          </p>

          <h3>7. Dark Chocolate (70%+ Cacao)</h3>
          <p>
            Flavonoids in dark chocolate improve endothelial function and increase
            nitric oxide production. Studies show dark chocolate reduces blood
            pressure and improves arterial flexibility. Moderation is key — 1–2
            squares per day.
          </p>

          <h3>8. Avocado</h3>
          <p>
            Rich in healthy monounsaturated fats, vitamin E, zinc, and folate.
            Avocados support hormone production and cardiovascular health, both
            important for erectile function.
          </p>
        </section>

        <AffiliateProducts />

        <section>
          <h2>Foods to Avoid for Better Erectile Function</h2>
          <ul>
            <li><strong>Fried and processed foods</strong> — promote inflammation and atherosclerosis</li>
            <li><strong>Refined sugar and white flour</strong> — spikes insulin, increases inflammation</li>
            <li><strong>Trans fats</strong> — directly damage endothelial function</li>
            <li><strong>Excessive alcohol</strong> — acutely and chronically impairs erectile function</li>
            <li><strong>Very high-sodium diets</strong> — raise blood pressure, reducing penile blood flow</li>
            <li><strong>Licorice</strong> — contains glycyrrhizinic acid that may lower testosterone</li>
          </ul>
        </section>

        <section>
          <h2>The Mediterranean Diet for ED: A Complete Approach</h2>
          <p>
            Rather than focusing on individual superfoods, research strongly supports
            the Mediterranean diet as the most evidence-based dietary pattern for
            erectile health. Core principles:
          </p>
          <ul>
            <li>Abundant vegetables and fruits daily</li>
            <li>Whole grains (oats, brown rice, quinoa)</li>
            <li>Legumes (lentils, chickpeas, beans) multiple times per week</li>
            <li>Olive oil as the primary fat</li>
            <li>Fish at least twice per week</li>
            <li>Moderate red wine (optional)</li>
            <li>Red meat limited to a few times per month</li>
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
