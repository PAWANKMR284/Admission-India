const highlights = [
  'Personalised counselling for every student',
  'Transparent guidance on fees, scholarships and facilities',
  'Support for colleges across Delhi NCR',
];

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-600">About us</p>
          <h1 className="mt-3 text-4xl font-semibold text-slate-900 sm:text-5xl">
            Helping students choose the right path for higher education.
          </h1>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <p className="text-lg leading-8 text-slate-600">
            Admission India is a trusted advisory partner for students and parents looking for colleges in Delhi, Noida, Ghaziabad, Gurgaon and nearby NCR cities. We simplify admission planning with clear insights on programs, fees, facilities and eligibility.
          </p>
          <ul className="mt-6 space-y-3 text-slate-600">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-cyan-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
