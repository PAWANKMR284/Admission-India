const stats = [
  { value: '10+', label: 'years of consulting experience' },
  { value: '5k+', label: 'students guided successfully' },
  { value: '100+', label: 'college and university partners' },
];

const services = [
  {
    title: 'College Shortlisting',
    description: 'We match students with the best colleges in Delhi NCR based on academic profile, budget, and career goals.',
  },
  {
    title: 'Fee Structure Guidance',
    description: 'Get a transparent view of tuition, hostel, and scholarship options before you apply.',
  },
  {
    title: 'Admission Support',
    description: 'From application filling to document verification, we make the process smooth and stress-free.',
  },
];

export default function HomePage() {
  return (
    <>
      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:py-24">
        <div className="space-y-8">
          <span className="inline-flex rounded-full border border-cyan-200 bg-cyan-50 px-4 py-2 text-sm font-medium text-cyan-700">
            Delhi NCR admission consultancy for students and parents
          </span>
          <div className="space-y-4">
            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Find the right college in Delhi, Noida, Ghaziabad, Gurgaon and beyond.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-600">
              We help students shortlist colleges, compare fee structures, explore campus facilities and complete admissions confidently in top cities of the NCR region.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href="/colleges" className="rounded-full bg-cyan-600 px-6 py-3 text-center font-semibold text-white transition hover:bg-cyan-500">
              Explore Colleges
            </a>
            <a href="/contact" className="rounded-full border border-slate-300 px-6 py-3 text-center font-semibold text-slate-700 transition hover:border-cyan-400 hover:text-cyan-600">
              Talk to a Counsellor
            </a>
          </div>
          <div className="flex flex-wrap gap-3 text-sm text-slate-600">
            <span className="rounded-full border border-slate-200 bg-white px-3 py-2">Top universities</span>
            <span className="rounded-full border border-slate-200 bg-white px-3 py-2">Scholarship guidance</span>
            <span className="rounded-full border border-slate-200 bg-white px-3 py-2">Transparent fee comparison</span>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/70">
          <h2 className="text-2xl font-semibold text-slate-900">Why students trust us</h2>
          <div className="mt-6 grid gap-4">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-3xl font-semibold text-cyan-600">{stat.value}</p>
                <p className="mt-1 text-sm text-slate-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-600">Our services</p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-900 sm:text-4xl">
            End-to-end support for college admissions in the NCR
          </h2>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <article key={service.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-slate-900">{service.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{service.description}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
