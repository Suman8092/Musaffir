import React from "react";
import { MapPin, Camera, Star, Clock, Compass, Navigation, Image, ArrowRight } from "lucide-react";

/**
 * Musaffirhoon - High-end Location Page
 * - Cinematic hero section
 * - Grid of locations with image overlays
 * - Map preview card with interaction
 * - TailwindCSS styling
 * - Lucide-react icons
 */

const LOCATIONS = [
  {
    name: "Qutub Minar",
    image:
      "https://www.alightindia.com/cdn/uploads/postimages/ORIGINAL/Qutub-Minar---The-Tallest-Minaret-of-India--06605c.jpg",
    rating: "4.9",
    duration: "30–45 min",
    highlights: ["Sunset Shots", "Historic Arches", "Golden Light"],
    map: "https://maps.google.com/?q=Qutub+Minar,+Delhi",
  },
  {
    name: "Humayun’s Tomb",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1800&q=80",
    rating: "4.8",
    duration: "1 hr",
    highlights: ["Symmetry", "Gardens", "Cinematic View"],
    map: "https://maps.google.com/?q=Humayun's+Tomb,+Delhi",
  },
  {
    name: "India Gate",
    image:
      "https://s7ap1.scene7.com/is/image/incredibleindia/india-gate-delhi-1-attr-hero?qlt=82&ts=1742159856441",
    rating: "5.0",
    duration: "30 min",
    highlights: ["Evening Light", "Candid Walks", "Long Exposure"],
    map: "https://maps.google.com/?q=India+Gate,+Delhi",
  },
  {
    name: "Lodhi Gardens",
    image:
      "https://lodhigarden.com/wp-content/uploads/2025/04/img_2197.webp",
    rating: "4.7",
    duration: "45 min",
    highlights: ["Nature", "Domes", "Romantic Pathways"],
    map: "https://maps.google.com/?q=Lodhi+Gardens,+Delhi",
  },
  {
    name: "Connaught Place",
    image:
      "https://www.shopkhoj.com/wp-content/uploads/2018/03/CP-1.jpg",
    rating: "4.6",
    duration: "30–60 min",
    highlights: ["Street Vibes", "Modern Architecture", "Candid Frames"],
    map: "https://maps.google.com/?q=Connaught+Place,+Delhi",
  },
  {
    name: "Old Delhi Streets",
    image:
      "https://static2.tripoto.com/media/filter/tst/img/371524/TripDocument/1510079933_22814281_10204197536256357_4611011609782787460_n.jpg",
    rating: "4.9",
    duration: "1–1.5 hr",
    highlights: ["Market Colors", "Human Stories", "Cultural Chaos"],
    map: "https://maps.google.com/?q=Chandni+Chowk,+Delhi",
  },
];

export default function LocationPageMusaffirhoon() {
  return (
    <main className="bg-[#050714] text-white min-h-screen">
      {/* HERO SECTION */}
      <section
        className="relative w-full bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(0,0,0,0.7), rgba(0,0,0,0.4)), url('https://images.unsplash.com/photo-1596205250164-3af0f2f4e7b8?auto=format&fit=crop&w=2000&q=80')",
        }}
      >
        <div className="max-w-6xl mx-auto px-6 lg:px-12 py-28 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-rose-500">
            Explore Delhi’s Iconic Photography Locations
          </h1>
          <p className="mt-6 text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
            From majestic monuments to bustling streets Musaffirhoon takes you to Delhi’s most
            photogenic destinations where every frame tells a story.
          </p>
          <div className="mt-8">
            <a
              href="#locations"
              className="inline-flex items-center gap-2 bg-gradient-to-br from-amber-400 to-rose-500 text-black font-semibold px-6 py-3 rounded-full shadow-lg hover:scale-[1.02] transition-transform"
            >
              Discover Locations
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* LOCATIONS GRID */}
      <section id="locations" className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
        <h2 className="text-3xl font-bold text-amber-400 mb-10 text-center">
          Featured Spots for Perfect Shots
        </h2>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {LOCATIONS.map((loc, i) => (
            <article
              key={i}
              className="group relative rounded-3xl overflow-hidden shadow-2xl bg-white/5 border border-white/10 hover:border-amber-400/30 transition-transform hover:-translate-y-2"
            >
              <div className="relative">
                <img
                  src={loc.image}
                  alt={loc.name}
                  className="w-full h-64 object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

                {/* Overlay Info */}
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-xl font-bold mb-1">{loc.name}</h3>
                  <div className="flex items-center gap-3 text-sm text-gray-300">
                    <MapPin className="w-4 h-4 text-amber-400" />
                    Delhi, India
                  </div>
                </div>
              </div>

              {/* Details */}
              <div className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2 text-sm text-gray-300">
                    <Star className="w-4 h-4 text-amber-400" /> {loc.rating}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-300">
                    <Clock className="w-4 h-4 text-rose-400" /> {loc.duration}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {loc.highlights.map((h, j) => (
                    <span
                      key={j}
                      className="px-3 py-1 rounded-full text-xs bg-white/5 border border-white/10 text-gray-200"
                    >
                      {h}
                    </span>
                  ))}
                </div>

                <div className="flex justify-between items-center">
                  <a
                    href={loc.map}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-amber-400 hover:text-rose-400 transition text-sm"
                  >
                    <Navigation className="w-4 h-4" />
                    View on Map
                  </a>
                  <a
                    href="#book"
                    className="inline-flex items-center gap-2 bg-gradient-to-br from-amber-400 to-rose-500 text-black px-4 py-2 rounded-full font-semibold hover:scale-105 transition-transform text-sm"
                  >
                    Book Shoot
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* MAP PREVIEW SECTION */}
      <section className="w-full py-20 bg-gradient-to-br from-[#04050a] to-[#070717]">
        <div className="max-w-6xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl font-bold text-amber-400 mb-4">Shoot Locations Map</h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Delhi is filled with hidden gems for photography from narrow alleys to wide
              boulevards. Our photographers know the perfect spots, light angles, and crowd timings
              to make your shoot effortless.
            </p>

            <ul className="space-y-3 text-gray-300">
              <li className="flex items-center gap-3">
                <Camera className="w-5 h-5 text-rose-400" /> Guided Shoot Assistance
              </li>
              <li className="flex items-center gap-3">
                <Compass className="w-5 h-5 text-amber-400" /> Real-time Location Coordination
              </li>
              <li className="flex items-center gap-3">
                <Image className="w-5 h-5 text-emerald-400" /> Tested & Approved Spots
              </li>
            </ul>
          </div>

          <div className="rounded-3xl overflow-hidden shadow-xl border border-white/10">
            <iframe
              title="Delhi map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14005.699624028364!2d77.2089852!3d28.6139391!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd1e27c6b2db%3A0xe16679a8b3a4deda!2sIndia%20Gate!5e0!3m2!1sen!2sin!4v1699909055000!5m2!1sen!2sin"
              className="w-full h-[400px] border-none"
              loading="lazy"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="bg-gradient-to-r from-amber-400 via-rose-400 to-pink-500 text-black py-16 text-center">
        <h2 className="text-4xl font-extrabold mb-4">
          Ready to Capture Delhi’s Magic?
        </h2>
        <p className="text-lg mb-8 max-w-2xl mx-auto">
          Pick your dream location and let Musaffirhoon’s team create stunning visuals that tell
          your story.
        </p>
        <a
          href="#book"
          className="inline-block bg-black text-white px-8 py-4 rounded-full font-semibold hover:scale-[1.05] transition-transform"
        >
          Book Your Shoot
        </a>
      </section>
    </main>
  );
}
