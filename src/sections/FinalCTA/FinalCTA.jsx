import { useRef } from 'react'
import { Phone, Mail, MessageCircle } from 'lucide-react'
import { gsap, useGSAP } from '../../components/gsapConfig'
import { useBookDemoForm } from '../../hooks/useBookDemoForm'

const PHONE = '+91 98765 43210'
const EMAIL = 'hello@apnacart.in'
const WHATSAPP_URL = 'https://wa.me/919876543210'

const BUSINESS_TYPES = [
  'Grocery Store',
  'Supermarket',
  'Organic Store',
  'Bakery',
  'Pharmacy',
  'Pet Store',
  'Other',
]
const ORDER_RANGES = ['Under 500', '500 – 2,000', '2,000 – 10,000', '10,000+']

const inputClass =
  'w-full rounded-lg border border-white/[0.1] bg-white/[0.03] px-4 py-3 font-sans text-[0.9rem] text-[#e8eaee] placeholder:text-[#5b626d] outline-none transition-colors duration-300 focus:border-white/30'

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block font-sans text-[0.68rem] font-medium uppercase tracking-[0.18em] text-[#78808c]">
        {label}
      </span>
      {children}
      {error && <span className="mt-1.5 block font-sans text-[0.72rem] text-[#e08a8a]">{error}</span>}
    </label>
  )
}

export default function FinalCTA() {
  const sectionRef = useRef(null)
  const ctaRef = useRef(null)
  const contactRef = useRef(null)
  const { values, errors, status, setField, handleSubmit, reset } = useBookDemoForm()

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      gsap.fromTo(
        ctaRef.current,
        { autoAlpha: 0, y: 30 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 72%', once: true },
        },
      )
      gsap.fromTo(
        contactRef.current,
        { autoAlpha: 0, y: 26 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: contactRef.current, start: 'top 82%', once: true },
        },
      )
    },
    { scope: sectionRef },
  )

  const set = (name) => (e) => setField(name, e.target.value)

  return (
    <section
      ref={sectionRef}
      aria-labelledby="final-cta-headline"
      className="relative overflow-hidden px-5 py-[clamp(5rem,14vh,9rem)] sm:px-8 lg:px-12"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_50%_40%_at_50%_28%,rgba(255,255,255,0.05),transparent_65%),linear-gradient(180deg,#070707_0%,#050505_100%)]" />

      {/* Section 12 — Final CTA */}
      <div ref={ctaRef} className="mx-auto mb-20 max-w-[44rem] text-center md:mb-28">
        <h2
          id="final-cta-headline"
          className="mx-auto max-w-[16ch] font-sans text-[clamp(2.4rem,5.6vw,4.6rem)] font-light leading-[1.04] tracking-[-0.045em] text-[#f8f8f8]"
        >
          Ready To Digitize Your Store?
        </h2>
        <p className="mx-auto mt-6 max-w-[42ch] font-sans text-[clamp(0.98rem,1.4vw,1.12rem)] leading-relaxed text-[#a0a6b0]">
          Book a personalized demo and see how ApnaCart can transform your business.
        </p>
        <a
          href="#book-demo"
          className="mt-10 inline-block rounded-full bg-[#f8f8f8] px-9 py-4 font-sans text-[0.95rem] font-medium tracking-[-0.01em] text-[#0a0a0a] shadow-[0_0_40px_rgba(255,255,255,0.15)] transition-transform duration-300 hover:scale-[1.03]"
        >
          Book Demo
        </a>
      </div>

      {/* Contact */}
      <div ref={contactRef} id="book-demo" className="mx-auto grid w-full max-w-[64rem] gap-14 scroll-mt-24 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
        <div>
          <p className="mb-6 font-sans text-[0.68rem] font-medium uppercase tracking-[0.3em] text-[#6b7280]">
            Contact
          </p>
          <ul className="space-y-5">
            <li>
              <a
                href={`tel:${PHONE.replace(/\s/g, '')}`}
                className="group flex items-center gap-3.5 font-sans text-[0.95rem] text-[#c9cdd4] transition-colors duration-300 hover:text-white"
              >
                <Phone size={16} strokeWidth={1.6} className="text-[#78808c]" aria-hidden />
                {PHONE}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${EMAIL}`}
                className="group flex items-center gap-3.5 font-sans text-[0.95rem] text-[#c9cdd4] transition-colors duration-300 hover:text-white"
              >
                <Mail size={16} strokeWidth={1.6} className="text-[#78808c]" aria-hidden />
                {EMAIL}
              </a>
            </li>
          </ul>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2.5 rounded-full border border-white/[0.14] px-6 py-3 font-sans text-[0.85rem] text-[#e8eaee] transition-colors duration-300 hover:border-white/35 hover:bg-white/[0.04]"
          >
            <MessageCircle size={15} strokeWidth={1.7} aria-hidden />
            Chat on WhatsApp
          </a>
        </div>

        {/* Book Demo Form */}
        <div>
          {status === 'success' ? (
            <div className="rounded-xl border border-white/[0.1] bg-white/[0.03] px-8 py-12 text-center">
              <p className="font-sans text-[1.25rem] font-light tracking-[-0.02em] text-[#f8f8f8]">
                Demo request received.
              </p>
              <p className="mt-3 font-sans text-[0.9rem] leading-relaxed text-[#a0a6b0]">
                Our team will reach out within one business day to schedule your personalized demo.
              </p>
              <button
                type="button"
                onClick={reset}
                className="mt-6 font-sans text-[0.78rem] tracking-[0.06em] text-[#8a8a8a] underline decoration-white/20 underline-offset-4 transition-colors duration-300 hover:text-white"
              >
                Submit another request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
              <Field label="Name *" error={errors.name}>
                <input className={inputClass} value={values.name} onChange={set('name')} autoComplete="name" />
              </Field>
              <Field label="Business Name *" error={errors.businessName}>
                <input className={inputClass} value={values.businessName} onChange={set('businessName')} autoComplete="organization" />
              </Field>
              <Field label="Phone Number *" error={errors.phone}>
                <input className={inputClass} type="tel" value={values.phone} onChange={set('phone')} autoComplete="tel" />
              </Field>
              <Field label="Email Address *" error={errors.email}>
                <input className={inputClass} type="email" value={values.email} onChange={set('email')} autoComplete="email" />
              </Field>
              <Field label="Business Type *" error={errors.businessType}>
                <select
                  className={`${inputClass} appearance-none ${values.businessType ? '' : 'text-[#5b626d]'}`}
                  value={values.businessType}
                  onChange={set('businessType')}
                >
                  <option value="" disabled>
                    Select type
                  </option>
                  {BUSINESS_TYPES.map((t) => (
                    <option key={t} value={t} className="bg-[#0a0a0a]">
                      {t}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Monthly Orders *" error={errors.monthlyOrders}>
                <select
                  className={`${inputClass} appearance-none ${values.monthlyOrders ? '' : 'text-[#5b626d]'}`}
                  value={values.monthlyOrders}
                  onChange={set('monthlyOrders')}
                >
                  <option value="" disabled>
                    Select range
                  </option>
                  {ORDER_RANGES.map((r) => (
                    <option key={r} value={r} className="bg-[#0a0a0a]">
                      {r}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="City (Optional)">
                <input className={inputClass} value={values.city} onChange={set('city')} autoComplete="address-level2" />
              </Field>
              <div className="sm:col-span-2">
                <Field label="Additional Requirements (Optional)">
                  <textarea rows={3} className={`${inputClass} resize-none`} value={values.requirements} onChange={set('requirements')} />
                </Field>
              </div>

              {status === 'error' && (
                <p className="font-sans text-[0.8rem] text-[#e08a8a] sm:col-span-2">
                  Something went wrong while sending your request. Please try again.
                </p>
              )}

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full rounded-full bg-[#f8f8f8] px-8 py-4 font-sans text-[0.95rem] font-medium tracking-[-0.01em] text-[#0a0a0a] transition-all duration-300 hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100 sm:w-auto"
                >
                  {status === 'sending' ? 'Sending…' : 'Book Demo'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
