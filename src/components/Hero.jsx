import React from "react";
import { Camera, Film, MapPin, Star, Heart, Clock } from "lucide-react";
import { Link } from "react-router-dom";

export default function HeroTravel() {
  const colors = {
    primaryDark: "#161F31",
    primaryBlue: "#114770",
    accent1: "#EC8132",
    accent2: "#FAA72E",
    white: "#FFFFFF",
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-24 md:pt-28">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center -z-20"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80')",
        }}
      />

      {/* Dark + brand gradient overlay */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(180deg, rgba(22,31,49,0.94) 0%, rgba(22,31,49,0.9) 30%, rgba(22,31,49,0.96) 100%)",
        }}
      />

      {/* Glow circles for depth */}
      <div className="absolute -top-32 left-[-80px] w-72 h-72 rounded-full bg-[rgba(250,167,46,0.09)] blur-3xl -z-10" />
      <div className="absolute bottom-[-120px] right-[-80px] w-80 h-80 rounded-full bg-[rgba(17,71,112,0.4)] blur-3xl -z-10" />

      {/* Content */}
      <div className="relative text-center text-white px-4 max-w-6xl">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] mb-4 bg-white/10 border border-white/15">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span>Delhi & Agra · On-location Photo & Video Experiences</span>
        </div>

        {/* Heading */}
        <h1 className="text-4xl md:text-[3.2rem] lg:text-[3.8rem] font-extrabold mb-4 leading-tight">
          <span className="block">Turn Your Journey Into</span>
          <span
            className="block mt-1 bg-clip-text text-transparent"
            style={{
              backgroundImage: `linear-gradient(90deg, ${colors.accent1}, ${colors.accent2})`,
            }}
          >
            Cinematic Memories
          </span>
        </h1>

        {/* Subtext */}
        <p className="text-sm md:text-lg mb-8 text-gray-200 max-w-3xl mx-auto">
          Musaffirhoon captures your story across Delhi & Agra with professional photographers, 
          filmmakers, and drone pilots so you can stop worrying about pictures and just live the moment.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap justify-center gap-4 mb-6">
          <Link
            to="/book"
            className="font-semibold py-3 px-7 rounded-full text-sm md:text-base shadow-xl inline-flex items-center justify-center"
            style={{
              backgroundImage: `linear-gradient(90deg, ${colors.accent1}, ${colors.accent2})`,
              color: colors.primaryDark,
            }}
          >
            Book My Shoot
          </Link>

          <Link
            to="/packages"
            className="font-semibold py-3 px-7 rounded-full text-sm md:text-base inline-flex items-center justify-center border"
            style={{
              borderColor: "rgba(255,255,255,0.7)",
              color: colors.white,
            }}
          >
            View Packages
          </Link>
        </div>

        {/* Quick stats line */}
        <p className="text-[11px] md:text-xs text-gray-300 mb-10">
          500+ shoots • Average rating{" "}
          <span className="inline-flex items-center gap-1">
            <Star size={13} className="text-yellow-400" /> 4.9/5
          </span>{" "}
          • Free reschedule within 24 hours • GST invoice available
        </p>

        {/* Feature strip */}
        <div className="grid md:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {/* Card 1 */}
          <div className="rounded-2xl px-5 py-4 text-left bg-white/5 border border-white/10 backdrop-blur-md">
            <div className="flex items-center gap-3 mb-2">
              <div className="h-9 w-9 flex items-center justify-center rounded-xl bg-white/10">
                <Camera size={20} />
              </div>
              <h3 className="text-sm font-semibold">Signature Delhi Shots</h3>
            </div>
            <p className="text-xs md:text-sm text-gray-200">
              Curated routes covering India Gate, Lodhi Garden, Old Delhi streets and hidden corners 
              that tourists usually miss.
            </p>
          </div>

          {/* Card 2 */}
          <div className="rounded-2xl px-5 py-4 text-left bg-white/5 border border-white/10 backdrop-blur-md">
            <div className="flex items-center gap-3 mb-2">
              <div className="h-9 w-9 flex items-center justify-center rounded-xl bg-white/10">
                <Film size={20} />
              </div>
              <h3 className="text-sm font-semibold">Cinematic Films</h3>
            </div>
            <p className="text-xs md:text-sm text-gray-200">
              Short travel films with smooth movement, natural sound, and color grading 
              that looks straight out of a movie.
            </p>
          </div>

          {/* Card 3 */}
          <div className="rounded-2xl px-5 py-4 text-left bg-white/5 border border-white/10 backdrop-blur-md">
            <div className="flex items-center gap-3 mb-2">
              <div className="h-9 w-9 flex items-center justify-center rounded-xl bg-white/10">
                <MapPin size={20} />
              </div>
              <h3 className="text-sm font-semibold">End-to-End Support</h3>
            </div>
            <p className="text-xs md:text-sm text-gray-200">
              Location guidance, best time suggestions, local logistics help and 
              WhatsApp support from enquiry to delivery.
            </p>
          </div>
        </div>

        {/* Steps row */}
        <div className="mt-8 max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-center gap-3 md:gap-6 text-[11px] md:text-xs text-gray-200">
            <div className="inline-flex items-center gap-2">
              <span className="h-6 w-6 rounded-full flex items-center justify-center text-[11px] font-bold"
                style={{ backgroundColor: colors.white, color: colors.primaryBlue }}
              >
                1
              </span>
              <span>Choose city & package</span>
            </div>
            <span className="hidden md:inline"></span>
            <div className="inline-flex items-center gap-2">
              <span className="h-6 w-6 rounded-full flex items-center justify-center text-[11px] font-bold"
                style={{ backgroundColor: colors.white, color: colors.primaryBlue }}
              >
                2
              </span>
              <span>Share your date & vibe</span>
            </div>
            <span className="hidden md:inline"></span>
            <div className="inline-flex items-center gap-2">
              <span className="h-6 w-6 rounded-full flex items-center justify-center text-[11px] font-bold"
                style={{ backgroundColor: colors.white, color: colors.primaryBlue }}
              >
                3
              </span>
              <span>Just show up we handle the rest</span>
            </div>
          </div>
        </div>

        {/* Tiny bottom icons for extra feel */}
        <div className="mt-8 flex items-center justify-center gap-4 text-[11px] text-gray-300">
          <div className="flex items-center gap-2">
            <Heart size={13} className="text-rose-400" />
            <span>Perfect for couples & families</span>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <Clock size={13} className="text-emerald-400" />
            <span>Delivery in 3–5 working days</span>
          </div>
        </div>
      </div>
    </section>
  );
}
