import React from "react";
import { motion } from "framer-motion";
import { Camera, Users, Heart, Globe2, Star, Sparkles } from "lucide-react";
import FounderImg from "../assets/founder.jpg";


export default function AboutPageMusaffirhoon() {
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: (i = 1) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.2, duration: 0.8, ease: "easeOut" },
    }),
  };

  return (
    <main className="bg-[#010204] text-white overflow-hidden selection:bg-amber-400 selection:text-black">
      {/* HERO */}
      <section
        className="relative w-full h-[90vh] flex flex-col justify-center items-center text-center px-6 md:px-12 lg:px-24"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(0,0,0,0.8), rgba(0,0,0,0.3)), url('https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=2000&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 backdrop-blur-[3px] bg-black/40"
        ></motion.div>

        <div className="relative z-10 max-w-4xl mx-auto">
          <motion.h1
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-5xl md:text-7xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-amber-400 via-rose-500 to-pink-600 mb-6 tracking-tight"
          >
            The Story Behind <span className="text-white">Musaffirhoon</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
            className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
          >
            Born in <span className="text-amber-400 font-semibold">2022</span>, Musaffirhoon was
            created to redefine travel photography capturing emotion, soul, and the beauty of
            Delhi through an artistic lens.
          </motion.p>
        </div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 flex items-center gap-2 text-gray-400 text-sm animate-pulse"
        >
          <Sparkles className="w-4 h-4 text-amber-400" /> Scroll to discover
        </motion.div>
      </section>

      {/* STORY */}
      <section className="relative py-28 px-6 md:px-12 lg:px-24">
        <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/70 to-[#050505]"></div>
        <div className="relative z-10 grid md:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            variants={fadeUp}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-4xl font-bold text-amber-400 mb-4">
              Our Journey From Passion to Purpose
            </h2>
            <p className="text-gray-300 leading-relaxed text-lg">
              What started as a passion project in the heart of Delhi soon turned into a movement.
              We realized that travelers deserved more than selfies they deserved art that told
              their story.
            </p>
            <p className="text-gray-300 leading-relaxed text-lg">
              Today, Musaffirhoon stands as India’s most trusted travel photography experience,
              blending technology, creativity, and emotion to transform your moments into cinematic
              memories.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/10"
          >
            <img
              src="https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=1600&q=80"
              alt="Our Team"
              className="object-cover w-full h-full hover:scale-110 transition-transform duration-[1800ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent"></div>
            <div className="absolute bottom-4 left-4 text-white text-sm flex items-center gap-2">
              <Camera className="w-5 h-5 text-amber-400" /> The Musaffirhoon Crew
            </div>
          </motion.div>
        </div>
      </section>

      {/* MISSION + VISION */}
      <section className="relative bg-[#08090f] py-28 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517256064527-09c73fc73e47?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center opacity-10"></div>
        <div className="relative z-10 grid md:grid-cols-2 gap-16 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
          {[
            {
              title: "Our Mission",
              color: "text-amber-400",
              text: "To make world-class travel photography accessible to everyone creating authentic, emotional visuals that make your journey timeless.",
            },
            {
              title: "Our Vision",
              color: "text-rose-400",
              text: "To redefine how people experience travel through imagery, expanding Musaffirhoon to every major destination across India and beyond.",
            },
          ].map((card, i) => (
            <motion.div
              key={i}
              initial="hidden"
              whileInView="visible"
              variants={fadeUp}
              custom={i}
              viewport={{ once: true }}
              className="p-10 rounded-3xl bg-gradient-to-br from-white/5 to-white/2 border border-white/10 shadow-xl backdrop-blur-sm hover:border-amber-400/50 transition-all duration-700"
            >
              <h3 className={`text-3xl font-bold mb-4 ${card.color}`}>{card.title}</h3>
              <p className="text-gray-300 leading-relaxed text-lg">{card.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-28 px-6 md:px-12 lg:px-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-[#0c0c12] to-black"></div>
        <div className="relative z-10 max-w-7xl mx-auto">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            variants={fadeUp}
            viewport={{ once: true }}
            className="text-center text-5xl font-bold mb-16 bg-clip-text text-transparent bg-gradient-to-r from-amber-400 via-rose-500 to-pink-600"
          >
            Why Travelers Trust Musaffirhoon
          </motion.h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {[
              {
                icon: <Users className="w-10 h-10 text-amber-400" />,
                title: "Expert Team",
                desc: "Handpicked photographers trained in composition, culture, and human emotion.",
              },
              {
                icon: <Heart className="w-10 h-10 text-rose-400" />,
                title: "Personal Connection",
                desc: "Every shoot feels natural, conversational, and genuinely about you.",
              },
              {
                icon: <Star className="w-10 h-10 text-amber-400" />,
                title: "World-Class Quality",
                desc: "Edited with cinematic tone curves and handcrafted color grading.",
              },
              {
                icon: <Globe2 className="w-10 h-10 text-rose-400" />,
                title: "Global Reputation",
                desc: "Recognized by travelers from 30+ countries, featured in lifestyle magazines.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
                viewport={{ once: true }}
                className="group bg-gradient-to-br from-white/5 to-white/2 p-8 rounded-2xl border border-white/10 hover:border-amber-400/40 shadow-xl transition-transform hover:-translate-y-3 hover:shadow-amber-400/10"
              >
                {item.icon}
                <h4 className="text-xl font-semibold mt-4 mb-2">{item.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-amber-400 via-rose-400 to-pink-500 text-black py-20 text-center relative overflow-hidden">
        <motion.div
          initial={{ scale: 1.3, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center opacity-10"
        ></motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={fadeUp}
          viewport={{ once: true }}
          className="relative z-10"
        >
          <h3 className="text-4xl font-extrabold mb-4">
            Let’s Create Memories That Feel Alive
          </h3>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Turn your travels into art. Book your Musaffirhoon experience today where every frame
            tells your story.
          </p>
          <a
            href="#book"
            className="inline-flex items-center gap-2 bg-black text-white px-8 py-4 rounded-full font-semibold hover:scale-105 transition-transform"
          >
            Book My Shoot
          </a>
        </motion.div>
      </section>

            {/* FOUNDER SECTION */}
      <section className="relative bg-[#050507] py-28 px-6 md:px-12 lg:px-24 overflow-hidden">
        {/* Background Glow + Overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,188,81,0.08)_0%,_transparent_70%)]"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=1800&q=80')] bg-cover bg-center opacity-10"></div>

        <div className="relative z-10 max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          {/* Left: Founder Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative group rounded-3xl overflow-hidden shadow-2xl border border-white/10"
          >
            <img
  src={FounderImg}
  alt="Founder"
  className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
/>

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
            <div className="absolute bottom-4 left-4">
              <h4 className="text-xl font-semibold text-white">Chandra Bhushan</h4>
              <p className="text-sm text-amber-400 italic">Founder & Creative Director</p>
            </div>
          </motion.div>

          {/* Right: Founder Text */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-4xl font-bold text-amber-400">Meet the Visionary Behind Musaffirhoon</h2>
            <p className="text-gray-300 leading-relaxed text-lg">
              <b>Chandra Bhushan</b> founded Musaffirhoon with a single belief that travel stories deserve the same
              artistic value as films. His philosophy blends storytelling, empathy, and visual poetry.
            </p>
            <p className="text-gray-400 leading-relaxed">
              A self-taught photographer and traveler, bhushan has worked across 10+ states in india capturing
              human emotion in its purest form. Under his direction, Musaffirhoon became Delhi’s most
              sought-after travel photography brand within two years.
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-3 gap-6 pt-6 text-center">
              {[
                { number: "500+", label: "Photoshoots" },
                { number: "25+", label: "Cities Covered" },
                { number: "98%", label: "Client Satisfaction" },
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center">
                  <span className="text-3xl font-extrabold text-amber-400">{item.number}</span>
                  <span className="text-sm text-gray-400">{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Core Values */}
        <div className="relative z-10 max-w-5xl mx-auto mt-24 text-center">
          <h3 className="text-3xl font-bold mb-10 bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-rose-500">
            The Values That Drive Us
          </h3>

          <div className="grid sm:grid-cols-3 gap-8">
            {[
              {
                title: "Creativity",
                desc: "Every frame is designed like a story with emotion, color, and light in perfect balance.",
              },
              {
                title: "Trust",
                desc: "Our relationship with travelers is built on authenticity, transparency, and care.",
              },
              {
                title: "Storytelling",
                desc: "We don’t just take pictures we narrate human experiences through art.",
              },
            ].map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
                viewport={{ once: true }}
                className="p-6 rounded-2xl bg-gradient-to-br from-white/5 to-white/1 border border-white/10 hover:border-amber-400/40 shadow-lg transition-transform hover:-translate-y-2"
              >
                <h4 className="text-xl font-semibold mb-2 text-amber-400">{card.title}</h4>
                <p className="text-gray-300 text-sm leading-relaxed">{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}
