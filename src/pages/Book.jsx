// BookingPageBrand.jsx
import React, { useMemo, useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Clock, Percent, Send, Check, X, Info } from "lucide-react";

/**
 * BookingPageBrand.jsx
 * Version: themed dropdowns + modal styling to match page colors.
 */

function BrandSelect({ value, onChange, options = [], placeholder = "Select", brandStyles = {}, colors = {} }) {
  const [open, setOpen] = useState(false);
  const [highlight, setHighlight] = useState(-1);
  const rootRef = useRef(null);

  useEffect(() => {
    function onDoc(e) {
      if (!rootRef.current) return;
      if (!rootRef.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  useEffect(() => setHighlight(-1), [open, options]);

  function toggle() { setOpen(o => !o); }
  function select(val) { onChange(val); setOpen(false); }

  function onKey(e) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setHighlight(h => Math.min(h + 1, options.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlight(h => Math.max(h - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (open && highlight >= 0) select(options[highlight].value);
      else setOpen(true);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  }

  const selectedLabel = options.find(o => o.value === value)?.label;

  return (
    <div ref={rootRef} className="relative w-full" onKeyDown={onKey}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={toggle}
        className="w-full px-3 py-2 rounded-md flex items-center justify-between outline-none"
        style={{
          border: `1px solid ${brandStyles.subtleBorder || "rgba(255,255,255,0.06)"}`,
          background: brandStyles.cardBgDark || "rgba(255,255,255,0.02)",
          color: brandStyles.textColor || "#e9eef6",
        }}
      >
        <span className="text-sm text-left min-w-0 truncate">
          {selectedLabel || placeholder}
        </span>

        <svg className={`w-4 h-4 transform transition-transform ${open ? "rotate-180" : ""}`} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M5 8l5 5 5-5" stroke={brandStyles.headingColor || "#114770"} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      {open && (
        <ul
          role="listbox"
          tabIndex={-1}
          className="absolute left-0 right-0 mt-2 max-h-56 overflow-auto rounded-lg shadow-lg z-50 py-1"
          style={{
            background: brandStyles.cardBgDark || "rgba(15,26,42,0.98)",
            border: `1px solid ${brandStyles.subtleBorder || "rgba(255,255,255,0.06)"}`
          }}
        >
          {options.map((opt, i) => {
            const isHighlighted = i === highlight;
            const isSelected = opt.value === value;
            return (
              <li
                key={opt.value}
                role="option"
                aria-selected={isSelected}
                onMouseEnter={() => setHighlight(i)}
                onMouseLeave={() => setHighlight(-1)}
                onClick={() => select(opt.value)}
                className="px-3 py-2 cursor-pointer select-none text-sm flex items-center justify-between"
                style={{
                  background: isHighlighted ? "linear-gradient(90deg, rgba(236,129,50,0.08), rgba(250,167,46,0.04))" : "transparent",
                  color: isSelected ? (brandStyles.headingColor || "#114770") : (brandStyles.textColor || "#e9eef6"),
                }}
              >
                <span className="truncate">{opt.label}</span>
                {isSelected && (
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12l4 4L19 6" stroke={colors.primaryBlue || "#114770"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default function BookingPageBrand({ onSubmitEndpoint = null }) {
  const colors = {
    primaryDark: "#161F31",
    primaryBlue: "#114770",
    accent1: "#EC8132",
    accent2: "#FAA72E",
    white: "#FFFFFF",
  };

  const PACKAGES = [
    { id: "starter", title: "Starter — Landmark", price: 999, desc: "30–45 min • ~50 photos" },
    { id: "couple", title: "Couple — Romance", price: 2499, desc: "60–90 min • ~200 photos" },
    { id: "cinema", title: "Cinematic — Day", price: 7999, desc: "Half/Full day • Film + photos" },
  ];
  const ADDONS = [
    { id: "drone", title: "Drone Clips", price: 2500 },
    { id: "priority", title: "Priority Edit (24h)", price: 1500 },
    { id: "album", title: "Premium Album", price: 3500 },
  ];
  const GST_PERCENT = 18;

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    packageId: "",
    date: "",
    time: "",
    guests: 0,
    notes: "",
    coupon: "",
    addons: {},
  });

  const [ui, setUi] = useState({
    topError: "",
    loading: false,
    showConfirm: false,
    bookingRef: "",
    showSuccess: false,
  });

  // Pricing helpers
  const basePrice = useMemo(() => {
    const p = PACKAGES.find((p) => p.id === form.packageId);
    return p ? p.price : 0;
  }, [form.packageId]);

  const addonsSelected = useMemo(() => ADDONS.filter(a => !!form.addons[a.id]), [form.addons]);
  const addonsTotal = useMemo(() => addonsSelected.reduce((s, a) => s + a.price, 0), [addonsSelected]);

  const discount = useMemo(() => {
    if (!form.coupon) return 0;
    return form.coupon.trim().toUpperCase() === "WELCOME10" ? Math.round((basePrice + addonsTotal) * 0.1) : 0;
  }, [form.coupon, basePrice, addonsTotal]);

  const taxable = Math.max(0, basePrice + addonsTotal - discount);
  const taxes = taxable > 0 ? Math.round((taxable * GST_PERCENT) / 100) : 0;
  const total = taxable + taxes;

  // Helpers
  function updateField(k, v) { setForm(s => ({ ...s, [k]: v })); }
  function toggleAddon(id) { setForm(s => ({ ...s, addons: { ...s.addons, [id]: !s.addons[id] } })); }

  function validate() {
    if (!form.name.trim()) return "Please enter your full name.";
    if (!form.email.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) return "Please enter a valid email.";
    if (!form.packageId) return "Please select a package.";
    if (!form.date) return "Please select a date.";
    if (!form.time) return "Please select a time.";
    return "";
  }

  function handleReserve(e) {
    e?.preventDefault?.();
    setUi(u => ({ ...u, topError: "" }));
    const v = validate();
    if (v) {
      setUi(u => ({ ...u, topError: v }));
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    setUi(u => ({ ...u, showConfirm: true }));
  }

  async function confirmAndSend() {
    setUi(u => ({ ...u, loading: true, topError: "" }));
    try {
      const payload = {
        customer: { name: form.name, email: form.email, phone: form.phone },
        booking: {
          city: form.city, packageId: form.packageId, date: form.date, time: form.time,
          guests: form.guests, addons: addonsSelected.map(a => ({ id: a.id, title: a.title, price: a.price })),
          coupon: form.coupon, notes: form.notes
        },
        pricing: { basePrice, addonsTotal, discount, taxes, total },
        createdAt: new Date().toISOString(),
      };

      if (onSubmitEndpoint) {
        const res = await fetch(onSubmitEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error("Network error");
      } else {
        await new Promise(r => setTimeout(r, 900));
      }

      const ref = `MSF-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
      setUi(u => ({ ...u, loading: false, showConfirm: false, bookingRef: ref, showSuccess: true }));
      setForm(s => ({ ...s, name: "", email: "", phone: "", notes: "", coupon: "", packageId: "", addons: {} }));
    } catch (err) {
      console.error(err);
      setUi(u => ({ ...u, loading: false, topError: "Failed to create booking — please try again." }));
    }
  }

  // Inline brand styles (added dark card bg for popups & dropdown menu)
  const brandStyles = {
    pageBg: `linear-gradient(180deg, ${colors.primaryDark} 0%, #0f1a2a 100%)`,
    heroAccent: `linear-gradient(90deg, ${colors.accent1}, ${colors.accent2})`,
    ctaGradient: `linear-gradient(90deg, ${colors.accent1}, ${colors.accent2})`,
    cardBg: `${colors.white}`, // keep for white-based cards if needed
    // dark card used for dropdowns & modals to match page
    cardBgDark: "rgba(15,26,42,0.95)",
    headingColor: colors.primaryBlue,
    textColor: "#e9eef6",
    subtleBorder: "rgba(255,255,255,0.06)",
  };

  const money = (n) => `₹${(n || 0).toLocaleString()}`;

  return (
    <main style={{ background: brandStyles.pageBg }} className="min-h-screen py-12 px-4 mt-20">
      <div className="max-w-10xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 style={{ color: brandStyles.headingColor }} className="text-3xl md:text-4xl font-extrabold">Book a Shoot Delhi & Agra</h1>
            <p style={{ color: brandStyles.textColor }} className="text-sm mt-1">Cinematic photos & videos. Permits, drone, priority edits available.</p>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <div className="text-sm" style={{ color: brandStyles.textColor }}>
              Need help? <a href="mailto:hello@musaffirhoon.com" style={{ color: colors.accent2 }} className="underline">hello@musaffirhoon.com</a>
            </div>
            <a href="tel:+919065655960" style={{ background: brandStyles.ctaGradient, color: "#ffffff" }} className="px-3 py-2 rounded-md font-semibold">+91 90656 55960</a>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* FORM */}
          <form onSubmit={handleReserve} className="lg:col-span-8 rounded-2xl p-6"
            style={{
              background: brandStyles.cardBgDark,
              border: `1px solid ${brandStyles.subtleBorder}`,
              backdropFilter: "blur(6px)"
            }}>
            {ui.topError && <div className="text-sm text-red-400 mb-4">{ui.topError}</div>}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex flex-col">
                <span className="text-xs" style={{ color: brandStyles.textColor }}>Full name *</span>
                <input value={form.name} onChange={(e) => updateField("name", e.target.value)} placeholder="Your full name"
                  className="px-3 py-2 rounded-md outline-none" style={{ border: `1px solid ${brandStyles.subtleBorder}`, background: "transparent", color: colors.white }} />
              </label>

              <label className="flex flex-col">
                <span className="text-xs" style={{ color: brandStyles.textColor }}>Email *</span>
                <input value={form.email} onChange={(e) => updateField("email", e.target.value)} type="email" placeholder="you@company.com"
                  className="px-3 py-2 rounded-md outline-none" style={{ border: `1px solid ${brandStyles.subtleBorder}`, background: "transparent", color: colors.white }} />
              </label>

              <label className="flex flex-col">
                <span className="text-xs" style={{ color: brandStyles.textColor }}>Phone</span>
                <input value={form.phone} onChange={(e) => updateField("phone", e.target.value)} placeholder="+91 9xxxxxxxxx"
                  className="px-3 py-2 rounded-md outline-none" style={{ border: `1px solid ${brandStyles.subtleBorder}`, background: "transparent", color: colors.white }} />
              </label>

              <label className="flex flex-col">
                <span className="text-xs" style={{ color: brandStyles.textColor }}>City</span>

                <BrandSelect
                  value={form.city}
                  onChange={(v) => updateField("city", v)}
                  placeholder="Select a city"
                  options={[
                    { value: "delhi", label: "Delhi" },
                    { value: "agra", label: "Agra" },
                    { value: "combo", label: "Delhi + Agra" },
                  ]}
                  brandStyles={brandStyles}
                  colors={colors}
                />
              </label>

              <label className="flex flex-col">
                <span className="text-xs" style={{ color: brandStyles.textColor }}>Package *</span>

                <BrandSelect
                  value={form.packageId}
                  onChange={(v) => updateField("packageId", v)}
                  placeholder="Select a package"
                  options={PACKAGES.map(p => ({ value: p.id, label: `${p.title} — ₹${p.price.toLocaleString()}` }))}
                  brandStyles={brandStyles}
                  colors={colors}
                />
              </label>

              <label className="flex flex-col">
                <span className="text-xs" style={{ color: brandStyles.textColor }}>Date *</span>
                <div className="relative">
                  <input type="date" value={form.date} onChange={(e) => updateField("date", e.target.value)}
                    className="px-3 py-2 rounded-md outline-none w-full" style={{ border: `1px solid ${brandStyles.subtleBorder}`, background: "transparent", color: colors.white }} />
                  <Calendar className="absolute right-3 top-3" color={colors.white} />
                </div>
              </label>

              <label className="flex flex-col">
                <span className="text-xs" style={{ color: brandStyles.textColor }}>Time *</span>
                <div className="relative">
                  <input type="time" value={form.time} onChange={(e) => updateField("time", e.target.value)}
                    className="px-3 py-2 rounded-md outline-none w-full" style={{ border: `1px solid ${brandStyles.subtleBorder}`, background: "transparent", color: colors.white }} />
                  <Clock className="absolute right-3 top-3" color={colors.white} />
                </div>
              </label>
{/*booking section*/}
              <label className="flex flex-col sm:col-span-2">
  <span className="text-xs" style={{ color: brandStyles.textColor }}>Guests</span>

  <input
    type="number"
    min={1}
    max={12}
    value={form.guests}
    onChange={(e) => {
      // clamp immediately while typing
      const raw = Number(e.target.value);
      const clamped = Number.isNaN(raw) ? 1 : Math.min(12, Math.max(1, raw));
      updateField("guests", clamped);
    }}
    onBlur={(e) => {
      // ensure something valid remains when field loses focus
      const raw = Number(e.target.value);
      if (!raw || Number.isNaN(raw)) updateField("guests", 1);
      else updateField("guests", Math.min(12, Math.max(1, raw)));
    }}
    onWheel={(e) => {
      // prevent accidental wheel changes by blurring the input
      e.currentTarget.blur();
    }}
    className="px-3 py-2 rounded-md outline-none"
    style={{ border: `1px solid ${brandStyles.subtleBorder}`, background: "transparent", color: colors.white }}
  />
  <div className="text-xs mt-1" style={{ color: "#9fb9d6" }}>
  Note: <span className="text-red-500">Bookings allow 1–12 guests. For more guests, please place another booking.</span>
</div>


</label>


              <label className="flex flex-col sm:col-span-2">
                <span className="text-xs" style={{ color: brandStyles.textColor }}>Notes (optional)</span>
                <textarea rows={4} value={form.notes} onChange={(e) => updateField("notes", e.target.value)}
                  className="px-3 py-2 rounded-md outline-none" style={{ border: `1px solid ${brandStyles.subtleBorder}`, background: "transparent", color: colors.white }} placeholder="Style, meeting point, props..." />
              </label>
            </div>

            {/* Add-ons */}
            <div className="mt-4 border-t pt-4" style={{ borderColor: brandStyles.subtleBorder }}>
              <div className="flex items-center justify-between">
                <div className="text-sm font-medium" style={{ color: brandStyles.textColor }}>Add-ons</div>
                <div className="text-xs" style={{ color: "#bcd3ea" }}>Optional</div>
              </div>

              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ADDONS.map(a => {
                  const active = !!form.addons[a.id];
                  return (
                    <label key={a.id} className={`flex items-center gap-3 px-3 py-3 rounded-lg cursor-pointer`} style={{
                      background: active ? "rgba(236,129,50,0.08)" : "transparent",
                      border: `1px solid ${active ? colors.accent2 : brandStyles.subtleBorder}`
                    }}>
                      <input type="checkbox" checked={active} onChange={() => toggleAddon(a.id)} aria-label={`Addon ${a.title}`} />
                      <div className="flex-1 text-sm" style={{ color: brandStyles.textColor }}>
                        <div className="font-medium">{a.title}</div>
                        <div className="text-xs" style={{ color: "#bcd3ea" }}>₹{a.price.toLocaleString()}</div>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Coupon & Reserve */}
            <div className="mt-6 flex flex-col sm:flex-row items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-2 rounded-md" style={{ background: "transparent", border: `1px solid ${brandStyles.subtleBorder}` }}>
                <Percent color={colors.white} />
                <input placeholder="Coupon (WELCOME10)" value={form.coupon} onChange={(e) => updateField("coupon", e.target.value)}
                  className="outline-none bg-transparent text-white text-sm" />
              </div>

              <div className="ml-auto flex items-center gap-3">
                <button type="submit" className="inline-flex items-center gap-2 px-4 py-2 rounded-md font-semibold"
                  style={{ background: brandStyles.ctaGradient, color: "#ffffff" }}>
                  <Send /> Reserve slot
                </button>
                <button type="#" onClick={() => updateField("paymentMethod", "pay_later")} className="px-3 py-2 rounded-md border" style={{ borderColor: brandStyles.subtleBorder, color: colors.white }}>Pay later</button>
              </div>
            </div>
          </form>

          {/* SUMMARY */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24">
              <div className="rounded-2xl p-5" style={{ background: brandStyles.cardBgDark, border: `1px solid ${brandStyles.subtleBorder}` }}>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs" style={{ color: "#bcd3ea" }}>Selected package</div>
                    <div className="text-lg font-semibold" style={{ color: brandStyles.headingColor }}>
                      {form.packageId ? PACKAGES.find(p => p.id === form.packageId)?.title : "—"}
                    </div>
                    <div className="text-xs" style={{ color: "#9fb9d6", marginTop: 4 }}>
                      {form.packageId ? PACKAGES.find(p => p.id === form.packageId)?.desc : "Choose a package to see details"}
                    </div>
                  </div>
                  <div className="text-xl font-bold" style={{ color: brandStyles.headingColor }}>
                    {basePrice > 0 ? money(basePrice) : "—"}
                  </div>
                </div>

                <div className="mt-4 text-sm" style={{ color: "#cfe3f6" }}>
                  {basePrice > 0 && <div className="flex justify-between"><span>Base</span><span>{money(basePrice)}</span></div>}
                  {addonsTotal > 0 && <div className="flex justify-between mt-1"><span>Add-ons</span><span>{money(addonsTotal)}</span></div>}
                  {discount > 0 && <div className="flex justify-between mt-1"><span>Discount</span><span style={{ color: "#b9f0d6" }}>-{money(discount)}</span></div>}
                  {taxes > 0 && <div className="flex justify-between mt-1"><span>GST ({GST_PERCENT}%)</span><span>{money(taxes)}</span></div>}
                  {basePrice === 0 && addonsTotal === 0 && <div className="mt-2 text-xs" style={{ color: "#9fb9d6" }}>Select a package or add-ons to see pricing.</div>}
                </div>

                <div className="mt-4 border-t pt-4 flex items-center justify-between" style={{ borderColor: brandStyles.subtleBorder }}>
                  <div>
                    <div className="text-xs" style={{ color: "#bcd3ea" }}>Total</div>
                    <div className="text-2xl font-bold" style={{ color: brandStyles.headingColor }}>{(total > 0) ? money(total) : "—"}</div>
                  </div>
                  <button onClick={() => setUi(u => ({ ...u, showConfirm: true }))} className="px-4 py-2 rounded-md font-semibold" style={{ background: brandStyles.ctaGradient, color: "#ffffff" }}>
                    Checkout
                  </button>
                </div>

                <div className="mt-4 text-xs" style={{ color: "#9fb9d6" }}>
                  <Info className="inline-block mr-2" /> Secure payments • GST invoice available
                </div>
              </div>

              <div className="mt-6 rounded-2xl p-4" style={{ background: brandStyles.cardBgDark, border: `1px solid ${brandStyles.subtleBorder}` }}>
                <div className="flex items-center gap-3">
                  <div style={{ width: 44, height: 44, borderRadius: 10, background: "rgba(236,129,50,0.12)", display: "flex", alignItems: "center", justifyContent: "center", color: colors.accent1, fontWeight: 700 }}>★</div>
                  <div>
                    <div style={{ color: brandStyles.headingColor, fontWeight: 600 }}>Trusted team</div>
                    <div style={{ color: "#9fb9d6", fontSize: 13 }}>500+ shoots • 4.9 avg rating</div>
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2" style={{ color: "#cfe3f6", fontSize: 13 }}>
                  <div className="flex items-center gap-2">✔ Insured crew</div>
                  <div className="flex items-center gap-2">✔ Permit handling</div>
                  <div className="flex items-center gap-2">✔ Fast delivery</div>
                  <div className="flex items-center gap-2">✔ Corporate billing</div>
                </div>
              </div>

              <div className="mt-6 text-center">
                <a href={`https://wa.me/919065655960`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-full" style={{ border: `1px solid ${colors.accent2}`, color: colors.accent2 }}>
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </aside>
        </div>

        {/* Confirm Modal */}
        <AnimatePresence>
          {ui.showConfirm && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.6)" }} onClick={() => setUi(u => ({ ...u, showConfirm: false }))} />
              <motion.div initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 8, opacity: 0 }} className="relative z-10 w-full max-w-2xl rounded-2xl p-6" style={{ background: brandStyles.cardBgDark, border: `1px solid ${brandStyles.subtleBorder}`, color: brandStyles.textColor }}>
                <div className="flex items-start justify-between">
                  <div>
                    <h3 style={{ color: brandStyles.headingColor, fontWeight: 700 }}>Confirm Booking</h3>
                    <p style={{ color: "#9fb9d6", marginTop: 6 }}>Review your booking and confirm. We'll email details & next steps.</p>
                  </div>
                  <button onClick={() => setUi(u => ({ ...u, showConfirm: false }))} className="p-2 rounded-md hover:bg-white/5"><X color="#cfe3f6" /></button>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
                  <div className="text-xs" style={{ color: "#9fb9d6" }}>Name</div><div style={{ color: brandStyles.textColor }}>{form.name || "—"}</div>
                  <div className="text-xs" style={{ color: "#9fb9d6" }}>Email</div><div style={{ color: brandStyles.textColor }}>{form.email || "—"}</div>
                  <div className="text-xs" style={{ color: "#9fb9d6" }}>City</div><div style={{ color: brandStyles.textColor }} className="capitalize">{form.city}</div>
                  <div className="text-xs" style={{ color: "#9fb9d6" }}>Package</div><div style={{ color: brandStyles.textColor }}>{form.packageId ? PACKAGES.find(p => p.id === form.packageId)?.title : "—"}</div>
                  <div className="text-xs" style={{ color: "#9fb9d6" }}>Date & Time</div><div style={{ color: brandStyles.textColor }}>{form.date || "—"} {form.time ? `• ${form.time}` : ""}</div>
                  <div className="text-xs" style={{ color: "#9fb9d6" }}>Add-ons</div><div style={{ color: brandStyles.textColor }}>{addonsSelected.length ? addonsSelected.map(a => a.title).join(", ") : "None"}</div>
                  <div className="text-xs" style={{ color: "#9fb9d6" }}>Notes</div><div style={{ color: brandStyles.textColor }}>{form.notes || "—"}</div>
                </div>

                <div className="mt-5 border-t pt-4 flex items-center justify-end gap-3" style={{ borderColor: brandStyles.subtleBorder }}>
                  <button onClick={() => setUi(u => ({ ...u, showConfirm: false }))} className="px-4 py-2 rounded-md border" style={{ borderColor: brandStyles.subtleBorder, color: brandStyles.textColor }}>Edit</button>
                  <button onClick={confirmAndSend} disabled={ui.loading} className="px-5 py-2 rounded-md font-semibold" style={{ background: brandStyles.ctaGradient, color: "#ffffff" }}>
                    {ui.loading ? "Processing..." : `Confirm & Book ${total > 0 ? money(total) : ""}`}
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Success Modal */}
        <AnimatePresence>
          {ui.showSuccess && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.6)" }} />
              <motion.div initial={{ scale: 0.98 }} animate={{ scale: 1 }} exit={{ scale: 0.98 }} className="relative z-10 w-full max-w-md rounded-2xl p-6" style={{ background: brandStyles.cardBgDark, border: `1px solid ${brandStyles.subtleBorder}`, color: brandStyles.textColor }}>
                <div className="flex items-start gap-3">
                  <div style={{ background: "rgba(69,176,131,0.12)", borderRadius: 12, padding: 8 }}>
                    <Check style={{ color: "#2b9a6a" }} />
                  </div>
                  <div>
                    <h3 style={{ color: brandStyles.headingColor, fontWeight: 700 }}>Booking Confirmed</h3>
                    <p style={{ color: "#9fb9d6", marginTop: 6 }}>Reference <strong style={{ color: brandStyles.textColor }}>{ui.bookingRef}</strong></p>
                    <p style={{ color: "#9fb9d6", marginTop: 8 }}>We've sent a confirmation to your email with photographer contact & instructions.</p>
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-3">
                  <a href={`/booking/${ui.bookingRef}`} className="inline-flex items-center gap-2 px-4 py-2 rounded-md" style={{ background: brandStyles.ctaGradient, color: "#ffffff" }}>View booking</a>
                  <button onClick={() => setUi(u => ({ ...u, showSuccess: false, bookingRef: "" }))} className="px-4 py-2 rounded-md border" style={{ borderColor: brandStyles.subtleBorder, color: brandStyles.textColor }}>Close</button>
                  <a href={`mailto:hello@musaffirhoon.com?subject=Booking%20${ui.bookingRef}`} className="ml-auto text-sm" style={{ color: "#9fb9d6", textDecoration: "underline" }}>Contact support</a>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
