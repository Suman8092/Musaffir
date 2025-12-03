import React from 'react'
import {
  Camera,
  Compass,
  MapPin,
  Heart,
  Sparkles,
  Gift,
  Clock,
  Users,
  Star,
  ChevronRight,
} from 'lucide-react'

export default function ServicesPageMusaffirhoon() {
  return (
    <main className="bg-[#070914] text-white min-h-screen">
      {/* HERO - full bleed */}
      <header
        className="w-full bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(2,6,23,0.7), rgba(2,6,23,0.5)), url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2000&q=80')",
        }}
      >
        <div className="w-full max-w-screen-xl mx-auto px-6 lg:px-12 py-28 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-rose-500">
            Professional Travel Photography Services
          </h1>
          <p className="mt-6 text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Tailored photoshoots across Delhi's iconic landmarks quick turnaround, expert
            photographers, and packages for solo travelers, couples, and groups.
          </p>

          <div className="mt-8 flex justify-center gap-4">
            <a
              href="#packages"
              className="inline-flex items-center gap-2 bg-gradient-to-br from-amber-400 to-rose-500 text-black font-semibold px-5 py-3 rounded-full shadow-lg hover:scale-[1.02] transition-transform"
            >
              Book a Shoot
              <ChevronRight className="w-4 h-4" />
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 border border-white/10 px-4 py-3 rounded-full text-gray-200 hover:bg-white/6 transition">
              Contact Us
            </a>
          </div>
        </div>
      </header>

      {/* Services grid */}
      <section className="w-full py-16 bg-[#060714]">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
          <h2 className="text-3xl font-bold text-amber-400 mb-6">What We Offer</h2>
          <p className="text-gray-400 max-w-2xl mb-10">
            From quick landmark shoots to full-day immersive photography experiences pick a
            service that matches your travel style.
          </p>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {/* Card */}
            <article className="relative group p-6 rounded-2xl bg-gradient-to-br from-white/3 to-white/2 hover:from-amber-900/10 hover:to-rose-900/8 transition transform hover:-translate-y-2 shadow-lg ring-1 ring-white/6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-gradient-to-br from-amber-400 to-rose-400 text-black shadow-md">
                  <Camera className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">Quick Landmark Shoot</h3>
                  <p className="text-sm text-gray-300">30–45 min shoot at one location ideal for solo travelers.</p>
                </div>
              </div>

              <ul className="mt-4 text-sm text-gray-300 space-y-2">
                <li>• Up to 100 raw photos</li>
                <li>• Basic color correction</li>
                <li>• Online gallery delivery (24–48 hrs)</li>
              </ul>

              <div className="mt-6 flex items-center justify-between">
                <div className="text-2xl font-bold">₹999</div>
                <a href="#book" className="inline-flex items-center gap-2 bg-amber-400 text-black px-3 py-2 rounded-full font-semibold">Book</a>
              </div>
            </article>

            <article className="relative group p-6 rounded-2xl bg-gradient-to-br from-white/3 to-white/2 hover:from-amber-900/10 hover:to-rose-900/8 transition transform hover:-translate-y-2 shadow-lg ring-1 ring-white/6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-gradient-to-br from-sky-400 to-violet-500 text-black shadow-md">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">Couple & Portrait Shoot</h3>
                  <p className="text-sm text-gray-300">45–75 min shoot with multiple poses & backdrops.</p>
                </div>
              </div>

              <ul className="mt-4 text-sm text-gray-300 space-y-2">
                <li>• Up to 200 raw photos</li>
                <li>• Professional retouching (10 images)</li>
                <li>• Online gallery + download</li>
              </ul>

              <div className="mt-6 flex items-center justify-between">
                <div className="text-2xl font-bold">₹2,499</div>
                <a href="#book" className="inline-flex items-center gap-2 bg-gradient-to-br from-amber-400 to-rose-500 text-black px-3 py-2 rounded-full font-semibold">Book</a>
              </div>
            </article>

            <article className="relative group p-6 rounded-2xl bg-gradient-to-br from-white/3 to-white/2 hover:from-amber-900/10 hover:to-rose-900/8 transition transform hover:-translate-y-2 shadow-lg ring-1 ring-white/6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-400 text-black shadow-md">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">Full Experience</h3>
                  <p className="text-sm text-gray-300">Half-day or full-day shoots multiple locations & cinematic edits.</p>
                </div>
              </div>

              <ul className="mt-4 text-sm text-gray-300 space-y-2">
                <li>• Unlimited locations</li>
                <li>• Professional retouching (20 images)</li>
                <li>• Priority delivery & prints option</li>
              </ul>

              <div className="mt-6 flex items-center justify-between">
                <div className="text-2xl font-bold">₹7,999+</div>
                <a href="#book" className="inline-flex items-center gap-2 bg-gradient-to-br from-amber-400 to-rose-500 text-black px-3 py-2 rounded-full font-semibold">Book</a>
              </div>
            </article>

            {/* Add more cards if needed */}
          </div>
        </div>
      </section>

      {/* Features / Why choose */}
      <section className="w-full py-16">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-amber-400 mb-4">Why Musaffirhoon?</h2>
            <p className="text-gray-300 mb-6">Local photographers, quick turnaround, flexible schedules, and curated poses designed for travelers.</p>

            <ul className="grid gap-4 mt-6">
              <li className="flex gap-3 items-start">
                <div className="p-3 rounded-lg bg-gradient-to-br from-amber-400 to-rose-400 text-black">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold">Fast Delivery</h4>
                  <p className="text-sm text-gray-300">Gallery delivered within 24–72 hours depending on package.</p>
                </div>
              </li>

              <li className="flex gap-3 items-start">
                <div className="p-3 rounded-lg bg-gradient-to-br from-sky-400 to-violet-400 text-black">
                  <Heart className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold">Trusted Photographers</h4>
                  <p className="text-sm text-gray-300">Background-checked pros who know the city & light.</p>
                </div>
              </li>

              <li className="flex gap-3 items-start">
                <div className="p-3 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-400 text-black">
                  <Gift className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold">Flexible Add-ons</h4>
                  <p className="text-sm text-gray-300">Prints, albums, private transfers & insider location access.</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1400&q=80"
              alt="Photoshoot"
              className="w-full h-96 object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* Packages / Pricing strip */}
      <section id="packages" className="w-full py-16 bg-gradient-to-br from-[#071023] to-[#04050a]">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
          <h2 className="text-3xl font-bold text-amber-400 mb-6">Popular Packages</h2>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="p-6 rounded-2xl bg-gradient-to-br from-white/4 to-white/2 shadow-lg ring-1 ring-white/6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-lg">Starter</h3>
                  <p className="text-sm text-gray-300">Short landmark shoot</p>
                </div>
                <div className="text-2xl font-bold">₹999</div>
              </div>

              <ul className="mt-4 text-sm text-gray-300 space-y-2">
                <li>• 30–45 min</li>
                <li>• 70+ photos</li>
                <li>• Basic edits</li>
              </ul>

              <a href="#book" className="mt-6 inline-block w-full text-center bg-amber-400 text-black px-4 py-3 rounded-full font-semibold">Choose</a>
            </div>

            <div className="p-6 rounded-2xl bg-gradient-to-br from-white/4 to-white/2 shadow-lg ring-1 ring-white/6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-lg">Couples</h3>
                  <p className="text-sm text-gray-300">Romantic portrait shoot</p>
                </div>
                <div className="text-2xl font-bold">₹2,499</div>
              </div>

              <ul className="mt-4 text-sm text-gray-300 space-y-2">
                <li>• 60–90 min</li>
                <li>• 200+ photos</li>
                <li>• 10 retouched images</li>
              </ul>

              <a href="#book" className="mt-6 inline-block w-full text-center bg-amber-400 text-black px-4 py-3 rounded-full font-semibold">Choose</a>
            </div>

            <div className="p-6 rounded-2xl bg-gradient-to-br from-white/4 to-white/2 shadow-lg ring-1 ring-white/6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-lg">Experience</h3>
                  <p className="text-sm text-gray-300">Half / full day cinematic</p>
                </div>
                <div className="text-2xl font-bold">₹7,999+</div>
              </div>

              <ul className="mt-4 text-sm text-gray-300 space-y-2">
                <li>• Multi-location</li>
                <li>• 20 retouched images</li>
                <li>• Priority editing</li>
              </ul>

              <a href="#book" className="mt-6 inline-block w-full text-center bg-amber-400 text-black px-4 py-3 rounded-full font-semibold">Choose</a>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery preview */}
      <section className="w-full py-16">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
          <h2 className="text-3xl font-bold text-amber-400 mb-6">Recent Shoots</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="rounded-xl overflow-hidden shadow-lg">
                <img
                  src={`https://picsum.photos/800/600?random=${i + 10}`}
                  alt={`gallery-${i}`}
                  className="w-full h-44 object-cover object-center transform hover:scale-105 transition"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ + CTA */}
      <section className="w-full py-16 bg-gradient-to-br from-[#050514] to-[#070717]">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <h3 className="text-2xl font-bold text-amber-400 mb-4">Frequently Asked Questions</h3>
            <div className="space-y-4 text-gray-300">
              <details className="p-4 bg-white/3 rounded-lg">
                <summary className="font-semibold cursor-pointer">How quickly will I get my photos?</summary>
                <p className="mt-2 text-sm">Standard delivery is 24–72 hours. Priority options are available.</p>
              </details>

              <details className="p-4 bg-white/3 rounded-lg">
                <summary className="font-semibold cursor-pointer">Can I change the location during the shoot?</summary>
                <p className="mt-2 text-sm">Yes packages allow for limited location changes. Full experience packages are most flexible.</p>
              </details>

              <details className="p-4 bg-white/3 rounded-lg">
                <summary className="font-semibold cursor-pointer">Do you provide prints?</summary>
                <p className="mt-2 text-sm">Yes prints and albums are available as add-ons.</p>
              </details>
            </div>
          </div>

          <div className="rounded-2xl p-8 bg-gradient-to-br from-white/4 to-white/2 shadow-lg ring-1 ring-white/6">
            <h3 className="text-2xl font-bold mb-3">Ready to capture your memories?</h3>
            <p className="text-gray-300 mb-6">Choose a package or contact our team to build a custom plan for your trip.</p>
            <form onSubmit={(e) => e.preventDefault()} className="grid gap-3">
              <input type="text" placeholder="Your name" required className="px-4 py-3 rounded-lg bg-black/20 outline-none" />
              <input type="email" placeholder="Email" required className="px-4 py-3 rounded-lg bg-black/20 outline-none" />
              <select className="px-4 py-3 rounded-lg bg-black/20 outline-none">
                <option>Choose a package</option>
                <option>Starter</option>
                <option>Couples</option>
                <option>Experience</option>
              </select>
              <button className="mt-2 bg-amber-400 text-black px-4 py-3 rounded-lg font-semibold">Request Booking</button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer CTA strip */}
      <section className="w-full py-8 bg-gradient-to-br from-[#04050a] to-[#050515]">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12 flex items-center justify-between">
          <div>
            <h4 className="text-lg font-bold">Still have questions?</h4>
            <p className="text-sm text-gray-300">Reach out we’re happy to help plan the perfect shoot.</p>
          </div>
          <div className="flex items-center gap-4">
            <a href="#contact" className="inline-flex items-center gap-2 bg-amber-400 text-black px-4 py-3 rounded-full font-semibold">Contact Us</a>
            <a href="#book" className="inline-flex items-center gap-2 border border-white/10 px-4 py-3 rounded-full text-gray-200">Book Now</a>
          </div>
        </div>
      </section>
    </main>
  )
}
