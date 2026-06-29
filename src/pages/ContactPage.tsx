export default function ContactPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-600">Contact us</p>
          <h1 className="mt-3 text-4xl font-semibold text-slate-900 sm:text-5xl">
            Ready to begin your admission journey?
          </h1>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            Connect with our counsellors for personalised guidance on colleges, fees and admission deadlines in Delhi NCR.
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="space-y-4 text-slate-700">
            <p>📞 +91-98765-43210</p>
            <p>✉️ admissions@admissionindia.com</p>
            <p>📍 Delhi NCR Office · Noida, Uttar Pradesh</p>
          </div>
          <a href="mailto:admissions@admissionindia.com" className="mt-8 inline-flex rounded-full bg-cyan-600 px-6 py-3 font-semibold text-white transition hover:bg-cyan-500">
            Book a Free Counselling Session
          </a>
        </div>
      </div>
    </section>
  );
}
