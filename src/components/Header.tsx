import { useEffect, useState } from 'react'

const NAV = [
  { label: 'Ask Weather', href: '#ask' },
  { label: 'Activity Scores', href: '#activities' },
  { label: 'Business', href: '#business' },
  { label: 'Reports', href: '#reports' },
  { label: 'Early Access', href: '#early-access' },
]

export function Logo({ className = '' }: { className?: string }) {
  return (
    <a href="#top" className={`flex items-center gap-2.5 ${className}`}>
      <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-sky2-500 shadow-glow-sm">
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="none">
          <circle cx="9" cy="9" r="3.2" fill="currentColor" opacity="0.95" />
          <path d="M11 18a3.6 3.6 0 0 1 .3-7.2A4.8 4.8 0 0 1 20 12.8 3.3 3.3 0 0 1 18.6 19H11a.5.5 0 0 1 0-1Z" fill="currentColor" />
        </svg>
      </span>
      <span className="text-lg font-extrabold tracking-tight text-white">
        Anytime<span className="text-brand-300">Weather</span>
      </span>
    </a>
  )
}

interface HeaderProps {
  onEarlyAccess?: () => void
  onTryFree?: () => void
}

export default function Header({ onEarlyAccess, onTryFree }: HeaderProps) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all ${
        scrolled ? 'border-b border-white/8 bg-ink-950/70 backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/[0.06] hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <button onClick={onTryFree} className="btn-ghost px-4 py-2 text-sm">Try It Free</button>
          <button onClick={onEarlyAccess} className="btn-primary px-4 py-2 text-sm">Join Early Access</button>
        </div>

        <button
          className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <div className="space-y-1.5">
            <span className={`block h-0.5 w-5 bg-white transition ${open ? 'translate-y-2 rotate-45' : ''}`} />
            <span className={`block h-0.5 w-5 bg-white transition ${open ? 'opacity-0' : ''}`} />
            <span className={`block h-0.5 w-5 bg-white transition ${open ? '-translate-y-2 -rotate-45' : ''}`} />
          </div>
        </button>
      </div>

      {open && (
        <div className="border-t border-white/8 bg-ink-950/95 px-4 pb-5 pt-2 backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-sm font-medium text-slate-200 hover:bg-white/[0.06]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-3 flex flex-col gap-2">
            <button onClick={() => { setOpen(false); onTryFree?.() }} className="btn-ghost w-full">Try It Free</button>
            <button onClick={() => { setOpen(false); onEarlyAccess?.() }} className="btn-primary w-full">Join Early Access</button>
          </div>
        </div>
      )}
    </header>
  )
}
