'use client';

const products = [
  {
    id: 1,
    name: 'Ultrasonic Aroma Diffuser',
    tagline: 'Whisper-quiet, 400ml mist tank',
    price: '$49.99',
    emoji: '💧',
    badge: 'Best Seller',
    badgeColor: 'bg-cyan-500',
  },
  {
    id: 2,
    name: 'Nebulizer Diffuser',
    tagline: 'No water, pure essential-oil mist',
    price: '$69.99',
    emoji: '🌬️',
    badge: 'Premium',
    badgeColor: 'bg-violet-500',
  },
  {
    id: 3,
    name: 'Wood-Grain Humidifier',
    tagline: 'Warm ambiance, 7-colour LED',
    price: '$39.99',
    emoji: '🪵',
    badge: null,
    badgeColor: '',
  },
  {
    id: 4,
    name: 'Lavender Essential Oil',
    tagline: '100 % pure, 30 ml',
    price: '$14.99',
    emoji: '💜',
    badge: 'New',
    badgeColor: 'bg-pink-500',
  },
  {
    id: 5,
    name: 'Eucalyptus Essential Oil',
    tagline: 'Refreshing & invigorating, 30 ml',
    price: '$12.99',
    emoji: '🌿',
    badge: null,
    badgeColor: '',
  },
  {
    id: 6,
    name: 'Serenity Blend Oil',
    tagline: 'Lavender · Chamomile · Ylang-ylang',
    price: '$18.99',
    emoji: '✨',
    badge: 'Fan Fav',
    badgeColor: 'bg-amber-500',
  },
];

const benefits = [
  { icon: '🌱', title: '100% Natural', desc: 'Pure plant-sourced oils, zero synthetic additives.' },
  { icon: '🚚', title: 'Free Shipping', desc: 'On all orders over $35 — delivered to your door.' },
  { icon: '♻️', title: 'Eco Packaging', desc: 'Recycled materials and minimal plastic.' },
  { icon: '💯', title: '30-Day Returns', desc: 'Not happy? Full refund, no questions asked.' },
];

export default function ShopPage() {
  return (
    <main className="min-h-screen bg-[#050505] text-white font-[Inter,sans-serif]">

      {/* ── Nav ── */}
      <nav className="sticky top-0 z-50 bg-[#050505]/80 backdrop-blur border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="text-lg font-bold tracking-tight">
            <span className="text-cyan-400">Aura</span>Scents
          </span>
          <div className="hidden sm:flex gap-8 text-sm text-white/60">
            <a href="#products" className="hover:text-white transition-colors">Products</a>
            <a href="#why-us"   className="hover:text-white transition-colors">Why Us</a>
            <a href="#contact"  className="hover:text-white transition-colors">Contact</a>
          </div>
          <a
            href="#products"
            className="text-sm px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-black font-semibold transition-colors"
          >
            Shop Now
          </a>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="relative overflow-hidden py-28 px-6 text-center">
        {/* ambient blobs */}
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full bg-cyan-500/10 blur-[120px] pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-[500px] h-[500px] rounded-full bg-violet-500/10 blur-[120px] pointer-events-none" />

        <div className="relative max-w-3xl mx-auto">
          <span className="inline-block mb-4 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 uppercase tracking-widest">
            Premium Aromatherapy
          </span>
          <h1 className="text-5xl sm:text-6xl font-extrabold leading-tight mb-6">
            Breathe in
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-400">
              pure calm.
            </span>
          </h1>
          <p className="text-lg text-white/60 max-w-xl mx-auto mb-10">
            Hand-picked essential oils and whisper-quiet diffusers that transform any
            room into a personal sanctuary — naturally.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#products"
              className="px-8 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-sm transition-colors"
            >
              Explore Products
            </a>
            <a
              href="#why-us"
              className="px-8 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-medium transition-colors"
            >
              Learn More
            </a>
          </div>

          {/* social proof */}
          <p className="mt-10 text-sm text-white/30">
            ⭐⭐⭐⭐⭐ &nbsp;Loved by <strong className="text-white/50">4 800+</strong> happy customers
          </p>
        </div>
      </section>

      {/* ── Products ── */}
      <section id="products" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">Our Collection</h2>
            <p className="text-white/50 text-sm max-w-md mx-auto">
              Diffusers and oils crafted for every mood and space.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {products.map((p) => (
              <div
                key={p.id}
                className="relative rounded-2xl bg-white/[0.03] border border-white/[0.07] p-6 flex flex-col gap-4 hover:border-cyan-500/30 hover:bg-white/[0.05] transition-all group"
              >
                {p.badge && (
                  <span className={`absolute top-4 right-4 text-xs font-semibold px-2 py-0.5 rounded-full text-white ${p.badgeColor}`}>
                    {p.badge}
                  </span>
                )}
                <div className="text-5xl">{p.emoji}</div>
                <div>
                  <h3 className="font-semibold text-base mb-1 group-hover:text-cyan-300 transition-colors">
                    {p.name}
                  </h3>
                  <p className="text-white/40 text-sm">{p.tagline}</p>
                </div>
                <div className="mt-auto flex items-center justify-between">
                  <span className="text-xl font-bold text-cyan-400">{p.price}</span>
                  <button className="text-sm px-4 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/20 transition-colors font-medium">
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Us ── */}
      <section id="why-us" className="py-20 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">Why AuraScents?</h2>
            <p className="text-white/50 text-sm">We believe wellness should be simple and sustainable.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {benefits.map((b) => (
              <div key={b.title} className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-6 text-center hover:border-cyan-500/20 transition-all">
                <div className="text-4xl mb-4">{b.icon}</div>
                <h3 className="font-semibold mb-2">{b.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact ── */}
      <section id="contact" className="py-20 px-6 border-t border-white/5">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-3">Get in Touch</h2>
          <p className="text-white/50 text-sm mb-10">Questions, wholesale enquiries, or just want to chat — we're here.</p>
          <form
            className="flex flex-col gap-4 text-left"
            onSubmit={(e) => { e.preventDefault(); alert('Message sent! We\'ll get back to you soon.'); }}
          >
            <input
              type="text"
              placeholder="Your name"
              required
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-cyan-500/50 text-sm"
            />
            <input
              type="email"
              placeholder="Email address"
              required
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-cyan-500/50 text-sm"
            />
            <textarea
              placeholder="Your message"
              rows={4}
              required
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-cyan-500/50 text-sm resize-none"
            />
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-sm transition-colors"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="py-8 px-6 border-t border-white/5 text-center text-white/30 text-sm">
        © {new Date().getFullYear()} AuraScents. All rights reserved.
      </footer>

    </main>
  );
}
