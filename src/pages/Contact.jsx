import React, { useState } from 'react'
import { Mail, Phone, MapPin, Send, Clock, X, Check } from 'lucide-react'

// High-end Contact Page for Musaffirhoon
// - Tailwind CSS utilities
// - Small client-side validation + simulated submit (replace fetch endpoint with your backend)

export default function ContactPageMusaffirhoon() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '', package: '' })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)

  function validate() {
    const e = {}
    if (!form.name.trim()) e.name = 'Please enter your name.'
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'Enter a valid email.'
    if (form.phone && !form.phone.match(/^\+?[0-9\s-]{7,15}$/)) e.phone = 'Enter a valid phone number.'
    if (!form.message.trim()) e.message = 'Tell us briefly what you want.'
    return e
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const eValidated = validate()
    setErrors(eValidated)
    if (Object.keys(eValidated).length) return

    setSubmitting(true)
    setSuccess(false)

    try {
      // Replace this with your API endpoint (Netlify Functions, Vercel Serverless, or your backend)
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      if (!res.ok) throw new Error('Network error')

      setSuccess(true)
      setForm({ name: '', email: '', phone: '', message: '', package: '' })
      setErrors({})
    } catch (err) {
      setErrors({ submit: 'Failed to send. Please try again later.' })
    } finally {
      setSubmitting(false)
      setTimeout(() => setSuccess(false), 5000)
    }
  }

  return (
    <main className="bg-[#050712] text-white min-h-screen">
      {/* HERO */}
      <section className="w-full bg-cover bg-center" style={{ backgroundImage: "linear-gradient(180deg, rgba(2,6,23,0.8), rgba(2,6,23,0.6)), url('https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=2000&q=80')" }}>
        <div className="max-w-6xl mx-auto px-6 lg:px-12 py-28 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-rose-500">
            Let’s Plan Your Shoot
          </h1>
          <p className="mt-4 text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Fill the form below or reach us directly. We reply quickly and can customize packages,
            locations, and photographers to match your style.
          </p>
          <div className="mt-8 flex items-center justify-center gap-4">
            <a href="#form" className="inline-flex items-center gap-2 bg-amber-400 text-black px-5 py-3 rounded-full font-semibold shadow-md hover:scale-[1.02] transition-transform">
              Book a Shoot
              <Send className="w-4 h-4" />
            </a>
            <a href="#contact-cards" className="inline-flex items-center gap-2 border border-white/10 px-4 py-3 rounded-full text-gray-200 hover:bg-white/6 transition">
              Contact Options
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="max-w-6xl mx-auto px-6 lg:px-12 py-16 grid gap-8 lg:grid-cols-2 items-start">
        {/* Left: contact cards */}
        <div className="space-y-6">
          <div className="rounded-2xl p-6 bg-gradient-to-br from-white/4 to-white/2 ring-1 ring-white/6 shadow-lg">
            <h2 className="text-2xl font-bold text-amber-400 mb-2">Contact & Support</h2>
            <p className="text-gray-300">Prefer direct contact? Use any of the channels below — we’re available 7 days a week.</p>

            <div id="contact-cards" className="mt-6 grid gap-4">
              <a href="tel:+919876543210" className="flex items-start gap-4 p-4 rounded-lg bg-black/20 hover:bg-black/10 transition">
                <div className="p-3 rounded-lg bg-gradient-to-br from-amber-400 to-rose-400 text-black">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm text-gray-300">Call Us</div>
                  <div className="font-semibold">+91 9065655960</div>
                </div>
              </a>

              <a href="mailto:support@musaffirhoon.com" className="flex items-start gap-4 p-4 rounded-lg bg-black/20 hover:bg-black/10 transition">
                <div className="p-3 rounded-lg bg-gradient-to-br from-sky-400 to-violet-500 text-black">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm text-gray-300">Email</div>
                  <div className="font-semibold">support@musaffirhoon.com</div>
                </div>
              </a>

              <a href="https://maps.google.com/?q=India+Gate,+New+Delhi" target="_blank" rel="noreferrer" className="flex items-start gap-4 p-4 rounded-lg bg-black/20 hover:bg-black/10 transition">
                <div className="p-3 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-400 text-black">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm text-gray-300">Location</div>
                  <div className="font-semibold">New Delhi, India</div>
                </div>
              </a>
            </div>
          </div>

          <div className="rounded-2xl p-6 bg-white/4 ring-1 ring-white/6 shadow-lg">
            <h3 className="text-lg font-semibold mb-3">Opening Hours</h3>
            <div className="text-gray-300 flex flex-col gap-2">
              <div className="flex justify-between"><span>Mon — Fri</span><span>09:00 — 19:00</span></div>
              <div className="flex justify-between"><span>Sat</span><span>09:00 — 18:00</span></div>
              <div className="flex justify-between"><span>Sun</span><span>10:00 — 16:00</span></div>
            </div>
          </div>

          <div className="rounded-2xl p-6 bg-white/4 ring-1 ring-white/6 shadow-lg">
            <h3 className="text-lg font-semibold mb-3">Safety & Trust</h3>
            <p className="text-gray-300">All photographers are background checked and follow safety guidelines. Group bookings and private requests are welcome.</p>
            <div className="mt-4 flex gap-3">
              <div className="w-10 h-6 rounded bg-white/8 flex items-center justify-center text-xs">VISA</div>
              <div className="w-10 h-6 rounded bg-white/8 flex items-center justify-center text-xs">MC</div>
              <div className="w-10 h-6 rounded bg-white/8 flex items-center justify-center text-xs">UPI</div>
            </div>
          </div>
        </div>

        {/* Right: contact form */}
        <div className="rounded-3xl p-8 bg-gradient-to-br from-white/5 to-white/2 ring-1 ring-white/6 shadow-2xl">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <h2 className="text-2xl font-bold">Request a Booking</h2>
              <p className="text-gray-300 text-sm">Tell us roughly when & where — we’ll follow up within 24 hours.</p>
            </div>
            <div className="text-sm text-gray-400">Response time: <span className="font-semibold text-amber-400">~24 hrs</span></div>
          </div>

          <form id="form" onSubmit={handleSubmit} className="grid gap-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex flex-col">
                <span className="text-xs text-gray-300 mb-1">Full name</span>
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={`px-4 py-3 rounded-lg bg-black/20 outline-none ${errors.name ? 'ring-2 ring-rose-400' : ''}`} placeholder="Your name" />
                {errors.name && <div className="text-rose-400 text-xs mt-1">{errors.name}</div>}
              </label>

              <label className="flex flex-col">
                <span className="text-xs text-gray-300 mb-1">Email</span>
                <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={`px-4 py-3 rounded-lg bg-black/20 outline-none ${errors.email ? 'ring-2 ring-rose-400' : ''}`} placeholder="Your Email" />
                {errors.email && <div className="text-rose-400 text-xs mt-1">{errors.email}</div>}
              </label>
            </div>

            <label className="flex flex-col">
              <span className="text-xs text-gray-300 mb-1">Phone (optional)</span>
              <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={`px-4 py-3 rounded-lg bg-black/20 outline-none ${errors.phone ? 'ring-2 ring-rose-400' : ''}`} placeholder="Phone Number" />
              {errors.phone && <div className="text-rose-400 text-xs mt-1">{errors.phone}</div>}
            </label>

            <label className="flex flex-col">
              <span className="text-xs text-gray-300 mb-1">Which package are you interested in?</span>
              <select value={form.package} onChange={(e) => setForm({ ...form, package: e.target.value })} className="px-4 py-3 rounded-lg bg-black/20 outline-none">
                <option value="">Select a package (optional)</option>
                <option value="starter">Starter — ₹999</option>
                <option value="couple">Couples — ₹2,499</option>
                <option value="premium">Premium — ₹7,999+</option>
              </select>
            </label>

            <label className="flex flex-col">
              <span className="text-xs text-gray-300 mb-1">Tell us about your shoot</span>
              <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} rows={5} className={`px-4 py-3 rounded-lg bg-black/20 outline-none ${errors.message ? 'ring-2 ring-rose-400' : ''}`} placeholder="Short note: date, number of people, preferred spots..." />
              {errors.message && <div className="text-rose-400 text-xs mt-1">{errors.message}</div>}
            </label>

            {errors.submit && <div className="text-rose-400 text-sm">{errors.submit}</div>}

            <div className="flex items-center gap-3">
              <button type="submit" disabled={submitting} className="inline-flex items-center gap-2 bg-amber-400 text-black px-4 py-3 rounded-lg font-semibold shadow hover:scale-[1.02] transition-transform">
                {submitting ? 'Sending...' : 'Request Booking'}
                {submitting ? <Clock className="w-4 h-4" /> : <Send className="w-4 h-4" />}
              </button>

              <button type="button" onClick={() => { setForm({ name: '', email: '', phone: '', message: '', package: '' }); setErrors({}); }} className="px-4 py-3 rounded-lg border border-white/10 text-gray-200 hover:bg-white/6 transition">Reset</button>

              {success && (
                <div className="ml-auto inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-300 px-3 py-2 rounded-full">
                  <Check className="w-4 h-4" /> Sent
                </div>
              )}
            </div>

            <p className="text-xs text-gray-400 mt-2">We respect your privacy. Your details will only be used to respond to your inquiry.</p>
          </form>
        </div>
      </section>

      {/* MAP & QUICK FAQ */}
      <section className="w-full py-12 bg-gradient-to-br from-[#04050a] to-[#070717]">
        <div className="max-w-6xl mx-auto px-6 lg:px-12 grid gap-8 lg:grid-cols-2 items-start">
          <div className="rounded-3xl overflow-hidden shadow-xl border border-white/10">
            <iframe
              title="Musaffirhoon Office"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14005.699624028364!2d77.2089852!3d28.6139391!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd1e27c6b2db%3A0xe16679a8b3a4deda!2sIndia%20Gate!5e0!3m2!1sen!2sin!4v1699909055000!5m2!1sen!2sin"
              className="w-full h-[420px] border-none"
              loading="lazy"
            ></iframe>
          </div>

          <div className="flex flex-col gap-6">
            <div className="rounded-2xl p-6 bg-white/4 ring-1 ring-white/6 shadow-lg">
              <h3 className="text-lg font-semibold">Quick Answers</h3>
              <div className="mt-3 text-gray-300 space-y-3">
                <div><strong>Turnaround:</strong> 24–72 hours depending on package.</div>
                <div><strong>Group Shoots:</strong> We handle groups up to 20 people. Large groups get a custom quote.</div>
                <div><strong>Payments:</strong> Card, UPI, and bank transfer accepted.</div>
              </div>
            </div>

            <div className="rounded-2xl p-6 bg-white/4 ring-1 ring-white/6 shadow-lg">
              <h3 className="text-lg font-semibold">Need instant help?</h3>
              <p className="text-gray-300">Message us on WhatsApp for a faster response or call our support number.</p>
              <div className="mt-4 flex gap-3">
                <a href="https://wa.me/919065655960" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-emerald-400 text-black px-4 py-2 rounded-full font-semibold">WhatsApp</a>
                <a href="tel:+919065655960" className="inline-flex items-center gap-2 border border-white/10 px-4 py-2 rounded-full text-gray-200">Call</a>
              </div>
            </div>

            <div className="rounded-2xl p-6 bg-white/4 ring-1 ring-white/6 shadow-lg">
              <h3 className="text-lg font-semibold">Policies</h3>
              <ul className="mt-3 text-gray-300 list-disc list-inside space-y-2 text-sm">
                <li>Flexible cancellation up to 24 hours prior</li>
                <li>Rescheduling available subject to photographer availability</li>
                <li>Full refund on verified cancellations due to weather</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="w-full py-10 bg-gradient-to-br from-[#020214] to-[#050517]">
        <div className="max-w-6xl mx-auto px-6 lg:px-12 flex items-center justify-between">
          <div>
            <h4 className="font-bold">Want a tailor-made experience?</h4>
            <p className="text-sm text-gray-300">Contact our bookings team for custom requests and curated routes.</p>
          </div>
          <a href="#form" className="inline-flex items-center gap-2 bg-amber-400 text-black px-5 py-3 rounded-full font-semibold">Request Custom Plan</a>
        </div>
      </section>
    </main>
  )
}
