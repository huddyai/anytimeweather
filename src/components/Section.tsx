import type { ReactNode } from 'react'

interface SectionProps {
  id?: string
  eyebrow?: string
  title?: ReactNode
  subtitle?: ReactNode
  children: ReactNode
  className?: string
  align?: 'center' | 'left'
}

/** Consistent section shell: anchor, optional eyebrow/title/subtitle, content. */
export default function Section({ id, eyebrow, title, subtitle, children, className = '', align = 'center' }: SectionProps) {
  const center = align === 'center'
  return (
    <section id={id} className={`mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24 ${className}`}>
      {(eyebrow || title || subtitle) && (
        <div className={`max-w-2xl ${center ? 'mx-auto text-center' : 'text-left'}`}>
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          {title && <h2 className="section-title mt-4 text-balance">{title}</h2>}
          {center && title && (
            <span className="mx-auto mt-5 block h-px w-24 bg-gradient-to-r from-transparent via-sky-400/50 to-transparent" />
          )}
          {subtitle && <p className="mt-4 text-base leading-relaxed text-mist-200 sm:text-[1.05rem]">{subtitle}</p>}
        </div>
      )}
      <div className={title || eyebrow ? 'mt-12' : ''}>{children}</div>
    </section>
  )
}
