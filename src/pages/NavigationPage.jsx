import { Link } from 'react-router-dom'

export function NavigationPage({ routes }) {
  return (
    <section aria-labelledby="navigation-title">
      <div className="border-b border-[#c9cfdb] pb-10">
        <h1
          id="navigation-title"
          className="text-balance text-5xl font-black tracking-[-0.04em] sm:text-7xl lg:text-8xl"
        >
          Kenali saya melalui tiga halaman.
        </h1>
      </div>

      <nav aria-label="Daftar halaman profil" className="mt-2">
        <ul className="divide-y divide-[#c9cfdb]">
          {routes.map((route) => (
            <li className="min-w-0" key={route.path}>
              <Link
                className="group grid min-h-32 min-w-0 gap-4 py-7 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#1746d1] sm:grid-cols-[12rem_minmax(0,1fr)_auto] sm:items-center"
                to={route.path}
              >
                <span className="min-w-0 text-2xl font-black tracking-[-0.02em] sm:text-3xl">
                  {route.label}
                </span>
                <span className="min-w-0 max-w-[48ch] [overflow-wrap:anywhere] leading-7 text-[#536079]">
                  {route.summary}
                </span>
                <span
                  aria-hidden="true"
                  className="text-3xl font-black text-[#1746d1] transition-transform group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  )
}
