const services = [
  {
    title: "Custom Gates",
    tag: "Our Specialty",
    description:
      "Bespoke driveway, security and ornamental gates designed to your exact specifications — combining security, durability and striking design.",
    image:
      "https://z-cdn-media.chatglm.cn/files/47bd4969-1a61-4bad-b42c-b6ca98fec0bd.jpg?auth_key=1882861064-f492af5ecf7c4c4db97d34a6fcfbba4b-0-8f276c1cc85acfd8c3f6c45dedc5d5a3",
  },
  {
    title: "Structural Steel",
    description:
      "Fabrication and erection of steel structures, trusses, frames and supports for residential, commercial and industrial construction projects.",
    image:
      "https://images.pexels.com/photos/31197870/pexels-photo-31197870.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=800",
  },
  {
    title: "Machinery Parts",
    description:
      "Precision manufacturing and repair of machinery components — keeping your equipment running with fast, accurate replacement parts.",
    image:
      "https://images.pexels.com/photos/7018175/pexels-photo-7018175.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=800",
  },
  {
    title: "Architectural Metalwork",
    description:
      "Staircases, balustrades, railings, burglar bars and decorative features that add strength and elegance to any building.",
    image:
      "https://z-cdn-media.chatglm.cn/files/ac46fb81-136c-4601-95f8-7df50a663672.png?auth_key=1882861064-b65ccff35c9d433cbfb6c2dc01ff6c08-0-10e9f8a5dc9fe8a677724ff4610a866a",
  },
  {
    title: "Welding Services",
    description:
      "Professional MIG, TIG and arc welding for fabrication, repairs and modifications — done right the first time by experienced welders.",
    image:
      "https://z-cdn-media.chatglm.cn/files/76b7ec9c-9848-462e-918d-3b5533adef0b.jpg?auth_key=1882861064-2c3f98b1521c47ef8df83a2e7149d763-0-2dfba9781f5f535e374441fc6be1b742",
  },
  {
    title: "Custom Design & Engineering",
    description:
      "From concept sketches to finished product — we design, engineer and fabricate one-of-a-kind metal products tailored to your needs.",
    image:
      "https://images.pexels.com/photos/15332313/pexels-photo-15332313.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=800",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-steel-950 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 max-w-2xl">
          <p className="mb-3 font-display text-sm font-semibold uppercase tracking-[0.3em] text-flame-500">
            What We Do
          </p>
          <h2 className="font-display text-4xl font-bold uppercase leading-tight text-white sm:text-5xl">
            Full-Service <span className="text-flame-500">Metal Fabrication</span>
          </h2>
          <p className="mt-5 text-steel-300">
            From heavy structural steel to fine architectural detail, we handle every stage of the
            job — design, engineering, fabrication and installation.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <article
              key={s.title}
              className="group relative overflow-hidden border border-steel-800 bg-steel-900 transition hover:border-flame-500/60"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={s.image}
                  alt={s.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-steel-900 via-transparent to-transparent" />
                {s.tag && (
                  <span className="absolute left-4 top-4 bg-flame-500 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-steel-950">
                    {s.tag}
                  </span>
                )}
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-semibold uppercase tracking-wide text-white group-hover:text-flame-500">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-steel-400">{s.description}</p>
                <a
                  href="#contact"
                  className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-flame-500 transition group-hover:gap-3"
                >
                  Request a Quote
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
