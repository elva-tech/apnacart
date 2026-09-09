import { useRef } from 'react'
import { gsap, useGSAP } from '../../components/gsapConfig'

export default function AboutElva() {
  const sectionRef = useRef(null)
  const contentRef = useRef(null)

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      gsap.fromTo(
        contentRef.current,
        { autoAlpha: 0, y: 24 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 85%', once: true },
        },
      )
    },
    { scope: sectionRef },
  )

  return (
    <section
      ref={sectionRef}
      aria-labelledby="about-elva-heading"
      className="relative flex min-h-[18vh] items-center justify-center overflow-hidden bg-[#0a0a0a] px-5 py-[clamp(3.5rem,8vh,5.5rem)] sm:px-8"
    >
      <div ref={contentRef} className="mx-auto max-w-[46rem] text-center">
        <h2
          id="about-elva-heading"
          className="mb-5 font-sans text-[0.68rem] font-medium uppercase tracking-[0.3em] text-[#6b7280]"
        >
          About ELVA
        </h2>
        <p className="font-sans text-[clamp(1.15rem,2.2vw,1.7rem)] font-light leading-[1.5] tracking-[-0.02em] text-[#dcdfe4]">
          ELVA Technologies builds enterprise-grade business management software designed to help
          businesses operate smarter and grow faster.
        </p>
        <a
          href="https://www.elvatech.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 inline-block font-sans text-[0.78rem] tracking-[0.08em] text-[#8a8a8a] underline decoration-white/20 underline-offset-4 transition-colors duration-300 hover:text-[#f8f8f8]"
        >
          Learn more about ELVA
        </a>
      </div>
    </section>
  )
}
