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

const services = [
  {
    num: '01',
    title: 'LAND AGGREGATION',
    slug: 'land-aggregation',
    desc: 'Identifying and aggregating suitable land parcels for strategic development and growth.',
    detail: 'We work with landowners and developers to identify and consolidate land parcels that hold strategic commercial value. Our approach is methodical — we evaluate location, connectivity, regulatory conditions and commercial viability before recommending any aggregation opportunity.',
    image: 'https://images.unsplash.com/photo-1548247416-ec66f4900b2e?w=800&h=600&fit=crop&auto=format',
    imageAlt: 'Aerial view of land parcels',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
      </svg>
    ),
  },
  {
    num: '02',
    title: 'LAND SUBLEASING',
    slug: 'land-subleasing',
    desc: 'Connecting landowners with established businesses seeking strategically located properties.',
    detail: 'Our land subleasing service bridges the gap between landowners and businesses that require strategically located properties for commercial or operational purposes — without requiring an outright sale or full development commitment.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop&auto=format',
    imageAlt: 'Commercial property',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
      </svg>
    ),
  },
  {
    num: '03',
    title: 'JOINT VENTURES',
    slug: 'joint-ventures',
    desc: 'Creating strategic property partnerships between landowners, investors and business partners.',
    detail: 'We facilitate structured joint ventures between landowners, investors and business partners — designing commercially sound partnerships that align interests and create long-term value for all stakeholders.',
    image: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=800&h=600&fit=crop&auto=format',
    imageAlt: 'Business partnership meeting',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
      </svg>
    ),
  },
  {
    num: '04',
    title: 'CONSTRUCTION',
    slug: 'construction',
    desc: 'Exploring construction and infrastructure opportunities connected to strategic land assets.',
    detail: 'We identify and support construction and infrastructure opportunities that arise from strategic land positions — connecting land assets with development partners and construction stakeholders.',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&h=600&fit=crop&auto=format',
    imageAlt: 'Construction and infrastructure',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
      </svg>
    ),
  },
  {
    num: '05',
    title: 'EV CHARGING STATIONS',
    slug: 'ev-charging',
    desc: 'Supporting opportunities for EV charging infrastructure and sustainable mobility.',
    detail: 'As India transitions to electric mobility, strategically located land holds significant value for EV charging infrastructure. We identify and facilitate land partnerships for EV charging operators and energy companies.',
    image: 'https://images.unsplash.com/photo-1593941707882-a5bba53b0998?w=800&h=600&fit=crop&auto=format',
    imageAlt: 'EV charging infrastructure',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
  },
  {
    num: '06',
    title: 'BATTERY SWAPPING',
    slug: 'battery-swapping',
    desc: 'Supporting emerging battery-swapping infrastructure and sustainable mobility solutions.',
    detail: 'Battery swapping networks require well-located, accessible land parcels with operational infrastructure. We help identify and structure land partnerships that support the growth of this emerging sector.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop&auto=format',
    imageAlt: 'Sustainable mobility infrastructure',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M21 10.5h.375c.621 0 1.125.504 1.125 1.125v2.25c0 .621-.504 1.125-1.125 1.125H21M4.5 10.5H18V15H4.5v-4.5zM3.75 18h15A2.25 2.25 0 0021 15.75v-1.5a2.25 2.25 0 00-2.25-2.25h-15A2.25 2.25 0 001.5 14.25v1.5A2.25 2.25 0 003.75 18z" />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[65vh] flex items-end pb-20 md:pb-28 bg-[#041426] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=1920&h=900&fit=crop&auto=format"
            alt="Modern architecture and infrastructure"
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#041426]/90 via-[#041426]/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#041426]/70 to-transparent" />
        </div>
        <div className="relative max-w-[1280px] mx-auto px-8 md:px-12 lg:px-20 w-full">
          <p className="text-[#C99A3D] text-[10px] tracking-[0.35em] font-medium mb-4 gold-line">
            OUR SERVICES
          </p>
          <h1
            className="text-4xl md:text-5xl lg:text-[62px] font-light text-white leading-[1.08] tracking-[-0.01em] mb-5 max-w-xl"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Strategic solutions.
            <br />
            Real-world value.
          </h1>
          <p className="text-white/55 text-base max-w-lg leading-relaxed">
            Nivara brings together land, partnerships and opportunities to create commercially viable ventures.
          </p>
        </div>
      </section>

      {/* SERVICE OVERVIEW GRID */}
      <section className="bg-[#FCFBF8] py-24 md:py-32">
        <div className="max-w-[1280px] mx-auto px-8 md:px-12 lg:px-20">
          <RevealSection className="mb-16">
            <p className="text-[#C99A3D] text-[10px] tracking-[0.35em] font-medium mb-4">
              WHAT WE OFFER
            </p>
            <h2
              className="text-4xl md:text-[46px] font-light text-[#071D35] leading-[1.1] tracking-[-0.01em] max-w-xl"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Six areas of strategic land expertise
            </h2>
          </RevealSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#071D35]/10">
            {services.map((s, i) => (
              <RevealSection key={s.num} delay={`reveal-delay-${(i % 3) + 1}`} className="bg-[#FCFBF8]">
                <a
                  href={`#${s.slug}`}
                  className="group block p-10 hover:bg-white transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-6">
                    <span
                      className="text-[#071D35]/15 text-5xl font-light leading-none"
                      style={{ fontFamily: 'var(--font-serif)' }}
                    >
                      {s.num}
                    </span>
                    <div className="text-[#C99A3D] group-hover:scale-110 transition-transform duration-200">
                      {s.icon}
                    </div>
                  </div>
                  <h3
                    className="text-[#071D35] text-[11px] tracking-[0.2em] font-semibold mb-3"
                  >
                    {s.title}
                  </h3>
                  <div className="w-6 h-px bg-[#C99A3D] mb-4 group-hover:w-10 transition-all duration-300" />
                  <p className="text-[#6B7280] text-sm leading-relaxed mb-5">{s.desc}</p>
                  <div className="flex items-center gap-2 text-[#C99A3D] text-[10px] tracking-[0.2em]">
                    <span>VIEW DETAIL</span>
                    <svg
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </a>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* DETAILED SERVICE SECTIONS */}
      {services.map((s, i) => {
        const isEven = i % 2 === 0;
        return (
          <section
            key={s.slug}
            id={s.slug}
            className={`py-20 md:py-28 ${isEven ? 'bg-[#F7F4EE]' : 'bg-white'} border-t border-[#071D35]/8`}
          >
            <div className="max-w-[1280px] mx-auto px-8 md:px-12 lg:px-20">
              <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center ${!isEven ? 'lg:grid-flow-dense' : ''}`}>
                {/* Image */}
                <RevealSection className={`${!isEven ? 'lg:col-start-2' : ''}`}>
                  <div className="relative overflow-hidden bg-[#071D35] aspect-[4/3]">
                    <img
                      src={s.image}
                      alt={s.imageAlt}
                      className="w-full h-full object-cover opacity-80 hover:scale-[1.03] transition-transform duration-700"
                    />
                    <div className="absolute top-5 left-5">
                      <span
                        className="text-white/20 text-6xl font-light"
                        style={{ fontFamily: 'var(--font-serif)' }}
                      >
                        {s.num}
                      </span>
                    </div>
                  </div>
                </RevealSection>

                {/* Content */}
                <RevealSection className={`${!isEven ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                  <div className="text-[#C99A3D] mb-5">{s.icon}</div>
                  <h2
                    className="text-3xl md:text-[40px] font-light text-[#071D35] leading-[1.1] tracking-[-0.01em] mb-5"
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    {s.title}
                  </h2>
                  <div className="w-10 h-px bg-[#C99A3D] mb-6" />
                  <p className="text-[#6B7280] text-[15px] leading-[1.8] mb-8">
                    {s.detail}
                  </p>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-[#071D35] text-[11px] tracking-[0.2em] font-medium border-b border-[#C99A3D] pb-1 hover:text-[#C99A3D] transition-colors duration-200"
                  >
                    ENQUIRE ABOUT THIS SERVICE
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </RevealSection>
              </div>
            </div>
          </section>
        );
      })}

      {/* CTA */}
      <section className="bg-[#071D35] py-24 md:py-32">
        <RevealSection className="max-w-[1280px] mx-auto px-8 md:px-12 lg:px-20 text-center">
          <p className="text-[#C99A3D] text-[10px] tracking-[0.35em] font-medium mb-5">
            READY TO CONNECT
          </p>
          <h2
            className="text-4xl md:text-[50px] font-light text-white leading-[1.1] mb-5"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            {"Let's discuss your opportunity."}
          </h2>
          <p className="text-white/50 text-base mb-10 max-w-md mx-auto">
            Whether you have land, a business requirement, or an investment interest — we want to hear from you.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-[#C99A3D] text-[#041426] text-[11px] tracking-[0.2em] font-semibold px-10 py-4 transition-all duration-200 hover:bg-[#E0B65C] hover:-translate-y-0.5"
          >
            CONTACT NIVARA
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </RevealSection>
      </section>
    </>
  );
}
