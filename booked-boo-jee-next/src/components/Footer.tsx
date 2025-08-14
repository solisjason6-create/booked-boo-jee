export default function Footer() {
  return (
    <footer className="border-t border-[#f2e6df] py-10 bg-white">
      <div className="container flex flex-wrap items-center justify-between gap-3">
        <p>© {new Date().getFullYear()} Booked & BOO‑Jee. All rights reserved.</p>
        <p>Designed with ☕ & 📚</p>
      </div>
    </footer>
  )
}
