import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Send,
  Building2,
  Mail,
  User2,
  Phone,
  Check,
  Handshake,
  Star,
  HeartHandshake,
  Users,
  Globe2,
  Rocket,
  Award,
} from "lucide-react";

export default function PartnerCollaborationHighEnd() {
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

  const features = [
    {
      icon: <Handshake className="w-6 h-6 text-amber-400" />,
      title: "Collaborate Seamlessly",
      desc: "End-to-end communication & coordination handled by our partner relations team.",
    },
    {
      icon: <Rocket className="w-6 h-6 text-pink-400" />,
      title: "Co-Marketing Support",
      desc: "Get featured on our website, social media & newsletters reaching thousands of travellers.",
    },
    {
      icon: <Users className="w-6 h-6 text-rose-400" />,
      title: "Exclusive Partner Network",
      desc: "Join 50+ hotels, influencers, and brands who trust Musaffirhoon for content creation.",
    },
    {
      icon: <Award className="w-6 h-6 text-yellow-400" />,
      title: "Priority Access & Rewards",
      desc: "Early access to campaigns, shoots & exclusive partner rewards program.",
    },
    {
      icon: <Globe2 className="w-6 h-6 text-sky-400" />,
      title: "Global Exposure",
      desc: "Showcase your brand to international travellers visiting Delhi & Agra.",
    },
    {
      icon: <HeartHandshake className="w-6 h-6 text-emerald-400" />,
      title: "Trusted Collaboration",
      desc: "Transparent deals, ethical content creation, and consistent brand representation.",
    },
  ];

  const partnerCategories = [
    "Hotels & Resorts",
    "Travel Agencies",
    "Tourism Boards",
    "Influencers & Creators",
    "Photographers & Videographers",
    "Lifestyle Brands",
  ];

  const logos = [
    "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Airbnb_Logo_B%C3%A9lo.svg/1280px-Airbnb_Logo_B%C3%A9lo.svg.png",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Expedia_2012_logo.svg/2560px-Expedia_2012_logo.svg.png",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Booking.com_logo.svg/2560px-Booking.com_logo.svg.png",
    "https://upload.wikimedia.org/wikipedia/commons/0/02/TripAdvisor_Logo.svg",
  ];

  return (
    <section className="relative bg-gradient-to-b from-black via-[#0b0c10] to-black text-white py-24 px-6 md:px-12 lg:px-24 overflow-hidden">
      {/* Decorative Background Layers */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,_rgba(255,188,81,0.08),_transparent_70%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_70%,_rgba(255,0,128,0.06),_transparent_70%)]"></div>
      </div>

      {/* Title + Intro */}
      <div className="relative z-10 max-w-5xl mx-auto text-center mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-5xl md:text-6xl font-extrabold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-amber-400 via-pink-500 to-rose-500"
        >
          Partner With <span className="text-white">Musaffirhoon</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="max-w-2xl mx-auto text-gray-400 text-lg"
        >
          Join our growing network of brands, travel agencies, hotels, and creators.  
          Let’s co-create experiences that travellers remember for a lifetime.
        </motion.p>
      </div>

      {/* Why Partner With Us */}
      <div className="relative z-10 max-w-6xl mx-auto mb-20">
        <motion.h3
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-3xl font-bold text-center mb-10"
        >
          Why Partner With Us
        </motion.h3>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i }}
              className="p-6 bg-white/5 border border-white/10 rounded-2xl shadow-lg hover:shadow-2xl hover:bg-white/10 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-black/20 flex items-center justify-center">
                  {f.icon}
                </div>
                <div>
                  <h4 className="font-semibold text-lg mb-1">{f.title}</h4>
                  <p className="text-sm text-gray-400">{f.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Partner Form */}
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-w-4xl mx-auto bg-gradient-to-br from-white/5 to-white/2 backdrop-blur-md p-10 md:p-12 rounded-3xl border border-white/10 shadow-xl"
      >
        <h3 className="text-3xl font-bold mb-6 text-center text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-rose-500">
          Let’s Build Something Great Together
        </h3>

        <div className="grid sm:grid-cols-2 gap-6 mb-6">
          <div className="flex items-center gap-3 bg-black/20 px-4 py-3 rounded-xl">
            <User2 className="w-5 h-5 text-amber-400" />
            <input
              type="text"
              placeholder="Your Full Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
              className="bg-transparent outline-none flex-1 text-gray-200 placeholder-gray-500"
            />
          </div>
          <div className="flex items-center gap-3 bg-black/20 px-4 py-3 rounded-xl">
            <Building2 className="w-5 h-5 text-rose-400" />
            <input
              type="text"
              placeholder="Company / Brand Name"
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
              required
              className="bg-transparent outline-none flex-1 text-gray-200 placeholder-gray-500"
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 mb-6">
          <div className="flex items-center gap-3 bg-black/20 px-4 py-3 rounded-xl">
            <Mail className="w-5 h-5 text-amber-400" />
            <input
              type="email"
              placeholder="Business Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
              className="bg-transparent outline-none flex-1 text-gray-200 placeholder-gray-500"
            />
          </div>
          <div className="flex items-center gap-3 bg-black/20 px-4 py-3 rounded-xl">
            <Phone className="w-5 h-5 text-rose-400" />
            <input
              type="tel"
              placeholder="Phone Number"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="bg-transparent outline-none flex-1 text-gray-200 placeholder-gray-500"
            />
          </div>
        </div>

        <div className="mb-6">
          <textarea
            placeholder="Tell us about your collaboration idea..."
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            required
            rows="5"
            className="w-full bg-black/20 px-4 py-3 rounded-xl text-gray-200 placeholder-gray-500 outline-none resize-none"
          ></textarea>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="submit"
            disabled={sending}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-400 to-rose-500 text-black px-8 py-3 rounded-full font-semibold shadow-md hover:scale-[1.03] transition-transform disabled:opacity-70"
          >
            {sending ? "Sending..." : "Submit Partnership"}
            {!sending && <Send className="w-4 h-4" />}
          </button>

          {success && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 text-emerald-400 text-sm bg-emerald-400/10 px-4 py-2 rounded-full"
            >
              <Check className="w-4 h-4" /> Message Sent Successfully!
            </motion.div>
          )}
        </div>
      </motion.form>

      {/* Partner Categories */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="relative z-10 mt-16 flex flex-wrap justify-center gap-4 text-gray-400 text-sm"
      >
        {partnerCategories.map((p, i) => (
          <span
            key={i}
            className="px-5 py-2 border border-white/10 rounded-full hover:text-amber-400 hover:border-amber-400 transition-all"
          >
            {p}
          </span>
        ))}
      </motion.div>

      {/* Trusted Partners Logo Strip */}
      <div className="relative z-10 mt-20 border-t border-white/10 pt-10">
        <h4 className="text-center text-gray-400 text-sm mb-6">
          Trusted by partners & collaborators worldwide
        </h4>
        <div className="flex justify-center flex-wrap gap-10 opacity-70">
          {logos.map((logo, i) => (
            <img
              key={i}
              src={logo}
              alt={`logo-${i}`}
              className="h-10 md:h-12 object-contain grayscale hover:grayscale-0 transition"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
