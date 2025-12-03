import React, { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Instagram,
  Twitter,
  Facebook,
  Globe,
  Send,
  Building2,
  User2,
  Check,
  Youtube,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function SexyTravelFooter() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    message: "",
  });
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSuccess(true);
      setForm({ name: "", company: "", email: "", phone: "", message: "" });
      setTimeout(() => setSuccess(false), 4000);
    }, 2000);
  };

  return (
    <>
      {/* PARTNER FORM MODAL */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[999] flex items-center justify-center px-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-gradient-to-br from-white/10 to-white/5 text-white w-full max-w-2xl rounded-3xl shadow-2xl border border-white/10 p-8 md:p-10 relative"
            >
              <button
                onClick={() => setOpen(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-white text-xl"
              >
                ✕
              </button>

              <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-rose-500 mb-2">
                Partner With Musaffirhoon
              </h2>
              <p className="text-gray-300 mb-6">
                Collaborate with India’s top travel photography brand — hotels, agencies, influencers, and tourism boards welcome.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 bg-black/20 px-4 py-3 rounded-xl">
                    <User2 className="w-5 h-5 text-amber-400" />
                    <input
                      type="text"
                      placeholder="Your Name"
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      required
                      className="bg-transparent flex-1 outline-none placeholder-gray-400 text-gray-100"
                    />
                  </div>

                  <div className="flex items-center gap-3 bg-black/20 px-4 py-3 rounded-xl">
                    <Building2 className="w-5 h-5 text-rose-400" />
                    <input
                      type="text"
                      placeholder="Company / Brand"
                      value={form.company}
                      onChange={(e) =>
                        setForm({ ...form, company: e.target.value })
                      }
                      required
                      className="bg-transparent flex-1 outline-none placeholder-gray-400 text-gray-100"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 bg-black/20 px-4 py-3 rounded-xl">
                    <Mail className="w-5 h-5 text-amber-400" />
                    <input
                      type="email"
                      placeholder="Business Email"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      required
                      className="bg-transparent flex-1 outline-none placeholder-gray-400 text-gray-100"
                    />
                  </div>

                  <div className="flex items-center gap-3 bg-black/20 px-4 py-3 rounded-xl">
                    <Phone className="w-5 h-5 text-rose-400" />
                    <input
                      type="tel"
                      placeholder="Phone"
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                      className="bg-transparent flex-1 outline-none placeholder-gray-400 text-gray-100"
                    />
                  </div>
                </div>

                <textarea
                  placeholder="Tell us about your collaboration idea..."
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  required
                  rows="4"
                  className="w-full bg-black/20 px-4 py-3 rounded-xl text-gray-100 placeholder-gray-400 outline-none resize-none"
                ></textarea>

                <div className="flex items-center justify-between mt-4">
                  <button
                    type="submit"
                    disabled={sending}
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-400 to-rose-500 text-black px-6 py-3 rounded-full font-semibold shadow-md hover:scale-[1.03] transition-transform disabled:opacity-60"
                  >
                    {sending ? "Sending..." : "Send Proposal"}
                    {!sending && <Send className="w-4 h-4" />}
                  </button>

                  {success && (
                    <div className="flex items-center gap-2 text-emerald-400 bg-emerald-400/10 px-3 py-2 rounded-full text-sm">
                      <Check className="w-4 h-4" /> Sent Successfully!
                    </div>
                  )}
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FOOTER */}
      <footer className="relative bg-gradient-to-r from-sky-900 via-indigo-900 to-purple-900 text-gray-100 pt-16 pb-8">
        <div className="absolute -top-8 left-0 right-0 pointer-events-none overflow-hidden">
          <svg
            viewBox="0 0 1440 120"
            className="w-full h-[120px]"
            preserveAspectRatio="none"
          >
            <path
              d="M0,60 C220,120 440,0 720,40 C1000,80 1220,20 1440,60 L1440 120 L0 120 Z"
              fill="rgba(255,255,255,0.04)"
            />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Brand */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Globe className="w-6 h-6 text-white/90" />
                <img
                  src="/src/assets/log.png"
                  alt="Musaffirhoon Logo"
                  className="w-32 h-auto object-contain transition-transform duration-300 hover:scale-105"
                />
              </div>
              <p className="text-gray-300">
                Escape ordinary. Curated trips, local experts, and 24/7 support to make every
                journey unforgettable.
              </p>

              <div className="flex items-center gap-3">
                <a
                  href="#"
                  className="flex items-center gap-2 bg-white/6 hover:bg-white/12 transition rounded-full px-3 py-2"
                >
                  <Phone className="w-4 h-4" />
                  <span className="text-sm">+919065655960</span>
                </a>
                <a
                  href="#"
                  className="flex items-center gap-2 bg-white/6 hover:bg-white/12 transition rounded-full px-3 py-2"
                >
                  <Mail className="w-4 h-4" />
                  <span className="text-sm">support@musaffirhoon.com</span>
                </a>
              </div>

              <div className="flex items-center gap-3 mt-2">
                <a href="https://www.instagram.com/musaffir_hoon?igsh=eDRsZXA0cXF3aG1s" className="p-3 rounded-full bg-white/6 hover:bg-white/12">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="https://youtube.com/@musaffir_hoon?si=qUi4-ED1KO099TVE" className="p-3 rounded-full bg-white/6 hover:bg-white/12">
                  <Youtube className="w-5 h-5" />
                </a>
                <a href="https://www.facebook.com/share/17s9eeE56M/" className="p-3 rounded-full bg-white/6 hover:bg-white/12">
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h4 className="text-sm uppercase tracking-widest text-gray-300 mb-4">
                  Company
                </h4>
                <ul className="space-y-2 text-gray-200">
                  <li><a href="/about" className="hover:text-white transition">About Us</a></li>
                  <li><a href="#" className="hover:text-white transition">Careers</a></li>
                  <li>
                    <button
                      onClick={() => setOpen(true)}
                      className="hover:text-amber-400 transition"
                    >
                      Partners
                    </button>
                  </li>
                  <li><a href="#" className="hover:text-white transition">Blog</a></li>
                  <li><a href="/partners" className="hover:text-white transition">partners</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-sm uppercase tracking-widest text-gray-300 mb-4">
                  Support
                </h4>
                <ul className="space-y-2 text-gray-200">
                  <li><a href="#" className="hover:text-white transition">Help Center</a></li>
                  <li><a href="#" className="hover:text-white transition">Cancellation Policy</a></li>
                  <li><a href="#" className="hover:text-white transition">Travel Alerts</a></li>
                  <li><a href="/contact" className="hover:text-white transition">Contact</a></li>
                </ul>
              </div>
            </div>

            {/* Newsletter */}
            <div className="bg-white/6 rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <h4 className="text-lg font-semibold">Get exclusive deals</h4>
                <p className="text-sm text-gray-300 mt-2">
                  Subscribe to our newsletter for travel tips, secret deals & new routes.
                </p>
                <form className="mt-4 flex gap-2" onSubmit={(e) => e.preventDefault()}>
                  <input
                    type="email"
                    placeholder="Your email address"
                    required
                    className="flex-1 rounded-lg bg-white/8 placeholder-gray-200 px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-400"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-yellow-400 to-red-400 text-black px-4 py-3 font-semibold hover:scale-[1.02] transition-transform"
                  >
                    <Send className="w-4 h-4" /> Subscribe
                  </button>
                </form>
              </div>

              <div className="mt-6 border-t border-white/6 pt-4 flex items-center justify-between text-sm text-gray-300">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-6 rounded bg-white/8 flex items-center justify-center text-xs">
                    VISA
                  </div>
                  <div className="w-10 h-6 rounded bg-white/8 flex items-center justify-center text-xs">
                    MC
                  </div>
                  <div className="w-10 h-6 rounded bg-white/8 flex items-center justify-center text-xs">
                    UPI
                  </div>
                </div>
                <a href="#" className="hover:underline">
                  Privacy Policy
                </a>
              </div>
            </div>
          </div>

          {/* Footer bottom */}
          <div className="mt-10 border-t border-white/6 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400">
            <p>© {new Date().getFullYear()} Musaffirhoon. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:text-white transition">Terms</a>
              <a href="#" className="hover:text-white transition">Sitemap</a>
              <a href="#" className="hover:text-white transition flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>New Delhi, India</span>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
