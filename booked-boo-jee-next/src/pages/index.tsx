import Layout from '@/components/Layout'

export default function Home(){
  return (
    <Layout>
      {/* Hero */}
      <section className="py-14 bg-gradient-to-b from-[var(--paper)] to-transparent border-b border-[#f3e8e3]">
        <div className="container grid md:grid-cols-2 gap-9 items-center">
          <div>
            <h1 className="h1">Welcome, Book Besties</h1>
            <p className="text-lg text-[#6f6762] max-w-prose">Monthly newsletters, our Book of the Month picks, author spotlights, and cozy community vibes from the <strong>Booked & BOO‑Jee</strong> crew. Inclusive, uplifting, and delightfully bookish.</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a className="btn btn-primary" href="#subscribe">Subscribe to Newsletter</a>
              <a className="btn" href="https://discord.com" target="_blank" rel="noreferrer">Join on Discord</a>
              <a className="btn" href="https://instagram.com" target="_blank" rel="noreferrer">Follow on Instagram</a>
            </div>
          </div>
          <div className="card p-3">
            <div className="w-full aspect-[4/3] rounded-xl bg-[url('/assets/hero.png')] bg-cover bg-center" aria-hidden />
            <p className="mt-2 text-sm text-[#8a7f7a]">Replace <code>/public/assets/hero.png</code> with your mascot artwork.</p>
          </div>
        </div>
      </section>

      {/* Book of the Month */}
      <section id="bom" className="py-12">
        <div className="container">
          <h2 className="h2">Book of the Month</h2>
          <div className="card p-6 grid md:grid-cols-[280px_1fr] gap-6 items-start">
            <div className="w-full aspect-[3/4] rounded-xl border border-[#f2cbd4] bg-[url('/assets/cover.jpg')] bg-cover bg-center" aria-hidden />
            <div>
              <h3 className="text-2xl font-semibold text-[var(--rose)] mt-0">The Book Title</h3>
              <p>Short synopsis goes here. Why we chose it, what it made us feel, and who will love it. Add a few lines to set the vibe and link to a longer review or discussion prompts.</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a className="btn btn-primary" href="#">Read Review</a>
                <a className="btn" href="#">Discussion Guide</a>
              </div>
              <div className="mt-5">
                <strong>Past Picks:</strong>
                <div className="mt-2">
                  <span className="pill">July — Title</span>
                  <span className="pill">June — Title</span>
                  <span className="pill">May — Title</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section id="newsletter" className="py-12">
        <div className="container">
          <h2 className="h2">Latest Newsletter</h2>
          <div className="card p-6">
            <p><strong>August Wrap‑Up:</strong> Cozy TBRs, late‑night reads, and a peek at our fall lineup. Grab your drink, settle in, and catch the highlights.</p>
            <div className="mt-3 flex flex-wrap gap-3">
              <a className="btn btn-primary" href="#">Read Now</a>
              <a className="btn" href="#">Archive</a>
            </div>
            <div className="mt-4">
              <span className="pill">Book Reviews</span>
              <span className="pill">Author Spotlights</span>
              <span className="pill">Book Club</span>
            </div>
          </div>
        </div>
      </section>

      {/* IG */}
      <section id="instagram" className="py-12">
        <div className="container">
          <h2 className="h2">Follow Us on Instagram</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="aspect-square rounded-xl bg-[url('/assets/ig1.jpg')] bg-cover bg-center" />
            <div className="aspect-square rounded-xl bg-[url('/assets/ig2.jpg')] bg-cover bg-center" />
            <div className="aspect-square rounded-xl bg-[url('/assets/ig3.jpg')] bg-cover bg-center" />
            <div className="aspect-square rounded-xl bg-[url('/assets/ig4.jpg')] bg-cover bg-center" />
          </div>
        </div>
      </section>

      {/* Contact / Subscribe */}
      <section id="contact" className="py-12">
        <div className="container">
          <h2 className="h2">Stay in the Loop</h2>
          <div className="card p-6" id="subscribe">
            <form className="max-w-xl" onSubmit={(e)=>{e.preventDefault(); alert('Thanks! You\'re subscribed.')}}>
              <label htmlFor="email" className="font-semibold">Email address</label>
              <div className="mt-2 flex flex-wrap gap-3">
                <input id="email" type="email" required placeholder="you@example.com" className="flex-1 min-w-[240px] px-3 py-3 rounded-lg border border-[#ead8d1]"/>
                <button className="btn btn-primary" type="submit">Subscribe</button>
              </div>
            </form>
            <div className="mt-4 flex items-center justify-between gap-3 flex-wrap">
              <div className="flex gap-2">
                <a className="btn" href="https://discord.com" target="_blank" rel="noreferrer">Discord</a>
                <a className="btn" href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
                <a className="btn" href="#">TikTok</a>
              </div>
              <p className="text-[#7a6f6a] m-0">Questions? <a href="mailto:hello@bookedandboojee.com" className="underline">hello@bookedandboojee.com</a></p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}
