import { useEffect, useState } from 'react'
import BrandLogo from './BrandLogo'
import { ArrowRightIcon, CloseIcon, MenuIcon } from './icons'

const NAV = [
  { label: 'Ask', href: '#ask' },
  { label: 'Compare', href: '#compare' },
  { label: 'Activity Scores', href: '#activities' },
  { label: 'Business', href: '#business' },
  { label: 'Reports', href: '#reports' },
  { label: 'Pricing', href: '#pricing' },
]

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
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-midnight-950/75 backdrop-blur-xl shadow-[0_10px_40px_-24px_rgba(0,0,0,0.9)]'
          : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <BrandLogo />

        <nav className="hidden items-center gap-0.5 lg:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-mist-200 transition hover:bg-white/[0.06] hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <button onClick={onEarlyAccess} className="btn-ghost px-4 py-2 text-sm">
            Early access
          </button>
          <button onClick={onTryFree} className="btn-primary px-4 py-2 text-sm">
            Try It Free
            <ArrowRightIcon className="text-base" />
          </button>
        </div>

        <button
          className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-xl text-white lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-midnight-950/97 px-4 pb-5 pt-2 backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-sm font-medium text-mist-100 hover:bg-white/[0.06]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-3 flex flex-col gap-2">
            <button onClick={() => { setOpen(false); onEarlyAccess?.() }} className="btn-ghost w-full">Early access</button>
            <button onClick={() => { setOpen(false); onTryFree?.() }} className="btn-primary w-full">Try It Free</button>
          </div>
        </div>
      )}
    </header>
  )
}
