import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router';

const links = [
  { to: '/', label: 'HOME' },
  { to: '/about', label: 'ABOUT US' },
  { to: '/services', label: 'SERVICES' },
  { to: '/contact', label: 'CONTACT' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-xs tracking-[0.15em] font-medium transition-colors duration-200 relative pb-0.5 ${
      isActive
        ? 'text-[#C99A3D]'
        : 'text-white/80 hover:text-[#C99A3D]'
    }`;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 lg:left-1/2 lg:right-auto lg:-translate-x-1/2 lg:w-[1440px] ${
          scrolled ? 'bg-[#041426]/98 shadow-[0_1px_0_0_rgba(201,154,61,0.2)]' : 'bg-[#071D35]'
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-8 md:px-12 lg:px-20">
          <div className="flex items-center justify-between h-[72px]">
            {/* Logo */}
            <Link to="/" className="flex flex-col leading-tight" onClick={() => setOpen(false)}>
              <span
                className="text-white text-xl font-semibold tracking-[0.06em]"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                NIVARA
              </span>
              <span className="text-[#C99A3D] text-[9px] tracking-[0.3em] font-medium mt-0.5">
                LAND VENTURES
              </span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-10">
              {links.map((l) => (
                <NavLink key={l.to} to={l.to} end={l.to === '/'} className={navLinkClass}>
                  {l.label}
                </NavLink>
              ))}
            </nav>

            {/* CTA + hamburger */}
            <div className="flex items-center gap-4">
              <Link
                to="/contact"
                className="hidden md:inline-flex items-center gap-2 border border-[#C99A3D] text-[#C99A3D] text-[11px] tracking-[0.2em] font-medium px-5 py-2.5 transition-all duration-200 hover:bg-[#C99A3D] hover:text-[#071D35]"
              >
                PARTNER WITH US
              </Link>

              {/* Hamburger */}
              <button
                className="md:hidden flex flex-col justify-center items-center w-9 h-9 gap-1.5"
                onClick={() => setOpen(!open)}
                aria-label="Toggle menu"
              >
                <span
                  className={`block w-6 h-[1.5px] bg-white transition-all duration-300 ${open ? 'rotate-45 translate-y-[5.5px]' : ''}`}
                />
                <span
                  className={`block h-[1.5px] bg-white transition-all duration-300 ${open ? 'w-0 opacity-0' : 'w-6'}`}
                />
                <span
                  className={`block w-6 h-[1.5px] bg-white transition-all duration-300 ${open ? '-rotate-45 -translate-y-[5.5px]' : ''}`}
                />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed top-0 bottom-0 left-0 right-0 z-40 bg-[#041426] flex flex-col justify-center px-8 transition-all duration-400 md:hidden ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <nav className="flex flex-col gap-8 mb-12">
          {links.map((l, i) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `text-3xl font-light tracking-[0.04em] transition-colors duration-200 ${
                  isActive ? 'text-[#C99A3D]' : 'text-white/80 hover:text-[#C99A3D]'
                } reveal ${open ? 'visible' : ''} reveal-delay-${i + 1}`
              }
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
        <Link
          to="/contact"
          onClick={() => setOpen(false)}
          className="w-full border border-[#C99A3D] text-[#C99A3D] text-sm tracking-[0.2em] font-medium py-4 text-center transition-all duration-200 hover:bg-[#C99A3D] hover:text-[#071D35]"
        >
          PARTNER WITH US
        </Link>
      </div>
    </>
  );
}
