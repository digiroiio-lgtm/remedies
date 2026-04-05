import type { Metadata } from "next";
import Link from "next/link";
import TelemedicineCTA from "../components/TelemedicineCTA";
import LeadGenForm from "../components/LeadGenForm";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Exercises for Erectile Dysfunction | EDRemedies",
  description:
    "A guide to the most effective exercises for erectile dysfunction — kegel exercises, aerobic training, and pelvic floor workouts with instructions.",
};

export default function EDExercisesPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <nav className="text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-blue-700">Home</Link>
        <span className="mx-2">›</span>
        <span className="text-gray-700">ED Exercises</span>
      </nav>

      <h1 className="text-4xl font-bold text-gray-900 mb-4">
        Exercises for Erectile Dysfunction
      </h1>
      <p className="text-lg text-gray-600 mb-8 leading-relaxed">
        Regular exercise is one of the most powerful tools for improving
        erectile function. A 2018 study found that aerobic exercise restored
        normal erectile function in 40% of men with moderate ED — without any
        medication.
      </p>

      <div className="trust-signal mb-8">
        <p className="text-sm text-blue-900">
          <strong>Medically Reviewed</strong> — Dr. James Carter, MD. Updated June 2024.
        </p>
      </div>

      <div className="space-y-8">
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Kegel Exercises (Pelvic Floor Training)</h2>
          <p className="text-gray-700 mb-4 leading-relaxed">
            Kegel exercises strengthen the bulbocavernosus muscle, which helps the
            penis fill with blood during an erection and maintain it. A landmark
            2005 study found Kegels restored normal erectile function in 40% of
            participants and improved function in a further 35%.
          </p>
          <div className="bg-blue-50 rounded-xl p-5 border border-blue-100">
            <h3 className="font-bold text-gray-900 mb-3">How to Do Kegel Exercises:</h3>
            <ol className="list-decimal pl-5 space-y-2 text-sm text-gray-700">
              <li>Identify your pelvic floor muscles by stopping urination midflow</li>
              <li>Contract these muscles for 3–5 seconds, then relax</li>
              <li>Repeat 10–15 times per set, 3 sets per day</li>
              <li>Gradually increase hold time to 10 seconds as you get stronger</li>
              <li>Can be done lying down, sitting, or standing — anywhere</li>
            </ol>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Aerobic Exercise</h2>
          <p className="text-gray-700 mb-4 leading-relaxed">
            Cardiovascular exercise improves blood flow, reduces blood pressure,
            and increases nitric oxide — all directly beneficial for erectile
            function. Aim for at least 150 minutes of moderate aerobic exercise
            per week.
          </p>
          <div className="grid sm:grid-cols-3 gap-4">
            {["Brisk Walking", "Cycling", "Swimming", "Jogging", "Rowing", "Dancing"].map((ex) => (
              <div key={ex} className="bg-teal-50 border border-teal-100 rounded-lg p-3 text-center text-sm font-medium text-teal-800">
                {ex}
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Resistance / Strength Training</h2>
          <p className="text-gray-700 leading-relaxed">
            Compound strength exercises like squats, deadlifts, and bench press
            stimulate testosterone production. Higher testosterone supports
            libido and erectile function. Aim for 2–3 strength sessions per week.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Yoga for ED</h2>
          <p className="text-gray-700 mb-4 leading-relaxed">
            Yoga addresses both the physical and psychological aspects of ED by
            improving blood flow to the pelvic region, reducing stress, and
            enhancing body awareness.
          </p>
          <ul className="list-disc pl-6 space-y-1 text-sm text-gray-700">
            <li>Cobra Pose (Bhujangasana)</li>
            <li>Boat Pose (Paripurna Navasana)</li>
            <li>Seated Forward Bend (Paschimottanasana)</li>
            <li>Raised Legs Pose (Uttanpadasana)</li>
          </ul>
        </section>

        <Link
          href="/exercises-for-erectile-dysfunction"
          className="inline-flex items-center px-6 py-3 bg-blue-700 text-white font-semibold rounded-xl hover:bg-blue-800 transition-colors"
        >
          Read the Complete Exercise Guide →
        </Link>
      </div>

      <div className="mt-10 space-y-8">
        <LeadGenForm />
        <TelemedicineCTA />
      </div>
    </div>
  );
}
