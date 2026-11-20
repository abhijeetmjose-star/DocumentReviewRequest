import { Link } from 'react-router';

const quickLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/contact', label: 'Partner With Us' },
];

const services = [
  'Land Aggregation',
  'Land Subleasing',
  'Joint Ventures',
  'Construction',
  'EV Charging Stations',
  'Battery Swapping Stations',
];

export default function Footer() {
  return (
    <footer className="bg-[#041426] text-white">
      <div className="max-w-[1280px] mx-auto px-8 md:px-12 lg:px-20 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-5">
              <div
                className="text-white text-2xl font-semibold tracking-[0.06em] leading-none"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                NIVARA
              </div>
              <div className="text-[#C99A3D] text-[9px] tracking-[0.3em] font-medium mt-1.5">
                LAND VENTURES
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mt-4">
              Strategic land solutions and partnerships designed to create long-term value.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[#C99A3D] text-[10px] tracking-[0.25em] font-medium mb-6">
              QUICK LINKS
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-white/60 text-sm hover:text-[#C99A3D] transition-colors duration-200"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-[#C99A3D] text-[10px] tracking-[0.25em] font-medium mb-6">
              OUR SERVICES
            </h4>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s}>
                  <Link
                    to="/services"
                    className="text-white/60 text-sm hover:text-[#C99A3D] transition-colors duration-200"
                  >
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[#C99A3D] text-[10px] tracking-[0.25em] font-medium mb-6">
              CONNECT WITH US
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <svg className="w-4 h-4 text-[#C99A3D] mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                <span className="text-white/60 text-sm">+91 00000 00000</span>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-4 h-4 text-[#C99A3D] mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
                <span className="text-white/60 text-sm">info@nivaralandventures.com</span>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-4 h-4 text-[#C99A3D] mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
                <span className="text-white/60 text-sm">Bengaluru, Karnataka, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/30 text-xs tracking-wide">
            © {new Date().getFullYear()} Nivara Land Ventures Pvt. Ltd. All rights reserved.
          </p>
          <p className="text-white/30 text-xs tracking-wide">
            Bengaluru, Karnataka, India
          </p>
        </div>
      </div>
    </footer>
  );
}
