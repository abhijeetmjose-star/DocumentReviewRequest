import { Link } from 'react-router';
import { useScrollReveal } from '../hooks/useScrollReveal';

function RevealSection({ children, className = '', delay = '' }: { children: React.ReactNode; className?: string; delay?: string }) {
  const { ref, visible } = useScrollReveal();
  return (
    <div ref={ref} className={`reveal ${delay} ${visible ? 'visible' : ''} ${className}`}>
      {children}
    </div>
  );
}

const serviceCards = [
  {
    num: '01',
    title: 'LAND AGGREGATION',
    desc: 'Identifying and aggregating suitable land parcels for strategic development and growth.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
      </svg>
    ),
  },
  {
    num: '02',
    title: 'LAND SUBLEASING',
    desc: 'Connecting landowners with established businesses seeking strategically located properties.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
      </svg>
    ),
  },
  {
    num: '03',
    title: 'JOINT VENTURES',
    desc: 'Creating strategic property partnerships between landowners, investors and business partners.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
      </svg>
    ),
  },
  {
    num: '04',
    title: 'CONSTRUCTION',
    desc: 'Exploring construction and infrastructure opportunities connected to strategic land assets.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
      </svg>
    ),
  },
  {
    num: '05',
    title: 'EV CHARGING STATIONS',
    desc: 'Supporting opportunities for EV charging infrastructure and sustainable mobility.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
  },
  {
    num: '06',
    title: 'BATTERY SWAPPING',
    desc: 'Supporting emerging battery-swapping infrastructure and sustainable mobility solutions.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M21 10.5h.375c.621 0 1.125.504 1.125 1.125v2.25c0 .621-.504 1.125-1.125 1.125H21M4.5 10.5H18V15H4.5v-4.5zM3.75 18h15A2.25 2.25 0 0021 15.75v-1.5a2.25 2.25 0 00-2.25-2.25h-15A2.25 2.25 0 001.5 14.25v1.5A2.25 2.25 0 003.75 18z" />
      </svg>
    ),
  },
];

const audience = [
  {
    label: 'LANDOWNERS',
    desc: 'Unlocking the potential of strategic land assets.',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z" />
      </svg>
    ),
  },
  {
    label: 'BUSINESSES',
    desc: 'Connecting businesses with well-located properties for commercial and operational requirements.',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
      </svg>
    ),
  },
  {
    label: 'INVESTORS',
    desc: 'Creating opportunities through strategic land-based ventures.',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
      </svg>
    ),
  },
];

const whyPoints = [
  {
    title: 'STRATEGIC THINKING',
    desc: 'Identifying opportunities with long-term potential.',
  },
  {
    title: 'DEPENDABLE PARTNERSHIPS',
    desc: 'Building mutually beneficial relationships.',
  },
  {
    title: 'LONG-TERM VALUE',
    desc: 'Creating sustainable value through strategic land utilization.',
  },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[90vh] flex items-end pb-20 md:pb-28 bg-[#041426] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1920&h=1080&fit=crop&auto=format"
            alt="Premium urban skyline"
            className="w-full h-full object-cover opacity-50 scale-[1.02] transition-transform duration-[10000ms]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#041426]/90 via-[#041426]/60 to-[#041426]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#041426]/80 via-transparent to-[#041426]/20" />
        </div>

        <div className="relative max-w-[1280px] mx-auto px-8 md:px-12 lg:px-20 w-full">
          <div className="max-w-2xl">
            <p className="text-[#C99A3D] text-[11px] tracking-[0.35em] font-medium mb-6 gold-line">
              STRATEGIC LAND VENTURES
            </p>
            <h1
              className="text-5xl md:text-6xl lg:text-[76px] font-light text-white leading-[1.05] tracking-[-0.01em] mb-6"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              BUILDING VALUES.
              <br />
              <span className="text-[#C99A3D]">SHAPING FUTURES.</span>
            </h1>
            <p className="text-white/60 text-base md:text-lg font-light leading-relaxed mb-10 max-w-md">
              Strategic land solutions for businesses, landowners and investors.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 bg-[#C99A3D] text-[#041426] text-[11px] tracking-[0.2em] font-semibold px-8 py-4 transition-all duration-200 hover:bg-[#E0B65C] hover:-translate-y-0.5"
              >
                EXPLORE OUR SERVICES
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 border border-white/40 text-white text-[11px] tracking-[0.2em] font-medium px-8 py-4 transition-all duration-200 hover:border-[#C99A3D] hover:text-[#C99A3D] hover:-translate-y-0.5"
              >
                CONTACT US
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="bg-[#F7F4EE] py-24 md:py-32">
        <div className="max-w-[1280px] mx-auto px-8 md:px-12 lg:px-20">
          <RevealSection className="max-w-xl mb-16 md:mb-20">
            <p className="text-[#C99A3D] text-[10px] tracking-[0.35em] font-medium mb-4 gold-line">
              STRATEGIC LAND SOLUTIONS
            </p>
            <h2
              className="text-4xl md:text-[48px] font-light text-[#071D35] leading-[1.1] tracking-[-0.01em]"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Creating value through partnerships.
            </h2>
            <p className="text-[#6B7280] text-base leading-relaxed mt-5">
              We connect landowners with established businesses and strategic partners to create commercially viable opportunities through innovative land utilization and strategic collaboration.
            </p>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#071D35]/10">
            {audience.map((a, i) => (
              <RevealSection key={a.label} delay={`reveal-delay-${i + 1}`} className="bg-[#F7F4EE] p-10 md:p-12 group">
                <div className="text-[#C99A3D] mb-6">{a.icon}</div>
                <h3
                  className="text-[#071D35] text-[11px] tracking-[0.25em] font-semibold mb-3"
                >
                  {a.label}
                </h3>
                <div className="w-8 h-px bg-[#C99A3D] mb-4" />
                <p className="text-[#6B7280] text-sm leading-relaxed">{a.desc}</p>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
  <section className="bg-[#071D35] py-24 md:py-32">
    <div className="max-w-[1280px] mx-auto px-8 md:px-12 lg:px-20">

      {/* Section Header */}
      <RevealSection className="mb-16">
        <p className="text-[#C99A3D] text-[10px] tracking-[0.35em] font-medium mb-4">
          WHAT WE DO
        </p>

        <h2
          className="text-4xl md:text-[48px] font-light text-white leading-[1.1] tracking-[-0.01em] max-w-xl"
          style={{ fontFamily: 'var(--font-serif)' }}
        >
          Comprehensive land &amp; real-estate solutions
        </h2>
      </RevealSection>


      {/* Services Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10">

        {serviceCards.map((s, i) => (
          <RevealSection
            key={s.num}
            delay={`reveal-delay-${(i % 3) + 1}`}
            className="h-full"
          >
            <Link
              to="/services"
              className="
                group
                flex
                h-full
                flex-col
                bg-[#071D35]
                p-8
                md:p-10
                border
                border-white/0
                hover:border-[#C99A3D]/40
                hover:shadow-[0_8px_30px_rgba(0,0,0,0.18)]
                transition-all
                duration-300
              "
            >

              {/* Number + Icon */}
              <div className="flex items-start justify-between mb-6">

                <span
                  className="text-white/15 text-4xl font-light leading-none"
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  {s.num}
                </span>

                <div className="text-[#C99A3D] opacity-70 group-hover:opacity-100 transition-opacity">
                  {s.icon}
                </div>

              </div>


              {/* Title */}
              <h3 className="text-white text-[11px] tracking-[0.2em] font-medium mb-3">
                {s.title}
              </h3>


              {/* Description */}
              <p className="text-white/40 text-sm leading-relaxed mb-6 group-hover:text-white/60 transition-colors">
                {s.desc}
              </p>


              {/* Learn More */}
              <div className="mt-auto flex items-center gap-2 text-[#C99A3D] text-[10px] tracking-[0.2em]">

                <span>
                  LEARN MORE
                </span>

                <svg
                  className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>

              </div>

            </Link>
          </RevealSection>
        ))}

      </div>


      {/* View All Services */}
      <RevealSection className="mt-12 text-center">
        <Link
          to="/services"
          className="
            inline-flex
            items-center
            gap-2
            border
            border-[#C99A3D]/50
            text-[#C99A3D]
            text-[11px]
            tracking-[0.2em]
            font-medium
            px-8
            py-4
            transition-all
            duration-200
            hover:bg-[#C99A3D]
            hover:text-[#041426]
            hover:-translate-y-0.5
          "
        >
          VIEW ALL SERVICES

          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
          </svg>
        </Link>
      </RevealSection>

    </div>
  </section>

      {/* WHY NIVARA */}
      <section className="bg-[#FCFBF8] py-0 overflow-hidden">
        <div className="max-w-[1280px] mx-auto lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Image */}
            <div className="relative h-[420px] lg:h-auto overflow-hidden bg-[#071D35]">
              <img
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900&h=800&fit=crop&auto=format"
                alt="Premium commercial architecture"
                className="w-full h-full object-cover opacity-80 hover:scale-[1.02] transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#FCFBF8]/20 lg:block hidden" />
            </div>

            {/* Content */}
            <div className="py-20 md:py-24 px-8 md:px-12 lg:pl-16 lg:pr-0 flex flex-col justify-center">
              <RevealSection>
                <p className="text-[#C99A3D] text-[10px] tracking-[0.35em] font-medium mb-4 gold-line">
                  WHY NIVARA
                </p>
                <h2
                  className="text-4xl md:text-[46px] font-light text-[#071D35] leading-[1.1] tracking-[-0.01em] mb-10"
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  The right land.
                  <br />
                  The right partner.
                  <br />
                  The right opportunity.
                </h2>

                <div className="space-y-8">
                  {whyPoints.map((p, i) => (
                    <div key={p.title} className={`reveal reveal-delay-${i + 1}`}>
                      <div className="flex items-start gap-4">
                        <div className="w-8 h-px bg-[#C99A3D] mt-3 shrink-0" />
                        <div>
                          <h4 className="text-[#071D35] text-[11px] tracking-[0.2em] font-semibold mb-2">
                            {p.title}
                          </h4>
                          <p className="text-[#6B7280] text-sm leading-relaxed">{p.desc}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-10">
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-2 text-[#071D35] text-[11px] tracking-[0.2em] font-medium border-b border-[#C99A3D] pb-1 hover:text-[#C99A3D] transition-colors duration-200"
                  >
                    LEARN ABOUT NIVARA
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </RevealSection>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#F7F4EE] py-24 md:py-32 border-t border-[#071D35]/8">
        <RevealSection className="max-w-[1280px] mx-auto px-8 md:px-12 lg:px-20 text-center">
          <p className="text-[#C99A3D] text-[10px] tracking-[0.35em] font-medium mb-6">
            GET IN TOUCH
          </p>
          <h2
            className="text-4xl md:text-[52px] font-light text-[#071D35] leading-[1.1] tracking-[-0.01em] mb-5"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Have land or a business opportunity?
          </h2>
          <p className="text-[#6B7280] text-base mb-10 max-w-md mx-auto">
            {"Let's build a successful partnership together."}
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-[#071D35] text-white text-[11px] tracking-[0.2em] font-medium px-10 py-4.5 transition-all duration-200 hover:bg-[#C99A3D] hover:text-[#041426] hover:-translate-y-0.5"
          >
            START A CONVERSATION
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </RevealSection>
      </section>
    </>
  );
}
