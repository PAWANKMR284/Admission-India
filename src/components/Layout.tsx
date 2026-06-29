import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/colleges', label: 'Colleges' },
  { to: '/contact', label: 'Contact' },
];

export default function Layout() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-transparent text-slate-800">
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
          <Link to="/" className="text-xl font-semibold tracking-wide text-slate-900" onClick={() => setOpen(false)}>
            Admission India
          </Link>

          <button
            type="button"
            className="rounded-md border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 md:hidden"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle navigation"
          >
            {open ? 'Close' : 'Menu'}
          </button>

          <div className="hidden gap-6 text-sm text-slate-600 md:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `transition hover:text-cyan-600 ${isActive ? 'text-cyan-600 font-semibold' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>

        <div
          className={`overflow-hidden border-t border-slate-200 bg-white px-6 transition-all duration-300 ease-in-out md:hidden ${open ? 'max-h-56 py-4' : 'max-h-0 py-0'}`}
        >
          <div className="flex flex-col gap-3 text-sm text-slate-700">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-md px-2 py-2 transition ${isActive ? 'bg-cyan-50 text-cyan-600 font-semibold' : 'hover:bg-slate-50'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  );
}
