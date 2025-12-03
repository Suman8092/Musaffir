import React from "react";
import { Camera, Users, Sparkles, Star, CheckCircle2, Clock, Gift } from "lucide-react";

export default function PackagesPageMusaffirhoon() {
  return (
    <main className="bg-[#050714] text-white min-h-screen">
      {/* HERO */}
      <section
        className="relative w-full bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(0deg, rgba(2,6,23,0.85), rgba(2,6,23,0.65)), url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2000&q=80')",
        }}
      >
        <div className="max-w-6xl mx-auto px-6 lg:px-12 py-28 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-rose-500">
            Discover Our Packages
          </h1>
          <p className="mt-6 text-lg text-gray-300 max-w-2xl mx-auto">
            Choose from our curated photography experiences designed to match your travel style
           whether you’re exploring solo or celebrating love.
          </p>
          <div className="mt-8">
            <a
              href="#plans"
              className="inline-flex items-center gap-2 bg-gradient-to-br from-amber-400 to-rose-500 text-black font-semibold px-6 py-3 rounded-full shadow-lg hover:scale-[1.02] transition-transform"
            >
              Explore Plans
            </a>
          </div>
        </div>
      </section>

      {/* PACKAGES GRID */}
      <section id="plans" className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
        <h2 className="text-3xl font-bold text-amber-400 text-center mb-12">
          Choose Your Perfect Experience
        </h2>

        <div className="grid gap-8 md:grid-cols-3">
          {/* Starter */}
          <div className="group relative rounded-2xl bg-gradient-to-br from-white/3 to-white/1 border border-white/10 hover:border-amber-400/50 p-8 shadow-xl hover:-translate-y-2 transition-transform">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-amber-400">Starter</h3>
              <Camera className="w-6 h-6 text-amber-400" />
            </div>
            <p className="text-gray-300 mb-6">
              Quick 30–45 min shoot for solo travelers at one location.
            </p>
            <ul className="text-gray-300 text-sm space-y-3 mb-6">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400" /> 70+ Photos
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400" /> 5 Edited Shots
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400" /> Delivery: 48 hrs
              </li>
            </ul>
            <div className="text-3xl font-extrabold mb-4">₹999</div>
            <a
              href="#book"
              className="block w-full text-center bg-gradient-to-br from-amber-400 to-rose-500 text-black font-semibold py-3 rounded-full hover:scale-[1.02] transition"
            >
              Book Now
            </a>
          </div>

          {/* Couple */}
          <div className="group relative rounded-2xl bg-gradient-to-br from-white/3 to-white/1 border border-white/10 hover:border-rose-400/50 p-8 shadow-xl hover:-translate-y-2 transition-transform">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-rose-400">Couple</h3>
              <Users className="w-6 h-6 text-rose-400" />
            </div>
            <p className="text-gray-300 mb-6">
              Romantic 60–90 min shoot perfect for pre-wedding or travel couples.
            </p>
            <ul className="text-gray-300 text-sm space-y-3 mb-6">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-rose-400" /> 200+ Photos
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-rose-400" /> 10 Retouched Shots
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-rose-400" /> Delivery: 72 hrs
              </li>
            </ul>
            <div className="text-3xl font-extrabold mb-4">₹2,499</div>
            <a
              href="#book"
              className="block w-full text-center bg-gradient-to-br from-rose-400 to-pink-500 text-black font-semibold py-3 rounded-full hover:scale-[1.02] transition"
            >
              Book Now
            </a>
            <div className="absolute top-4 right-4 bg-rose-500 text-xs font-semibold px-3 py-1 rounded-full text-white shadow-lg">
              Popular
            </div>
          </div>

          {/* Premium */}
          <div className="group relative rounded-2xl bg-gradient-to-br from-white/3 to-white/1 border border-white/10 hover:border-emerald-400/50 p-8 shadow-xl hover:-translate-y-2 transition-transform">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-emerald-400">Premium</h3>
              <Sparkles className="w-6 h-6 text-emerald-400" />
            </div>
            <p className="text-gray-300 mb-6">
              Half-day cinematic experience with multiple locations and video clips.
            </p>
            <ul className="text-gray-300 text-sm space-y-3 mb-6">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Unlimited Locations
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> 20 Retouched Shots
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Priority Editing
              </li>
            </ul>
            <div className="text-3xl font-extrabold mb-4">₹7,999+</div>
            <a
              href="#book"
              className="block w-full text-center bg-gradient-to-br from-emerald-400 to-teal-500 text-black font-semibold py-3 rounded-full hover:scale-[1.02] transition"
            >
              Book Now
            </a>
            <div className="absolute top-4 right-4 bg-emerald-400 text-xs font-semibold px-3 py-1 rounded-full text-black shadow-lg">
              Best Value
            </div>
          </div>
        </div>
      </section>

      {/* COMPARISON TABLE */}
      <section className="w-full bg-[#070918] py-16">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <h2 className="text-3xl font-bold text-center text-amber-400 mb-10">
            Compare Packages
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-white/10 text-left">
              <thead>
                <tr className="bg-white/5">
                  <th className="p-4 font-semibold">Feature</th>
                  <th className="p-4 font-semibold text-center">Starter</th>
                  <th className="p-4 font-semibold text-center">Couple</th>
                  <th className="p-4 font-semibold text-center">Premium</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Duration", "45 min", "90 min", "Half / Full day"],
                  ["Edited Photos", "5", "10", "20+"],
                  ["Locations", "1", "2", "Unlimited"],
                  ["Delivery Time", "48 hrs", "72 hrs", "Priority"],
                  ["Print Add-ons", "Optional", "Optional", "Included"],
                ].map(([feature, s, c, p], i) => (
                  <tr key={i} className="border-t border-white/10 hover:bg-white/5 transition">
                    <td className="p-4">{feature}</td>
                    <td className="p-4 text-center text-gray-300">{s}</td>
                    <td className="p-4 text-center text-gray-300">{c}</td>
                    <td className="p-4 text-center text-gray-300">{p}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ADD-ONS */}
      <section className="max-w-6xl mx-auto px-6 lg:px-12 py-20">
        <h2 className="text-3xl font-bold text-amber-400 mb-10 text-center">
          Custom Add-ons
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              icon: <Gift className="w-6 h-6 text-amber-400" />,
              title: "Printed Albums",
              desc: "Premium matte finish photo books to preserve your memories.",
            },
            {
              icon: <Clock className="w-6 h-6 text-rose-400" />,
              title: "Priority Delivery",
              desc: "Get your edited photos within 12–24 hours of the shoot.",
            },
            {
              icon: <Star className="w-6 h-6 text-emerald-400" />,
              title: "Drone Shots",
              desc: "Aerial footage of your trip for cinematic storytelling.",
            },
          ].map(({ icon, title, desc }, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-gradient-to-br from-white/3 to-white/2 border border-white/10 hover:border-amber-400/40 transition-transform hover:-translate-y-2"
            >
              <div className="flex items-center gap-3 mb-3">
                {icon}
                <h3 className="font-semibold text-lg">{title}</h3>
              </div>
              <p className="text-gray-300 text-sm">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-amber-400 via-rose-400 to-pink-500 text-black py-16 text-center">
        <h2 className="text-4xl font-extrabold mb-4">
          Let’s Capture Your Delhi Story
        </h2>
        <p className="text-lg mb-8 max-w-2xl mx-auto">
          Choose your package or build your own experience with our photography experts.
        </p>
        <a
          href="#book"
          className="inline-block bg-black text-white px-8 py-4 rounded-full font-semibold hover:scale-[1.05] transition-transform"
        >
          Book Now
        </a>
      </section>
    </main>
  );
}
