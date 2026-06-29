const locations = [
  'Delhi',
  'Noida',
  'Ghaziabad',
  'Gurgaon',
  'Faridabad',
  'Greater Noida',
  'Meerut',
  'Panipat',
];

const facilities = [
  'Modern campus facilities',
  'Placement support and internships',
  'Industry-focused programs',
  'Transport and hostel options',
];

export default function CollegesPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-600">Colleges</p>
        <h1 className="mt-3 text-4xl font-semibold text-slate-900 sm:text-5xl">
          Explore colleges and cities across the Delhi NCR region.
        </h1>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          We help students compare colleges by city, course, fee structure and campus facilities before applying.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-900">Popular locations</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {locations.map((location) => (
              <div key={location} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-lg font-semibold text-slate-900">{location}</p>
                <p className="mt-2 text-sm text-slate-500">Admission support and fee planning available.</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-cyan-100 bg-gradient-to-br from-cyan-50 to-white p-8 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-900">What students can compare</h2>
          <ul className="mt-6 space-y-3 text-sm text-slate-600">
            {facilities.map((item) => (
              <li key={item} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">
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
