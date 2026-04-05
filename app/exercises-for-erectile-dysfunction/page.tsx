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

const article = articles.find((a) => a.slug === "exercises-for-erectile-dysfunction")!;

export const metadata: Metadata = {
  title: article.title,
  description: article.description,
  keywords: ["exercises for erectile dysfunction", "kegel exercises for ED", "pelvic floor ED", "exercise improve erections"],
};

const faqs: FAQItem[] = [
  {
    question: "Can exercise really improve erectile dysfunction?",
    answer: "Yes — exercise is one of the most evidence-backed treatments for ED. A 2018 meta-analysis in the Journal of Sexual Medicine found that 40 minutes of moderate-to-vigorous aerobic exercise 4× per week produced significant improvements in erectile function. For mild-to-moderate ED caused by cardiovascular factors, the benefit is comparable to medication.",
  },
  {
    question: "How long does it take for exercise to improve erectile dysfunction?",
    answer: "Most studies show measurable improvements after 6–12 weeks of consistent exercise. Kegel exercises specifically often show improvement in 3–4 months. The key is consistency — sporadic exercise won't produce the same results as a regular, progressive program.",
  },
  {
    question: "Are Kegel exercises effective for erectile dysfunction?",
    answer: "Kegels are among the most effective ED exercises. A landmark 2005 study found that 40% of men with ED who performed pelvic floor exercises for 6 months regained normal erectile function, and another 35% showed significant improvement. They work by strengthening the bulbocavernosus and ischiocavernosus muscles, which help maintain penile blood pressure during erections.",
  },
  {
    question: "What is the best exercise for erectile dysfunction?",
    answer: "There's no single 'best' exercise — a combination works best. Kegel exercises directly strengthen the pelvic floor muscles involved in erections. Aerobic exercise (walking, cycling, swimming) improves cardiovascular function. Resistance training boosts testosterone. Together, these three types address the main physical drivers of ED.",
  },
  {
    question: "Can cycling cause erectile dysfunction?",
    answer: "Excessive cycling on a narrow saddle can cause perineal nerve and artery compression, potentially contributing to ED. However, moderate cycling is generally beneficial for erectile health. If cycling regularly, use a wide, padded saddle, adjust bike fit, and take breaks every 30–45 minutes. Running and swimming carry no such risk.",
  },
];

const relatedArticles = [
  { title: "Vitamins for Erectile Dysfunction: Which Supplements Actually Work", href: "/vitamins-for-erectile-dysfunction" },
  { title: "Foods for Erectile Dysfunction: What to Eat for Better Erections", href: "/foods-for-erectile-dysfunction" },
  { title: "Natural Viagra Alternatives: Evidence-Based Options", href: "/natural-viagra-alternatives" },
  { title: "Erectile Dysfunction Due to Stress: How to Break the Cycle", href: "/erectile-dysfunction-due-to-stress" },
];

export default function ExercisesEDPage() {
  const articleSchema = generateArticleSchema(article, "https://www.edremedies.com/exercises-for-erectile-dysfunction");
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://www.edremedies.com" },
    { name: "ED Exercises", url: "https://www.edremedies.com/ed-exercises" },
    { name: article.title, url: "https://www.edremedies.com/exercises-for-erectile-dysfunction" },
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
          { label: "ED Exercises", href: "/ed-exercises" },
          { label: "Exercises for ED", href: "/exercises-for-erectile-dysfunction" },
        ]}
        articleSchema={articleSchema}
      >
        <p className="text-lg leading-relaxed text-gray-700 mb-6">
          Exercise may be the single most powerful lifestyle intervention for
          erectile dysfunction — particularly for men with cardiovascular risk factors.
          A 2018 meta-analysis found aerobic exercise alone restored normal erectile
          function in a significant proportion of men, with results comparable to
          medication for mild-to-moderate ED. Here is a complete, step-by-step guide
          to the exercises that actually work.
        </p>

        <section>
          <h2>Why Exercise Improves Erectile Function</h2>
          <p>
            Regular physical activity improves erectile function through multiple
            simultaneous mechanisms:
          </p>
          <ul>
            <li><strong>Cardiovascular improvement</strong> — Increased nitric oxide production, improved arterial compliance, lower blood pressure</li>
            <li><strong>Hormone optimization</strong> — Aerobic and resistance training both raise testosterone and lower cortisol</li>
            <li><strong>Pelvic floor strengthening</strong> — Directly supports the muscles that maintain penile blood pressure</li>
            <li><strong>Weight management</strong> — Every 5-point reduction in BMI is associated with significant ED improvement</li>
            <li><strong>Psychological benefits</strong> — Reduced anxiety, improved body image and confidence</li>
          </ul>
        </section>

        <section>
          <h2>1. Kegel Exercises: The Foundation of ED Recovery</h2>
          <p>
            Kegel exercises strengthen the <em>bulbocavernosus</em> and
            <em>ischiocavernosus</em> muscles — the two muscles most critical for
            erectile function. The bulbocavernosus helps engorge the penis with
            blood; the ischiocavernosus maintains penile rigidity.
          </p>

          <h3>How to Find Your Pelvic Floor Muscles</h3>
          <p>
            The easiest way is to stop urination midflow — the muscles you contract
            are your pelvic floor. Alternatively, tighten the muscles you'd use to
            prevent passing gas. You should feel a lifting and squeezing sensation
            inside the pelvis.
          </p>

          <h3>Basic Kegel Routine (Start Here)</h3>
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-5 my-4">
            <ol className="list-decimal pl-5 space-y-2 text-sm text-gray-700">
              <li>Empty your bladder before starting</li>
              <li>Lie on your back with knees bent and feet flat on the floor</li>
              <li>Contract your pelvic floor muscles — hold for <strong>3 seconds</strong></li>
              <li>Relax completely for <strong>3 seconds</strong> (the relaxation is as important as the contraction)</li>
              <li>Repeat <strong>10–15 times</strong></li>
              <li>Perform <strong>3 sets</strong>, 3× per day</li>
              <li>Progress to 10-second holds as muscles strengthen over 4–6 weeks</li>
            </ol>
          </div>

          <h3>Advanced Kegel Variations</h3>
          <ul>
            <li><strong>Standing Kegels</strong> — perform while standing, then while walking</li>
            <li><strong>Rapid contractions</strong> — squeeze and release quickly, 10× per set</li>
            <li><strong>Long holds</strong> — hold for 10–15 seconds, 5 repetitions</li>
            <li><strong>Elevator Kegels</strong> — gradually increase contraction intensity in stages, then release slowly</li>
          </ul>
        </section>

        <section>
          <h2>2. Aerobic Exercise: The Cardiovascular Foundation</h2>
          <p>
            The evidence for aerobic exercise in ED is among the strongest of any
            lifestyle intervention. A 2018 systematic review found that aerobic
            exercise programs of at least 40 minutes, 4 times per week for 6 months
            significantly improved erectile function — with the greatest benefits in
            men with cardiovascular risk factors.
          </p>

          <h3>Recommended Aerobic Activities</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 my-4">
            {[
              { name: "Brisk Walking", detail: "Start here — 30–45 min daily" },
              { name: "Jogging/Running", detail: "3–5× per week, 30+ min" },
              { name: "Swimming", detail: "Low impact, excellent for CV health" },
              { name: "Cycling", detail: "Use proper saddle; 40+ min" },
              { name: "Rowing", detail: "Full-body cardio, very effective" },
              { name: "HIIT Training", detail: "20–30 min, proven testosterone boost" },
            ].map((act) => (
              <div key={act.name} className="bg-teal-50 border border-teal-100 rounded-lg p-3">
                <p className="font-semibold text-teal-900 text-sm">{act.name}</p>
                <p className="text-xs text-teal-700 mt-0.5">{act.detail}</p>
              </div>
            ))}
          </div>

          <h3>Target Intensity</h3>
          <p>
            Aim for moderate intensity — you should be able to speak in short
            sentences but not hold a full conversation comfortably. Target heart
            rate: 50–70% of max (roughly 220 minus your age). Start conservatively
            and progress weekly.
          </p>
        </section>

        <section>
          <h2>3. Resistance Training for Testosterone</h2>
          <p>
            Compound resistance exercises stimulate the greatest hormonal response,
            including testosterone and growth hormone release. Focus on:
          </p>
          <ul>
            <li><strong>Squats</strong> — King of testosterone-stimulating exercises</li>
            <li><strong>Deadlifts</strong> — Full-body compound movement with strong hormonal response</li>
            <li><strong>Bench press</strong> — Upper body compound</li>
            <li><strong>Hip thrusts</strong> — Directly targets glutes and pelvic region</li>
            <li><strong>Romanian deadlifts</strong> — Posterior chain strength</li>
          </ul>
          <p>
            Frequency: 2–3 sessions per week, 3–4 sets per exercise, 6–10 reps with
            challenging weight. Allow 48 hours recovery between sessions.
          </p>
        </section>

        <AffiliateProducts />

        <section>
          <h2>4. Yoga for Erectile Dysfunction</h2>
          <p>
            Yoga uniquely addresses both physical and psychological contributors
            to ED — improving pelvic blood flow, flexibility, body awareness, and
            stress levels simultaneously.
          </p>
          <ul>
            <li><strong>Cobra Pose (Bhujangasana)</strong> — Stimulates abdominal organs and improves pelvic blood flow</li>
            <li><strong>Bow Pose (Dhanurasana)</strong> — Stretches and stimulates reproductive organs</li>
            <li><strong>Seated Forward Bend (Paschimottanasana)</strong> — Stretches perineum and improves circulation</li>
            <li><strong>Raised Legs Pose (Uttanpadasana)</strong> — Strengthens pelvic and abdominal muscles</li>
            <li><strong>Wind Relieving Pose (Pawanmuktasana)</strong> — Improves abdominal blood flow</li>
          </ul>
        </section>

        <section>
          <h2>Creating Your ED Exercise Program</h2>
          <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
            <div className="space-y-3">
              {[
                { day: "Monday", activity: "Aerobic (30–40 min brisk walk or jog) + Kegels (3 sets)" },
                { day: "Tuesday", activity: "Resistance training (compound movements) + Kegels" },
                { day: "Wednesday", activity: "Yoga or light aerobic + Kegels" },
                { day: "Thursday", activity: "Aerobic (cycling or swimming) + Kegels" },
                { day: "Friday", activity: "Resistance training + Kegels" },
                { day: "Saturday", activity: "Long walk or recreational sport" },
                { day: "Sunday", activity: "Rest or gentle yoga + Kegels" },
              ].map((day) => (
                <div key={day.day} className="flex items-start gap-3 text-sm">
                  <span className="font-bold text-blue-700 w-20 flex-shrink-0">{day.day}</span>
                  <span className="text-gray-700">{day.activity}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <LeadGenForm />
        <FAQSection faqs={faqs} />
        <TelemedicineCTA />
        <RelatedArticles articles={relatedArticles} />
      </ArticleLayout>
    </>
  );
}
