import { NavLink, Outlet } from 'react-router-dom'
import { profileRoutes } from '../data/routes'

const navigationClassName = ({ isActive }) =>
  `rounded-full px-4 py-2 text-sm font-bold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#c7f34a] ${
    isActive
      ? 'bg-white text-[#0b1938]'
      : 'text-white hover:bg-white/15'
  }`

export function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f7f9fc] font-sans text-[#0b1938] selection:bg-[#c7f34a] selection:text-[#0b1938]">
      <header className="bg-[#1746d1] text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
          <NavLink
            className="w-fit text-lg font-black tracking-[-0.02em] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#c7f34a]"
            to="/"
          >
            Praffi Ramadhani
          </NavLink>
          <nav aria-label="Navigasi utama">
            <ul className="flex flex-wrap gap-1">
              <li>
                <NavLink className={navigationClassName} end to="/">
                  Menu
                </NavLink>
              </li>
              {profileRoutes.map((route) => (
                <li key={route.path}>
                  <NavLink className={navigationClassName} to={route.path}>
                    {route.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        <Outlet />
      </main>

      <footer className="mx-auto flex w-full max-w-7xl flex-col gap-2 border-t border-[#c9cfdb] px-5 py-7 text-sm text-[#536079] sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <p>Praffi Ramadhani</p>
      </footer>
    </div>
  )
}
