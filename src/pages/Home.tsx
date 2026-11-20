import { Link } from 'react-router';
import { useScrollReveal } from '../hooks/useScrollReveal';

function RevealSection({
  children,
  className = '',
  delay = '',
}: {
  children: React.ReactNode;
  className?: string;
  delay?: string;
}) {
  const { ref, visible } = useScrollReveal();
  return (
    <div ref={ref} className={`reveal ${delay} ${visible ? 'visible' : ''} ${className}`}>
      {children}
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative mt-[72px] min-h-[calc(100dvh-72px)] flex items-center py-12 md:py-16 bg-[#041426] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/home-hero-cityscape.png"
            alt="Premium urban skyline"
            className="w-full h-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#041426]/90 via-[#041426]/60 to-[#041426]/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#041426]/60 via-transparent to-transparent" />
        </div>

        <div className="relative max-w-[1280px] mx-auto px-8 md:px-12 lg:px-20 w-full">
          <div className="max-w-2xl">
            <p className="text-[#C99A3D] text-[11px] tracking-[0.4em] font-medium mb-6 gold-line">
              BUILDING TOMORROW,
            </p>
            <h1
              className="text-5xl md:text-6xl lg:text-[80px] font-light text-white leading-[1.02] tracking-[-0.02em] mb-6"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              TOGETHER.
              <br />
              <span className="text-[#C99A3D]">STRATEGICALLY.</span>
            </h1>
            <p className="text-white/60 text-base md:text-lg font-light leading-relaxed mb-10 max-w-lg">
              Nivara partners in land, infrastructure and mobility to build enduring value and shape the future of real estate.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 bg-[#C99A3D] text-[#041426] text-[11px] tracking-[0.2em] font-semibold px-8 py-4 transition-all duration-200 hover:bg-[#E0B65C] hover:-translate-y-0.5"
              >
                EXPLORE OPPORTUNITIES
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center justify-center gap-2 border border-white/40 text-white text-[11px] tracking-[0.2em] font-medium px-8 py-4 transition-all duration-200 hover:border-[#C99A3D] hover:text-[#C99A3D] hover:-translate-y-0.5"
              >
                ABOUT NIVARA
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* STRATEGIC LAND SOLUTIONS */}
      <section className="bg-[#F7F4EE] py-24 md:py-32 overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-8 md:px-12 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            {/* Text */}
            <RevealSection>
              <p className="text-[#C99A3D] text-[10px] tracking-[0.35em] font-medium mb-5 gold-line">
                OUR APPROACH
              </p>
              <h2
                className="text-4xl md:text-[52px] lg:text-[58px] font-light text-[#071D35] leading-[1.05] tracking-[-0.02em] mb-7"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                STRATEGIC
                <br />
                LAND SOLUTIONS
              </h2>
              <p className="text-[#6B7280] text-[15px] md:text-base leading-[1.8] mb-10 max-w-md">
                We unlock the potential of land through insight, partnerships and execution — delivering long-term value across real estate and infrastructure.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-[#071D35] text-[11px] tracking-[0.2em] font-medium border-b border-[#C99A3D] pb-1 hover:text-[#C99A3D] transition-colors duration-200"
              >
                LEARN MORE
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </RevealSection>

            {/* Image */}
            <RevealSection delay="reveal-delay-2" className="relative">
              <div className="relative overflow-hidden bg-[#071D35] aspect-[4/3] lg:aspect-[3/2]">
                <img
                  src="/home-strategic-land.png"
                  alt="Strategic commercial real estate"
                  className="w-full h-full object-cover opacity-85 hover:scale-[1.02] transition-transform duration-700"
                />
              </div>
              {/* Gold accent line */}
              <div className="absolute -bottom-4 -left-4 w-24 h-1 bg-[#C99A3D] hidden lg:block" />
            </RevealSection>
          </div>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="bg-[#071D35] py-24 md:py-32 overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-8 md:px-12 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            {/* Image — left on desktop */}
            <RevealSection className="order-2 lg:order-1">
              <div className="relative overflow-hidden bg-[#041426] aspect-[4/3] lg:aspect-[3/2]">
                <img
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=900&h=700&fit=crop&auto=format"
                  alt="Infrastructure and development"
                  className="w-full h-full object-cover opacity-75 hover:scale-[1.02] transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#041426]/40 to-transparent" />
              </div>
            </RevealSection>

            {/* Text — right on desktop */}
            <RevealSection delay="reveal-delay-2" className="order-1 lg:order-2">
              <p className="text-[#C99A3D] text-[10px] tracking-[0.35em] font-medium mb-5 gold-line">
                WHAT WE DO
              </p>
              <h2
                className="text-4xl md:text-[52px] lg:text-[56px] font-light text-white leading-[1.05] tracking-[-0.02em] mb-7"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                END-TO-END SOLUTIONS
                <br />
                FOR LASTING IMPACT.
              </h2>
              <p className="text-white/55 text-[15px] md:text-base leading-[1.8] mb-10 max-w-md">
                From land aggregation to mobility infrastructure, our partnerships and integrated capabilities drive sustainable growth.
              </p>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 border border-[#C99A3D]/60 text-[#C99A3D] text-[11px] tracking-[0.2em] font-medium px-8 py-4 transition-all duration-200 hover:bg-[#C99A3D] hover:text-[#041426] hover:-translate-y-0.5"
              >
                VIEW ALL SERVICES
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#F7F4EE] py-28 md:py-40 border-t border-[#071D35]/8">
        <RevealSection className="max-w-[1280px] mx-auto px-8 md:px-12 lg:px-20 text-center">
          <p className="text-[#C99A3D] text-[10px] tracking-[0.35em] font-medium mb-6">
            GET IN TOUCH
          </p>
          <h2
            className="text-4xl md:text-[52px] lg:text-[58px] font-light text-[#071D35] leading-[1.08] tracking-[-0.02em] mb-5 max-w-3xl mx-auto"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            HAVE LAND OR A BUSINESS OPPORTUNITY?
          </h2>
          <p className="text-[#6B7280] text-base mb-12 max-w-sm mx-auto">
            {"Let's build something great together."}
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-[#071D35] text-white text-[11px] tracking-[0.2em] font-medium px-10 py-4 transition-all duration-200 hover:bg-[#C99A3D] hover:text-[#041426] hover:-translate-y-0.5"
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
