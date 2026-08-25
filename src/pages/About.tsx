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

const missionCards = [
  {
    title: 'OUR MISSION',
    body: 'To connect landowners, businesses and investors through strategic partnerships that unlock the full potential of land assets.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    ),
  },
  {
    title: 'OUR VISION',
    body: 'To be the most trusted strategic land partner in India, known for creating lasting commercial value through innovative land utilization.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
  },
  {
    title: 'OUR PROMISE',
    body: 'Transparent, dependable and long-term partnerships built on integrity — for every landowner, business and investor we work with.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

const approachStages = [
  { num: '01', title: 'IDENTIFY', desc: 'We identify strategic land parcels and commercial opportunities with genuine long-term potential.' },
  { num: '02', title: 'STRUCTURE', desc: 'We structure partnerships and arrangements tailored to the needs of all stakeholders.' },
  { num: '03', title: 'PARTNER', desc: 'We bring landowners, businesses and investors together through carefully crafted collaborations.' },
  { num: '04', title: 'DELIVER', desc: 'We support the delivery of commercially viable, sustainable outcomes for every partnership.' },
];

const values = [
  {
    title: 'INTEGRITY',
    desc: 'Transparent and honest in every engagement.',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
  {
    title: 'PARTNERSHIP',
    desc: 'Building relationships that create mutual, lasting value.',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
      </svg>
    ),
  },
  {
    title: 'INNOVATION',
    desc: 'Exploring creative approaches to land utilization and value creation.',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
      </svg>
    ),
  },
  {
    title: 'SUSTAINABILITY',
    desc: 'Committed to ventures that create enduring, responsible value.',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M12.75 3.03v.568c0 .334.148.65.405.864l1.068.89c.442.369.535 1.01.216 1.49l-.51.766a2.25 2.25 0 01-1.161.886l-.143.048a1.107 1.107 0 00-.57 1.664c.369.555.169 1.307-.427 1.605L9 13.125l.423 1.059a.956.956 0 01-1.652.928l-.679-.906a1.125 1.125 0 00-1.906.172L4.5 15.75l-.612.153M12.75 3.031a9 9 0 00-8.862 12.872M12.75 3.031a9 9 0 016.69 14.036m0 0l-.177-.529A2.25 2.25 0 0017.128 15H16.5l-.324-.324a1.453 1.453 0 00-2.328.377l-.036.073a1.586 1.586 0 01-.982.816l-.99.282c-.55.157-.894.702-.8 1.267l.073.438c.08.474.49.821.97.821.846 0 1.598.542 1.865 1.345l.215.643" />
      </svg>
    ),
  },
];

export default function About() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[65vh] flex items-end pb-20 md:pb-28 bg-[#041426] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1920&h=900&fit=crop&auto=format"
            alt="Aerial view of urban development"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#041426]/90 via-[#041426]/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#041426]/70 to-transparent" />
        </div>
        <div className="relative max-w-[1280px] mx-auto px-8 md:px-12 lg:px-20 w-full">
          <p className="text-[#C99A3D] text-[10px] tracking-[0.35em] font-medium mb-4 gold-line">
            ABOUT US
          </p>
          <h1
            className="text-4xl md:text-5xl lg:text-[62px] font-light text-white leading-[1.08] tracking-[-0.01em] mb-5 max-w-2xl"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Building partnerships around strategic land.
          </h1>
          <p className="text-white/55 text-base max-w-xl leading-relaxed">
            Nivara Land Ventures Pvt. Ltd. connects landowners, investors and businesses to unlock the potential of land through strategic partnerships and innovative solutions.
          </p>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="bg-[#FCFBF8] py-24 md:py-32">
        <div className="max-w-[1280px] mx-auto px-8 md:px-12 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            {/* Left */}
            <RevealSection>
              <p className="text-[#C99A3D] text-[10px] tracking-[0.35em] font-medium mb-4 gold-line">
                WHO WE ARE
              </p>
              <h2
                className="text-4xl md:text-[46px] font-light text-[#071D35] leading-[1.1] tracking-[-0.01em] mb-8"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                Strategic land solutions.
                <br />
                Long-term value creation.
              </h2>
              <div className="space-y-5 text-[#6B7280] text-[15px] leading-[1.75]">
                <p>
                  Nivara Land Ventures Pvt. Ltd., founded by Ashrith Kashyap and Kapil Raju, specializes in strategic land partnerships and subleasing opportunities.
                </p>
                <p>
                  Nivara connects landowners with established businesses seeking well-located properties for commercial, operational and infrastructure requirements.
                </p>
                <p>
                  Nivara is also involved in land dealing, land aggregation, joint ventures and strategic property partnerships.
                </p>
              </div>
            </RevealSection>

            {/* Right — Mission / Vision / Promise cards */}
            <div className="space-y-4">
              {missionCards.map((c, i) => (
                <RevealSection key={c.title} delay={`reveal-delay-${i + 1}`}>
                  <div className="border border-[#071D35]/10 p-7 hover:border-[#C99A3D]/50 transition-all duration-300 group bg-white">
                    <div className="flex items-start gap-4">
                      <div className="text-[#C99A3D] mt-0.5 shrink-0 group-hover:scale-110 transition-transform duration-200">
                        {c.icon}
                      </div>
                      <div>
                        <h3 className="text-[#071D35] text-[10px] tracking-[0.25em] font-semibold mb-2">
                          {c.title}
                        </h3>
                        <p className="text-[#6B7280] text-sm leading-relaxed">{c.body}</p>
                      </div>
                    </div>
                  </div>
                </RevealSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="bg-[#F7F4EE] py-24 md:py-32 border-t border-[#071D35]/8">
        <div className="max-w-[1280px] mx-auto px-8 md:px-12 lg:px-20">
          <RevealSection className="mb-16 text-center">
            <p className="text-[#C99A3D] text-[10px] tracking-[0.35em] font-medium mb-4">
              HOW WE WORK
            </p>
            <h2
              className="text-4xl md:text-[48px] font-light text-[#071D35] leading-[1.1] tracking-[-0.01em]"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              A partnership-driven approach
            </h2>
          </RevealSection>

          {/* Desktop: horizontal */}
          <div className="hidden md:grid grid-cols-4 gap-0 relative">
            <div className="absolute top-[28px] left-[12.5%] right-[12.5%] h-px bg-[#C99A3D]/30" />
            {approachStages.map((s, i) => (
              <RevealSection key={s.num} delay={`reveal-delay-${i + 1}`} className="text-center px-6">
                <div className="relative inline-flex items-center justify-center w-14 h-14 border border-[#C99A3D]/40 mb-6 bg-[#F7F4EE]">
                  <span
                    className="text-[#C99A3D] text-sm font-medium"
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    {s.num}
                  </span>
                </div>
                <h3 className="text-[#071D35] text-[11px] tracking-[0.2em] font-semibold mb-3">
                  {s.title}
                </h3>
                <p className="text-[#6B7280] text-sm leading-relaxed">{s.desc}</p>
              </RevealSection>
            ))}
          </div>

          {/* Mobile: vertical */}
          <div className="md:hidden space-y-0 relative">
            <div className="absolute left-7 top-7 bottom-7 w-px bg-[#C99A3D]/30" />
            {approachStages.map((s, i) => (
              <RevealSection key={s.num} delay={`reveal-delay-${i + 1}`} className="flex gap-8 pb-10 pl-0">
                <div className="relative shrink-0 flex items-start justify-center w-14">
                  <div className="w-14 h-14 border border-[#C99A3D]/40 flex items-center justify-center bg-[#F7F4EE] z-10">
                    <span
                      className="text-[#C99A3D] text-sm font-medium"
                      style={{ fontFamily: 'var(--font-serif)' }}
                    >
                      {s.num}
                    </span>
                  </div>
                </div>
                <div className="pt-3">
                  <h3 className="text-[#071D35] text-[11px] tracking-[0.2em] font-semibold mb-2">
                    {s.title}
                  </h3>
                  <p className="text-[#6B7280] text-sm leading-relaxed">{s.desc}</p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* DIRECTORS */}
      <section className="bg-[#FCFBF8] py-24 md:py-32 border-t border-[#071D35]/8">
        <div className="max-w-[1280px] mx-auto px-8 md:px-12 lg:px-20">
          <RevealSection className="mb-14 text-center">
            <p className="text-[#C99A3D] text-[10px] tracking-[0.35em] font-medium mb-4">
              LEADERSHIP
            </p>
            <h2
              className="text-4xl md:text-[46px] font-light text-[#071D35] leading-[1.1]"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              The people behind Nivara
            </h2>
          </RevealSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-2xl mx-auto">
            {[
              { name: 'ASHRITH KASHYAP', role: 'Director', initials: 'AK' },
              { name: 'KAPIL RAJU', role: 'Director', initials: 'KR' },
            ].map((d, i) => (
              <RevealSection key={d.name} delay={`reveal-delay-${i + 1}`}>
                <div className="group">
                  <div className="relative h-72 bg-[#071D35] overflow-hidden mb-6">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <span
                          className="text-5xl font-light text-white/20"
                          style={{ fontFamily: 'var(--font-serif)' }}
                        >
                          {d.initials}
                        </span>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#C99A3D] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                  </div>
                  <h3
                    className="text-[#071D35] text-[13px] tracking-[0.2em] font-semibold mb-1"
                  >
                    {d.name}
                  </h3>
                  <p className="text-[#C99A3D] text-[11px] tracking-[0.15em]">{d.role}</p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="bg-[#071D35] py-24 md:py-32">
        <div className="max-w-[1280px] mx-auto px-8 md:px-12 lg:px-20">
          <RevealSection className="mb-16 text-center">
            <p className="text-[#C99A3D] text-[10px] tracking-[0.35em] font-medium mb-4">
              OUR PRINCIPLES
            </p>
            <h2
              className="text-4xl md:text-[48px] font-light text-white leading-[1.1]"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              What we stand for
            </h2>
          </RevealSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10">
            {values.map((v, i) => (
              <RevealSection key={v.title} delay={`reveal-delay-${i + 1}`} className="bg-[#071D35] p-10 text-center group hover:bg-[#041426] transition-colors duration-300">
                <div className="text-[#C99A3D] mb-5 flex justify-center group-hover:scale-110 transition-transform duration-200">
                  {v.icon}
                </div>
                <h3 className="text-white text-[11px] tracking-[0.25em] font-semibold mb-3">
                  {v.title}
                </h3>
                <p className="text-white/40 text-sm leading-relaxed">{v.desc}</p>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#F7F4EE] py-24 border-t border-[#071D35]/8">
        <RevealSection className="max-w-[1280px] mx-auto px-8 md:px-12 lg:px-20 text-center">
          <h2
            className="text-3xl md:text-[44px] font-light text-[#071D35] leading-[1.1] mb-5"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            Ready to explore a partnership?
          </h2>
          <p className="text-[#6B7280] text-base mb-8 max-w-md mx-auto">
            {"Let's discuss how Nivara can create value for you."}
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-[#071D35] text-white text-[11px] tracking-[0.2em] font-medium px-10 py-4 transition-all duration-200 hover:bg-[#C99A3D] hover:text-[#041426] hover:-translate-y-0.5"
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
