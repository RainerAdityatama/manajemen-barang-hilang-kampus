import { Link, NavLink } from 'react-router-dom'
import { Menu, Search, X } from 'lucide-react'
import { useState } from 'react';

const NAV_ITEMS = [
  { label: 'Beranda', path: '/', end: true },
  { label: 'Barang Hilang', path: '/barang-hilang', end: false },
];

export default function PublicNavbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 glass border-b border-line-soft transition-colors duration-200">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="group flex items-center gap-2.5 font-semibold text-ink"
        >
          <span className="flex h-8 w-8 md:h-9 md:w-9 items-center justify-center rounded-full bg-accent text-white shadow-xs transition-transform duration-300 group-hover:scale-105">
            <Search size={16} />
          </span>
          <span className="text-base sm:text-[17px] lg:text-lg tracking-tight">
            MBG Kampus
          </span>
        </Link>

        <nav
          aria-label="Navigasi Utama"
          className="hidden sm:flex items-center gap-6 md:gap-8 lg:gap-10 text-sm md:text-[15px]"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              className={({ isActive }) =>
                `relative py-1 transition-colors duration-200 ${isActive
                  ? 'text-ink font-semibold'
                  : 'text-gray-500 font-normal hover:text-ink'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-accent transition-transform duration-300 origin-left ${isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={isMobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          className="relative inline-flex sm:hidden h-10 w-10 items-center justify-center rounded-xl text-ink hover:bg-black/5 active:scale-95 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <Menu
            size={22}
            className={`absolute transition-all duration-300 ease-out ${isMobileMenuOpen
              ? 'rotate-90 scale-50 opacity-0'
              : 'rotate-0 scale-100 opacity-100'
              }`}
          />
          <X
            size={22}
            className={`absolute transition-all duration-300 ease-out ${isMobileMenuOpen
              ? 'rotate-0 scale-100 opacity-100'
              : '-rotate-90 scale-50 opacity-0'
              }`}
          />
        </button>
      </div>

      <div
        id="mobile-navigation"
        aria-hidden={!isMobileMenuOpen}
        className={`sm:hidden grid transition-[grid-template-rows,opacity] duration-300 ease-out ${isMobileMenuOpen
          ? 'grid-rows-[1fr] opacity-100 visible'
          : 'grid-rows-[0fr] opacity-0 invisible'
          }`}
      >
        <div className="overflow-hidden">
          <nav
            aria-label="Navigasi Mobile"
            className="border-t border-line-soft bg-paper/95 backdrop-blur-md px-4 pt-2.5 pb-4 shadow-soft"
          >
            <div className="flex flex-col space-y-1">
              {NAV_ITEMS.map((item, index) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.end}
                  tabIndex={isMobileMenuOpen ? 0 : -1}
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={{
                    transitionDelay: isMobileMenuOpen ? `${index * 50}ms` : '0ms',
                  }}
                  className={({ isActive }) =>
                    `block rounded-xl px-3.5 py-2.5 text-[15px] transition-all duration-300 ${isMobileMenuOpen
                      ? 'translate-y-0 opacity-100'
                      : '-translate-y-2 opacity-0'
                    } ${isActive
                      ? 'bg-accent/10 text-accent font-semibold'
                      : 'text-ink-soft hover:bg-black/5 hover:text-ink font-normal'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
