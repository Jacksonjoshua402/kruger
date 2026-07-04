const reasons = [
  {
    title: "Faster Turnaround",
    description:
      "We know downtime costs money. Our streamlined workshop processes get your project fabricated, finished and delivered on schedule — every time.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M13 10V3L4 14h7v7l9-11h-7z"
      />
    ),
  },
  {
    title: "Custom Designs",
    description:
      "No off-the-shelf compromises. Every gate, structure and part is designed and engineered around your exact requirements and taste.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
      />
    ),
  },
  {
    title: "Uncompromising Quality",
    description:
      "Cutting-edge technology, quality steel and rigorous standards on every weld. We build metalwork that lasts for decades, not seasons.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
      />
    ),
  },
  {
    title: "For Every Client",
    description:
      "Homeowners, contractors, construction companies and businesses — we scale our service to fit projects of any size and budget.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
      />
    ),
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="relative overflow-hidden bg-steel-950 py-24">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "url('https://images.pexels.com/photos/37517093/pexels-photo-37517093.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1080&w=1920')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 max-w-2xl">
          <p className="mb-3 font-display text-sm font-semibold uppercase tracking-[0.3em] text-flame-500">
            The Krugers Difference
          </p>
          <h2 className="font-display text-4xl font-bold uppercase leading-tight text-white sm:text-5xl">
            Why Clients <span className="text-flame-500">Choose Us</span>
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r, i) => (
            <div
              key={r.title}
              className="border border-steel-800 bg-steel-900/80 p-7 transition hover:-translate-y-1 hover:border-flame-500/60"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center bg-flame-500/10 text-flame-500">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    {r.icon}
                  </svg>
                </div>
                <span className="font-display text-4xl font-bold text-steel-800">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold uppercase tracking-wide text-white">
                {r.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-steel-400">{r.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-6 border border-flame-500/30 bg-gradient-to-r from-flame-500/10 via-steel-900 to-steel-900 p-8 sm:flex-row sm:p-10">
          <div>
            <h3 className="font-display text-2xl font-bold uppercase text-white sm:text-3xl">
              Have a project in mind?
            </h3>
            <p className="mt-2 text-steel-300">
              Get a free, no-obligation quote today. We respond fast.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <a
              href="https://wa.me/260955332000"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] px-6 py-3.5 font-display text-sm font-bold uppercase tracking-widest text-steel-950 transition hover:brightness-110"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp Us
            </a>
            <a
              href="#contact"
              className="bg-flame-500 px-6 py-3.5 font-display text-sm font-bold uppercase tracking-widest text-steel-950 transition hover:bg-flame-400"
            >
              Get a Quote
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
