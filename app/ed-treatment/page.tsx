import type { Metadata } from "next";
import Link from "next/link";
import TelemedicineCTA from "../components/TelemedicineCTA";
import LeadGenForm from "../components/LeadGenForm";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "ED Treatment Options: Medications, Therapy & More | EDRemedies",
  description:
    "Compare FDA-approved erectile dysfunction treatments including sildenafil, tadalafil, therapy, vacuum devices, and surgical options.",
};

const treatments = [
  {
    name: "Sildenafil (Viagra / Generic)",
    type: "PDE5 Inhibitor",
    timing: "30–60 min before sex",
    duration: "4–6 hours",
    notes: "Most widely used ED medication. Highly effective in 70–80% of men. Available in 25mg, 50mg, 100mg.",
    color: "blue",
  },
  {
    name: "Tadalafil (Cialis / Generic)",
    type: "PDE5 Inhibitor",
    timing: "30 min before sex or daily",
    duration: "Up to 36 hours",
    notes: "Longest lasting option. Can be taken as a low daily dose (5mg) for spontaneous intimacy.",
    color: "blue",
  },
  {
    name: "Vardenafil (Levitra / Generic)",
    type: "PDE5 Inhibitor",
    timing: "30–60 min before sex",
    duration: "4–5 hours",
    notes: "Similar to sildenafil. May work better in men with diabetes. Affected by fatty meals.",
    color: "blue",
  },
  {
    name: "Avanafil (Stendra)",
    type: "PDE5 Inhibitor",
    timing: "15–30 min before sex",
    duration: "6 hours",
    notes: "Fastest onset of the PDE5 inhibitors. Fewer side effects reported in studies.",
    color: "blue",
  },
  {
    name: "Psychotherapy / CBT",
    type: "Behavioral Therapy",
    timing: "Ongoing",
    duration: "Permanent improvement",
    notes: "Highly effective for psychogenic ED. Addresses performance anxiety, depression, and relationship issues.",
    color: "teal",
  },
  {
    name: "Vacuum Erection Device",
    type: "Mechanical",
    timing: "Before sex",
    duration: "30 min with ring",
    notes: "Non-invasive. Draws blood into the penis mechanically. High satisfaction rate in older men.",
    color: "teal",
  },
];

export default function EDTreatmentPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <nav className="text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-blue-700">Home</Link>
        <span className="mx-2">›</span>
        <span className="text-gray-700">ED Treatment</span>
      </nav>

      <h1 className="text-4xl font-bold text-gray-900 mb-4">
        Erectile Dysfunction Treatment Options
      </h1>
      <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-3xl">
        Erectile dysfunction is highly treatable. With the right approach —
        whether medication, therapy, lifestyle changes, or a combination —
        most men see significant improvement.
      </p>

      <div className="trust-signal mb-8">
        <p className="text-sm text-blue-900">
          <strong>Medically Reviewed</strong> — Dr. James Carter, MD, Urologist. Updated June 2024.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-5 mb-12">
        {treatments.map((t) => (
          <div key={t.name} className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
            <div className="flex items-start justify-between flex-wrap gap-2 mb-3">
              <h2 className="text-lg font-bold text-gray-900">{t.name}</h2>
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                t.color === "blue" ? "bg-blue-100 text-blue-800" : "bg-teal-100 text-teal-800"
              }`}>
                {t.type}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 mb-3">
              <div className="bg-gray-50 rounded-lg p-2.5">
                <p className="text-xs text-gray-500">Onset</p>
                <p className="text-sm font-medium text-gray-800">{t.timing}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-2.5">
                <p className="text-xs text-gray-500">Duration</p>
                <p className="text-sm font-medium text-gray-800">{t.duration}</p>
              </div>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">{t.notes}</p>
          </div>
        ))}
      </div>

      <TelemedicineCTA />
      <LeadGenForm />

      <div className="disclaimer-box mt-8">
        <p><strong>Important:</strong> PDE5 inhibitors are contraindicated with nitrate medications (nitroglycerin). Always discuss ED treatment with a licensed physician before use.</p>
      </div>
    </div>
  );
}
