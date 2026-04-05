import { FAQItem } from "../lib/articles";
import { generateFAQSchema } from "../lib/schema";

interface FAQSectionProps {
  faqs: FAQItem[];
}

export default function FAQSection({ faqs }: FAQSectionProps) {
  const schema = generateFAQSchema(faqs);

  return (
    <section className="my-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-gray-200">
        Frequently Asked Questions
      </h2>

      <div className="space-y-5">
        {faqs.map((faq, i) => (
          <div
            key={i}
            className="bg-blue-50 rounded-xl p-5 border border-blue-100"
          >
            <h3 className="font-semibold text-gray-900 text-base mb-2 flex items-start gap-2">
              <span className="flex-shrink-0 w-6 h-6 bg-blue-700 text-white rounded-full flex items-center justify-center text-xs font-bold mt-0.5">
                Q
              </span>
              {faq.question}
            </h3>
            <p className="text-gray-700 text-sm leading-relaxed ml-8">
              {faq.answer}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
