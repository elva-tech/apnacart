import { cn } from '../cn'

export default function OutcomeCard({ title, icon: Icon, className = '', cardRef }) {
  return (
    <article
      ref={cardRef}
      className={cn(
        'relative flex h-full flex-col items-center gap-2.5 rounded-xl border border-white/[0.1] bg-white/[0.03] px-3.5 py-5 text-center',
        className,
      )}
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-white/[0.06] text-[#ececec]">
        <Icon size={17} strokeWidth={1.4} aria-hidden />
      </span>
      <h3 className="font-sans text-[0.8rem] font-medium leading-snug tracking-[-0.02em] text-[#f2f2f2] sm:text-[0.88rem]">
        {title}
      </h3>
    </article>
  )
}
