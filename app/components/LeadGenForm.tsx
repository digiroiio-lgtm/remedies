"use client";

import { useState } from "react";

export default function LeadGenForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    age: "",
    symptoms: "",
  });

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    console.log("Lead form submission:", form);
    setSubmitted(true);
  }

  return (
    <section className="my-10 bg-gradient-to-br from-blue-700 to-blue-900 rounded-2xl p-8 text-white">
      {submitted ? (
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-green-400 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold mb-2">Thank you!</h3>
          <p className="text-blue-200">
            A specialist will reach out to you confidentially within 24 hours.
          </p>
        </div>
      ) : (
        <>
          <div className="mb-6 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold mb-2">
              Struggling with erectile dysfunction?
            </h2>
            <p className="text-blue-200 text-lg">
              Talk with a specialist online today.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 max-w-lg mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-blue-100 mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="w-full px-4 py-2.5 rounded-lg bg-white/10 border border-white/20 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white/50 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-blue-100 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="john@email.com"
                  className="w-full px-4 py-2.5 rounded-lg bg-white/10 border border-white/20 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white/50 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-blue-100 mb-1">
                Age Range
              </label>
              <select
                name="age"
                required
                value={form.age}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-white/50 text-sm"
              >
                <option value="" className="text-gray-900">
                  Select your age range
                </option>
                <option value="18-29" className="text-gray-900">18–29</option>
                <option value="30-39" className="text-gray-900">30–39</option>
                <option value="40-49" className="text-gray-900">40–49</option>
                <option value="50+" className="text-gray-900">50+</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-blue-100 mb-1">
                Describe Your Symptoms (optional)
              </label>
              <textarea
                name="symptoms"
                value={form.symptoms}
                onChange={handleChange}
                rows={3}
                placeholder="e.g., difficulty maintaining erection, low libido..."
                className="w-full px-4 py-2.5 rounded-lg bg-white/10 border border-white/20 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white/50 text-sm resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-teal-500 hover:bg-teal-400 text-white font-bold rounded-lg transition-colors text-base"
            >
              Get a confidential consultation →
            </button>

            <p className="text-center text-xs text-blue-300">
              🔒 Your information is 100% private and never shared. By submitting
              you agree to be contacted by a licensed health provider.
            </p>
          </form>
        </>
      )}
    </section>
  );
}
