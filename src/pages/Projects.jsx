// PortfolioPageMusaffirhoon.jsx
import React, { useMemo, useState } from "react";
import {
  Search,
  X,
  ArrowLeft,
  ArrowRight,
  Download,
  Filter,
  Tag,
  Camera,
} from "lucide-react";

/**
 * High-end Portfolio page for Musaffirhoon
 * - Tailwind CSS utilities used
 * - Uses simple stateful lightbox modal (no external deps)
 * - Replace image URLs with your own hi-res images for best realism
 */

const GALLERY = [
  {
    id: 1,
    title: "Qutub Minar Sunset",
    location: "Qutub Complex, Delhi",
    photographer: "Aarav",
    tags: ["landmark", "sunset"],
    src: "https://i.redd.it/rzq9vj426jnc1.jpeg",
  },
  {
    id: 2,
    title: "Havelis & Lanes",
    location: "Old Delhi",
    photographer: "Meera",
    tags: ["street", "portrait"],
    src: "https://res.cloudinary.com/purnesh/image/upload/w_540,f_auto,q_auto:eco,c_limit/b-11697533906684.jpg",
  },
  {
    id: 3,
    title: "Monument Reflections",
    location: "Humayun's Tomb",
    photographer: "Rohit",
    tags: ["architecture", "reflection"],
    src: "https://i0.wp.com/www.johncaplisphotography.com/wp-content/uploads/2021/03/129A1680_81-blend-reduced-size-2.jpg?fit=2499%2C1694&ssl=1",
  },
  {
    id: 4,
    title: "Couple at the Gates",
    location: "Red Fort",
    photographer: "Anjali",
    tags: ["couple", "portrait"],
    src: "https://www.shutterstock.com/image-photo/asian-young-woman-tourist-leading-260nw-1392198656.jpg",
  },
  {
    id: 5,
    title: "Rohini Morning",
    location: "Rohini Streets",
    photographer: "Aarav",
    tags: ["street", "morning"],
    src: "https://images.unsplash.com/photo-1482192505345-5655af888cc4?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: 6,
    title: "Palace Shadows",
    location: "Lodhi Gardens",
    photographer: "Meera",
    tags: ["nature", "architecture"],
    src: "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: 7,
    title: "Candid Traveler",
    location: "Connaught Place",
    photographer: "Rohit",
    tags: ["candid", "portrait"],
    src: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: 8,
    title: "Riverside Golden Hour",
    location: "Yamuna View",
    photographer: "Anjali",
    tags: ["sunset", "landscape"],
    src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=80",
  },
];

function TagPill({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm transition ${
        active
          ? "bg-amber-400 text-black shadow-lg"
          : "bg-white/6 text-gray-200 hover:bg-white/8"
      }`}
    >
      <Tag className="w-4 h-4" />
      {children}
    </button>
  );
}

export default function PortfolioPageMusaffirhoon() {
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState("");
  const [sortBy, setSortBy] = useState("latest"); // latest | popular | photographer
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const tags = useMemo(() => {
    const s = new Set();
    GALLERY.forEach((g) => g.tags.forEach((t) => s.add(t)));
    return Array.from(s);
  }, []);

  // filter + search + sort
  const filtered = useMemo(() => {
    let items = GALLERY.filter((g) => {
      const matchesTag = activeTag ? g.tags.includes(activeTag) : true;
      const matchesQuery =
        !query ||
        g.title.toLowerCase().includes(query.toLowerCase()) ||
        g.location.toLowerCase().includes(query.toLowerCase()) ||
        g.photographer.toLowerCase().includes(query.toLowerCase());
      return matchesTag && matchesQuery;
    });

    if (sortBy === "photographer") {
      items = items.sort((a, b) => a.photographer.localeCompare(b.photographer));
    } else if (sortBy === "popular") {
      // mock popularity: by id desc/asc (replace with real metric)
      items = items.sort((a, b) => a.id - b.id);
    } else {
      items = items.sort((a, b) => b.id - a.id); // latest by id
    }

    return items;
  }, [query, activeTag, sortBy]);

  const openLightbox = (index) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const prevLightbox = () =>
    setLightboxIndex((i) => (i === 0 ? filtered.length - 1 : i - 1));
  const nextLightbox = () =>
    setLightboxIndex((i) => (i === filtered.length - 1 ? 0 : i + 1));

  return (
    <main className="bg-[#060814] text-white min-h-screen">
      {/* HERO */}
      <section
        className="w-full bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(2,6,23,0.8), rgba(2,6,23,0.5)), url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2000&q=80')",
        }}
      >
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12 py-24 text-center">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="p-3 rounded-full bg-gradient-to-br from-amber-400 to-rose-500 text-black">
              <Camera className="w-5 h-5" />
            </div>
            <div className="text-left">
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
                Portfolio Real shoots, Real people
              </h1>
              <p className="text-gray-300 mt-2 max-w-2xl mx-auto">
                Curated collection of locations, candid portraits and cinematic travel shoots from Delhi.
                Click any image to explore full resolution and download options.
              </p>
            </div>
          </div>

          {/* Search + Filters */}
          <div className="mt-8 flex flex-col lg:flex-row items-center gap-4 justify-center">
            <div className="flex items-center gap-2 bg-white/6 rounded-full px-3 py-2 w-full lg:w-[540px]">
              <Search className="w-4 h-4 text-gray-200" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by title, location or photographer"
                className="bg-transparent outline-none text-gray-100 w-full placeholder-gray-300"
              />
              {query && (
                <button onClick={() => setQuery("")} className="text-gray-300 px-2">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden sm:flex gap-2">
                <TagPill active={activeTag === ""} onClick={() => setActiveTag("")}>
                  All
                </TagPill>
                {tags.map((t) => (
                  <TagPill
                    key={t}
                    active={activeTag === t}
                    onClick={() => setActiveTag((prev) => (prev === t ? "" : t))}
                  >
                    {t}
                  </TagPill>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    setSortBy((s) =>
                      s === "latest" ? "popular" : s === "popular" ? "photographer" : "latest"
                    )
                  }
                  className="inline-flex items-center gap-2 bg-white/6 px-3 py-2 rounded-full text-sm hover:bg-white/8"
                  title="Toggle sort"
                >
                  <Filter className="w-4 h-4" />
                  <span className="hidden sm:inline">
                    {sortBy === "latest" ? "Latest" : sortBy === "popular" ? "Popular" : "Photographer"}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY — masonry-ish responsive grid using CSS columns for realistic feel */}
      <section className="max-w-screen-xl mx-auto px-4 lg:px-12 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-amber-400">Featured Works</h2>
          <div className="text-sm text-gray-300">{filtered.length} results</div>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {filtered.map((item, idx) => (
            <article
              key={item.id}
              className="break-inside-avoid relative rounded-2xl overflow-hidden mb-4 group cursor-pointer"
              onClick={() => openLightbox(idx)}
              aria-hidden="true"
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="w-full object-cover rounded-2xl transform group-hover:scale-105 transition duration-500"
                style={{ aspectRatio: "3/4" }}
              />

              {/* overlay meta */}
              <div className="absolute left-4 bottom-4 right-4 p-3 rounded-lg bg-gradient-to-t from-black/60 via-black/20 to-transparent backdrop-blur-sm opacity-0 group-hover:opacity-100 transition">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-semibold">{item.title}</h3>
                    <p className="text-xs text-gray-300">{item.location} • {item.photographer}</p>
                  </div>
                  <div className="flex gap-2">
                    {item.tags.slice(0, 2).map((t) => (
                      <span key={t} className="px-2 py-1 text-xs rounded-full bg-white/6 text-gray-200">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* LIGHTBOX MODAL */}
      {lightboxIndex !== null && filtered[lightboxIndex] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={closeLightbox}
        >
          <div
            className="max-w-[1200px] w-full mx-auto relative rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeLightbox}
              className="absolute right-4 top-4 z-50 inline-flex items-center justify-center p-2 rounded-full bg-black/50 hover:bg-black/40"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="bg-black">
              <img
                src={filtered[lightboxIndex].src}
                alt={filtered[lightboxIndex].title}
                className="w-full h-[70vh] object-contain bg-black"
              />
            </div>

            <div className="p-6 bg-gradient-to-t from-black/70 to-transparent flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold">{filtered[lightboxIndex].title}</h3>
                <p className="text-sm text-gray-300">
                  {filtered[lightboxIndex].location} • Photographer: {filtered[lightboxIndex].photographer}
                </p>
                <div className="flex gap-2 mt-3">
                  {filtered[lightboxIndex].tags.map((t) => (
                    <span key={t} className="px-2 py-1 rounded-full bg-white/6 text-sm text-gray-200">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3 ml-auto">
                <a
                  href={filtered[lightboxIndex].src}
                  target="_blank"
                  rel="noreferrer"
                  download
                  className="inline-flex items-center gap-2 bg-white/6 hover:bg-white/8 px-4 py-2 rounded-full text-sm"
                >
                  <Download className="w-4 h-4" /> Download
                </a>

                <button
                  onClick={prevLightbox}
                  className="inline-flex items-center justify-center p-3 rounded-full bg-white/6 hover:bg-white/8"
                  aria-label="Previous"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>

                <button
                  onClick={nextLightbox}
                  className="inline-flex items-center justify-center p-3 rounded-full bg-white/6 hover:bg-white/8"
                  aria-label="Next"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FOOTER CTA */}
      <section className="w-full py-12 bg-gradient-to-br from-[#04050a] to-[#070717] mt-12">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h4 className="text-lg font-bold">Loved these shots?</h4>
            <p className="text-sm text-gray-300">Book a personalized shoot or request a custom portfolio.</p>
          </div>

          <div className="flex gap-3">
            <a
              href="#book"
              className="inline-flex items-center gap-2 bg-amber-400 text-black px-5 py-3 rounded-full font-semibold"
            >
              Book a Shoot
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-white/10 px-5 py-3 rounded-full text-gray-200"
            >
              Contact
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
