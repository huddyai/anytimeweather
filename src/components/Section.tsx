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
  const alignCls = align === 'center' ? 'mx-auto text-center' : 'text-left'
  return (
    <section id={id} className={`mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 ${className}`}>
      {(eyebrow || title || subtitle) && (
        <div className={`max-w-2xl ${alignCls}`}>
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          {title && <h2 className="section-title mt-4">{title}</h2>}
          {subtitle && <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">{subtitle}</p>}
        </div>
      )}
      <div className={title || eyebrow ? 'mt-12' : ''}>{children}</div>
    </section>
  )
}
