import { useState, type FormEvent } from "react";

const contactItems = [
  {
    label: "Phone / WhatsApp",
    value: "+260 955 332 000",
    href: "tel:+260955332000",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
      />
    ),
  },
  {
    label: "Email",
    value: "krugersmetalfabrications@gmail.com",
    href: "mailto:krugersmetalfabrications@gmail.com",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
      />
    ),
  },
  {
    label: "Workshop Location",
    value: "18/13 off Simon Mwansa Kapwepwe Road, Chainda, Lusaka, Zambia, 10101",
    href: "https://www.google.com/maps/search/?api=1&query=Simon+Mwansa+Kapwepwe+Road+Chainda+Lusaka+Zambia",
    icon: (
      <>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
        />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </>
    ),
  },
  {
    label: "Working Hours",
    value: "Mon – Sat: 07:30 – 17:30",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    ),
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", service: "Custom Gates", message: "" });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Quote Request: ${form.service} — ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nPhone: ${form.phone}\nService Needed: ${form.service}\n\nProject Details:\n${form.message}`
    );
    window.location.href = `mailto:krugersmetalfabrications@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="bg-steel-900 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 max-w-2xl">
          <p className="mb-3 font-display text-sm font-semibold uppercase tracking-[0.3em] text-flame-500">
            Get In Touch
          </p>
          <h2 className="font-display text-4xl font-bold uppercase leading-tight text-white sm:text-5xl">
            Request a <span className="text-flame-500">Free Quote</span>
          </h2>
          <p className="mt-5 text-steel-300">
            Tell us about your project and we'll get back to you with a competitive quote and a
            realistic timeline.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-5">
          <div className="space-y-6 lg:col-span-2">
            {contactItems.map((item) => (
              <div key={item.label} className="flex gap-4 border border-steel-800 bg-steel-950/60 p-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-flame-500/10 text-flame-500">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    {item.icon}
                  </svg>
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-steel-400">
                    {item.label}
                  </p>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="mt-1 block break-words text-sm font-semibold text-white transition hover:text-flame-500"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="mt-1 text-sm font-semibold text-white">{item.value}</p>
                  )}
                </div>
              </div>
            ))}

            <a
              href="https://web.facebook.com/Krugersmetal.fabrication"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 border border-steel-800 bg-[#1877F2]/10 p-5 text-sm font-bold uppercase tracking-widest text-[#6ea8f7] transition hover:border-[#1877F2]"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              Follow Us on Facebook
            </a>
          </div>

          <form onSubmit={handleSubmit} className="border border-steel-800 bg-steel-950/60 p-8 lg:col-span-3">
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-steel-400">
                  Your Name *
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="John Banda"
                  className="w-full border border-steel-700 bg-steel-900 px-4 py-3 text-sm text-white placeholder-steel-400/50 outline-none transition focus:border-flame-500"
                />
              </div>
              <div>
                <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-steel-400">
                  Phone Number *
                </label>
                <input
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+260 ..."
                  className="w-full border border-steel-700 bg-steel-900 px-4 py-3 text-sm text-white placeholder-steel-400/50 outline-none transition focus:border-flame-500"
                />
              </div>
            </div>

            <div className="mt-6">
              <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-steel-400">
                Service Needed
              </label>
              <select
                value={form.service}
                onChange={(e) => setForm({ ...form, service: e.target.value })}
                className="w-full border border-steel-700 bg-steel-900 px-4 py-3 text-sm text-white outline-none transition focus:border-flame-500"
              >
                <option>Custom Gates</option>
                <option>Structural Steel</option>
                <option>Machinery Parts</option>
                <option>Architectural Metalwork</option>
                <option>Welding Services</option>
                <option>Custom Design & Engineering</option>
                <option>Other</option>
              </select>
            </div>

            <div className="mt-6">
              <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-steel-400">
                Project Details *
              </label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Describe your project — dimensions, materials, deadlines..."
                className="w-full resize-none border border-steel-700 bg-steel-900 px-4 py-3 text-sm text-white placeholder-steel-400/50 outline-none transition focus:border-flame-500"
              />
            </div>

            <button
              type="submit"
              className="mt-8 w-full bg-flame-500 py-4 font-display text-sm font-bold uppercase tracking-widest text-steel-950 transition hover:bg-flame-400"
            >
              Send Quote Request
            </button>
            <p className="mt-3 text-center text-xs text-steel-400">
              Submitting opens your email app — or simply WhatsApp us at{" "}
              <a href="https://wa.me/260955332000" className="font-semibold text-flame-500">
                +260 955 332 000
              </a>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
