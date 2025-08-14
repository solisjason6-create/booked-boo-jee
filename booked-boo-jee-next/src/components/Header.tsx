import Link from 'next/link'
import { useState } from 'react'

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-[#f2e6df]">
      <div className="container h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 font-bold text-[var(--rose)]">
          <img src="/assets/logo.png" className="w-9 h-9 rounded-full" alt="logo"/>
          <span>BOOKED & BOO‑Jee</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-[#6b5c57] font-semibold">
          <Link href="#newsletter">Newsletter</Link>
          <Link href="#events">Events</Link>
          <Link href="#bom">Book of the Month</Link>
          <Link href="#contact">Contact</Link>
          <Link href="#subscribe" className="btn btn-primary">Join the Club</Link>
        </nav>
        <button onClick={()=>setOpen(!open)} className="md:hidden w-10 h-10 rounded-lg border border-[#efdcd4] bg-white">☰</button>
      </div>
      {open && (
        <div className="md:hidden border-t border-[#f2e6df] bg-white">
          <div className="container py-2 font-semibold text-[#6b5c57]">
            <a href="#newsletter" className="block py-2">Newsletter</a>
            <a href="#events" className="block py-2">Events</a>
            <a href="#bom" className="block py-2">Book of the Month</a>
            <a href="#contact" className="block py-2">Contact</a>
            <a href="#subscribe" className="block py-2">Join the Club</a>
          </div>
        </div>
      )}
    </header>
  )
}
