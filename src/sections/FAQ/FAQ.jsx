import { useRef, useState } from 'react'
import { Plus } from 'lucide-react'
import { gsap, useGSAP } from '../../components/gsapConfig'

const FAQS = [
  {
    q: 'How is ApnaCart priced?',
    a: 'ApnaCart follows a simple and transparent pricing model with a one-time setup fee and a small fee per order. Contact us for pricing based on your business requirements and scale.',
  },
  {
    q: 'What does implementation involve?',
    a: 'We handle the complete setup, including store configuration, product/catalog setup, branding, delivery settings, payment integration, and deployment. Our team works with you to get everything ready for launch.',
  },
  {
    q: 'What kind of support do you provide?',
    a: 'We provide ongoing technical support to help you manage and operate your platform smoothly. Support includes issue resolution, system assistance, updates, and guidance whenever required.',
  },
  {
    q: 'Can ApnaCart be customized for my business?',
    a: 'Yes. ApnaCart can be customized based on your business requirements, including branding, features, workflows, delivery operations, and integrations.',
  },
  {
    q: 'Do you train our staff?',
    a: 'Yes. We provide basic training and guidance to help your team understand the admin panel, order management, products, customers, and other key features.',
  },
  {
    q: 'Is there a mobile app?',
    a: 'Yes. ApnaCart supports a mobile-first shopping experience, and mobile applications can be provided based on your business requirements.',
  },
  {
    q: 'How does delivery tracking work?',
    a: 'Customers can track their order status from placement to delivery. Depending on the delivery setup, real-time delivery tracking and delivery-partner integration can also be enabled.',
  },
  {
    q: 'Who owns my business data?',
    a: 'You own your business data. ApnaCart provides the technology platform to manage your operations, while your customer, product, order, and business data remains yours.',
  },
  {
    q: 'How quickly can I go live?',
    a: 'The timeline depends on your requirements, catalog size, integrations, and customization. For a standard setup, we can typically get your platform ready for launch within a few days to a couple of weeks.',
  },
  {
    q: 'Will ApnaCart scale as I grow?',
    a: 'Yes. ApnaCart is designed to support businesses as they grow—from a local store to multiple stores, larger product catalogs, more orders, delivery partners, and additional business locations.',
  },
]

function FaqItem({ item, index, isOpen, onToggle, itemRef }) {
  const bodyRef = useRef(null)
  const iconRef = useRef(null)

  useGSAP(
    () => {
      const body = bodyRef.current
      if (!body) return
      if (isOpen) {
        gsap.to(body, { height: 'auto', duration: 0.5, ease: 'power2.inOut', overwrite: 'auto' })
        gsap.to(body, { autoAlpha: 1, duration: 0.4, delay: 0.08, overwrite: 'auto' })
        gsap.to(iconRef.current, { rotation: 45, duration: 0.4, ease: 'power2.out', overwrite: 'auto' })
      } else {
        gsap.to(body, { height: 0, autoAlpha: 0, duration: 0.45, ease: 'power2.inOut', overwrite: 'auto' })
        gsap.to(iconRef.current, { rotation: 0, duration: 0.4, ease: 'power2.out', overwrite: 'auto' })
      }
    },
    { dependencies: [isOpen] },
  )

  return (
    <li ref={itemRef} className="border-b border-white/[0.07]">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`faq-body-${index}`}
        className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors duration-300 hover:text-[#ffffff] sm:py-7"
      >
        <span className="font-sans text-[clamp(0.98rem,1.5vw,1.15rem)] font-light tracking-[-0.015em] text-[#e8eaee]">
          {item.q}
        </span>
        <span
          ref={iconRef}
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/15 text-[#9aa1ab]"
        >
          <Plus size={14} strokeWidth={1.8} aria-hidden />
        </span>
      </button>
      <div id={`faq-body-${index}`} ref={bodyRef} className="h-0 overflow-hidden opacity-0">
        <p className="max-w-[62ch] pb-7 font-sans text-[0.92rem] leading-relaxed text-[#a0a6b0]">
          {item.a}
        </p>
      </div>
    </li>
  )
}

export default function FAQ() {
  const sectionRef = useRef(null)
  const headlineRef = useRef(null)
  const itemRefs = useRef([])
  const [openIndex, setOpenIndex] = useState(-1)

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      gsap.fromTo(
        headlineRef.current,
        { autoAlpha: 0, y: 28 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 76%', once: true },
        },
      )
      gsap.fromTo(
        itemRefs.current.filter(Boolean),
        { autoAlpha: 0, y: 20 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.07,
          ease: 'power2.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 64%', once: true },
        },
      )
    },
    { scope: sectionRef },
  )

  return (
    <section
      ref={sectionRef}
      aria-labelledby="faq-headline"
      className="relative overflow-hidden px-5 py-[clamp(5rem,12vh,8rem)] sm:px-8 lg:px-12"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,#0a0a0a_0%,#070707_100%)]" />

      <h2
        id="faq-headline"
        ref={headlineRef}
        className="mx-auto mb-12 max-w-[16ch] text-center font-sans text-[clamp(2rem,4.6vw,3.9rem)] font-light leading-[1.06] tracking-[-0.045em] text-[#f8f8f8] md:mb-16"
      >
        Frequently Asked Questions
      </h2>

      <ul className="mx-auto w-full max-w-[46rem] border-t border-white/[0.07]">
        {FAQS.map((item, i) => (
          <FaqItem
            key={item.q}
            item={item}
            index={i}
            isOpen={openIndex === i}
            onToggle={() => setOpenIndex((cur) => (cur === i ? -1 : i))}
            itemRef={(el) => {
              itemRefs.current[i] = el
            }}
          />
        ))}
      </ul>
    </section>
  )
}
