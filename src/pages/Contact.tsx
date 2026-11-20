import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

function RevealSection({ children, className = '', delay = '' }: { children: React.ReactNode; className?: string; delay?: string }) {
  const { ref, visible } = useScrollReveal();
  return (
    <div ref={ref} className={`reveal ${delay} ${visible ? 'visible' : ''} ${className}`}>
      {children}
    </div>
  );
}

type FieldState = 'default' | 'filled' | 'error';

interface FormData {
  name: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
}

const interests = [
  'Land Aggregation',
  'Land Subleasing',
  'Joint Venture',
  'Construction',
  'EV Charging',
  'Battery Swapping',
  'Other',
];

function FormField({
  label,
  id,
  type = 'text',
  value,
  onChange,
  error,
  required,
  placeholder,
}: {
  label: string;
  id: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  required?: boolean;
  placeholder?: string;
}) {
  const [focused, setFocused] = useState(false);
  const state: FieldState = error ? 'error' : value ? 'filled' : 'default';

  const borderClass = state === 'error'
    ? 'border-red-400'
    : focused
      ? 'border-[#C99A3D]'
      : state === 'filled'
        ? 'border-[#071D35]/30'
        : 'border-[#071D35]/15';

  return (
    <div>
      <label
        htmlFor={id}
        className={`block text-[10px] tracking-[0.2em] font-medium mb-2 ${
          state === 'error' ? 'text-red-500' : focused || state === 'filled' ? 'text-[#071D35]' : 'text-[#6B7280]'
        }`}
      >
        {label}{required && <span className="text-[#C99A3D] ml-0.5">*</span>}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        placeholder={placeholder}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full bg-white border ${borderClass} px-4 py-3.5 text-[#222222] text-[14px] placeholder:text-[#6B7280]/50 outline-none transition-all duration-200 focus:bg-[#FCFBF8]`}
      />
      {error && <p className="mt-1.5 text-[11px] text-red-500">{error}</p>}
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    interest: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const setField = (key: keyof FormData) => (value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: '' }));
  };

  const validate = () => {
    const e: Partial<FormData> = {};
    if (!form.name.trim()) e.name = 'Please enter your full name.';
    if (!form.email.trim()) {
      e.email = 'Please enter your email address.';
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      e.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim()) e.message = 'Please enter a message.';
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setSubmitted(true);
  };

  const selectBorder = focused === 'interest'
    ? 'border-[#C99A3D]'
    : form.interest
      ? 'border-[#071D35]/30'
      : 'border-[#071D35]/15';

  return (
    <>
      {/* HERO */}
      <section className="relative mt-[72px] min-h-[calc(100dvh-72px)] flex items-center py-12 md:py-16 bg-[#041426] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&h=800&fit=crop&auto=format"
            alt="Premium commercial building"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#041426]/90 via-[#041426]/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#041426]/70 to-transparent" />
        </div>
        <div className="relative max-w-[1280px] mx-auto px-8 md:px-12 lg:px-20 w-full">
          <p className="text-[#C99A3D] text-[10px] tracking-[0.35em] font-medium mb-4 gold-line">
            PARTNER WITH US
          </p>
          <h1
            className="text-4xl md:text-5xl lg:text-[58px] font-light text-white leading-[1.08] tracking-[-0.01em] mb-5 max-w-2xl"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            {"Let's build something valuable together."}
          </h1>
          <p className="text-white/55 text-base max-w-lg leading-relaxed">
            Have land, a property opportunity or a business requirement? Start a conversation with Nivara.
          </p>
        </div>
      </section>

      {/* CONTACT BODY */}
      <section className="bg-[#F7F4EE] py-24 md:py-32">
        <div className="max-w-[1280px] mx-auto px-8 md:px-12 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 lg:gap-24">
            {/* Contact Info */}
            <RevealSection className="lg:col-span-2">
              <h2
                className="text-2xl md:text-3xl font-light text-[#071D35] leading-[1.2] mb-8"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                Partner With Us
              </h2>

              <div className="space-y-7">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 border border-[#C99A3D]/40 flex items-center justify-center shrink-0">
                    <svg className="w-4.5 h-4.5 text-[#C99A3D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[10px] tracking-[0.2em] text-[#6B7280] font-medium mb-1">PHONE</p>
                    <p className="text-[#222222] text-sm">+91 00000 00000</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 border border-[#C99A3D]/40 flex items-center justify-center shrink-0">
                    <svg className="w-4.5 h-4.5 text-[#C99A3D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[10px] tracking-[0.2em] text-[#6B7280] font-medium mb-1">EMAIL</p>
                    <p className="text-[#222222] text-sm">info@nivaralandventures.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 border border-[#C99A3D]/40 flex items-center justify-center shrink-0">
                    <svg className="w-4.5 h-4.5 text-[#C99A3D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[10px] tracking-[0.2em] text-[#6B7280] font-medium mb-1">LOCATION</p>
                    <p className="text-[#222222] text-sm">Bengaluru, Karnataka, India</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 p-8 bg-[#071D35]">
                <p
                  className="text-[#C99A3D] text-[10px] tracking-[0.2em] font-medium mb-3"
                >
                  OFFICE HOURS
                </p>
                <div className="w-6 h-px bg-[#C99A3D] mb-4" />
                <p className="text-white/60 text-sm leading-relaxed">
                  Monday – Saturday
                  <br />
                  9:00 AM – 6:00 PM IST
                </p>
              </div>
            </RevealSection>

            {/* Contact Form */}
            <RevealSection className="lg:col-span-3 reveal-delay-2">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <div className="w-14 h-14 border border-[#C99A3D] flex items-center justify-center mb-6">
                    <svg className="w-6 h-6 text-[#C99A3D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  </div>
                  <h3
                    className="text-2xl font-light text-[#071D35] mb-3"
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    Enquiry Received
                  </h3>
                  <p className="text-[#6B7280] text-sm max-w-sm">
                    Thank you for reaching out. The Nivara team will be in touch with you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <FormField
                      label="FULL NAME"
                      id="name"
                      value={form.name}
                      onChange={setField('name')}
                      error={errors.name}
                      required
                      placeholder="Your full name"
                    />
                    <FormField
                      label="EMAIL ADDRESS"
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={setField('email')}
                      error={errors.email}
                      required
                      placeholder="your@email.com"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <FormField
                      label="PHONE NUMBER"
                      id="phone"
                      type="tel"
                      value={form.phone}
                      onChange={setField('phone')}
                      placeholder="+91 00000 00000"
                    />

                    {/* Dropdown */}
                    <div>
                      <label
                        htmlFor="interest"
                        className={`block text-[10px] tracking-[0.2em] font-medium mb-2 ${
                          focused === 'interest' || form.interest ? 'text-[#071D35]' : 'text-[#6B7280]'
                        }`}
                      >
                        {"I'M INTERESTED IN"}
                      </label>
                      <div className="relative">
                        <select
                          id="interest"
                          value={form.interest}
                          onFocus={() => setFocused('interest')}
                          onBlur={() => setFocused(null)}
                          onChange={(e) => setField('interest')(e.target.value)}
                          className={`w-full bg-white border ${selectBorder} px-4 py-3.5 text-[14px] text-[#222222] outline-none appearance-none transition-all duration-200 cursor-pointer focus:bg-[#FCFBF8] ${!form.interest ? 'text-[#6B7280]/60' : ''}`}
                        >
                          <option value="" disabled>Select a service</option>
                          {interests.map((opt) => (
                            <option key={opt} value={opt}>{opt}</option>
                          ))}
                        </select>
                        <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2">
                          <svg className="w-4 h-4 text-[#6B7280]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="message"
                      className={`block text-[10px] tracking-[0.2em] font-medium mb-2 ${
                        errors.message ? 'text-red-500' : focused === 'message' || form.message ? 'text-[#071D35]' : 'text-[#6B7280]'
                      }`}
                    >
                      MESSAGE<span className="text-[#C99A3D] ml-0.5">*</span>
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      value={form.message}
                      placeholder="Tell us about your land, business requirement or opportunity..."
                      onFocus={() => setFocused('message')}
                      onBlur={() => setFocused(null)}
                      onChange={(e) => setField('message')(e.target.value)}
                      className={`w-full bg-white border ${
                        errors.message
                          ? 'border-red-400'
                          : focused === 'message'
                            ? 'border-[#C99A3D]'
                            : form.message
                              ? 'border-[#071D35]/30'
                              : 'border-[#071D35]/15'
                      } px-4 py-3.5 text-[#222222] text-[14px] placeholder:text-[#6B7280]/50 outline-none transition-all duration-200 focus:bg-[#FCFBF8] resize-none`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-[11px] text-red-500">{errors.message}</p>
                    )}
                  </div>

                  <div>
                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#071D35] text-white text-[11px] tracking-[0.2em] font-medium px-10 py-4 transition-all duration-200 hover:bg-[#C99A3D] hover:text-[#041426] hover:-translate-y-0.5"
                    >
                      SEND ENQUIRY
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </button>
                  </div>
                </form>
              )}
            </RevealSection>
          </div>
        </div>
      </section>
    </>
  );
}
