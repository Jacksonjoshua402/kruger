const highlights = [
  "Custom design & engineering under one roof",
  "State-of-the-art fabrication equipment",
  "Skilled, certified team of professionals",
  "Serving businesses, contractors & individuals",
];

export default function About() {
  return (
    <section id="about" className="bg-steel-900 py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="relative">
          <img
            src="https://z-cdn-media.chatglm.cn/files/c44bb1c0-a307-4977-9b9c-80c254af610c.png?auth_key=1882861064-89557f5e64ee475ba35b0317966bf53d-0-a2027be73092b4da4af32fbd5cdfbe85"
            alt="Krugers installed balustrade project"
            className="w-full object-cover shadow-2xl shadow-black/50"
          />
          <div className="absolute -bottom-6 -right-4 bg-flame-500 px-8 py-6 text-steel-950 sm:-right-6">
            <p className="font-display text-4xl font-bold">2020</p>
            <p className="text-xs font-bold uppercase tracking-widest">Serving Zambia Since</p>
          </div>
          <div className="absolute -left-3 -top-3 h-20 w-20 border-l-4 border-t-4 border-flame-500 sm:-left-5 sm:-top-5" />
        </div>

        <div>
          <p className="mb-3 font-display text-sm font-semibold uppercase tracking-[0.3em] text-flame-500">
            About Us
          </p>
          <h2 className="font-display text-4xl font-bold uppercase leading-tight text-white sm:text-5xl">
            Built on Steel. <br /> Driven by <span className="text-flame-500">Craftsmanship.</span>
          </h2>
          <p className="mt-6 leading-relaxed text-steel-300">
            Based at 18/13 off Simon Mwansa Kapwepwe Road in Lusaka, Krugers Metal Fabrication has
            been delivering precision-crafted metal solutions since 2020. We specialize in custom
            design, engineering, and manufacturing of quality metal products for businesses,
            construction companies, contractors and individuals across Zambia.
          </p>
          <p className="mt-4 leading-relaxed text-steel-300">
            Our team of professionals uses cutting-edge technology and state-of-the-art equipment
            to turn raw steel into durable, beautiful and functional metalwork — from custom gates
            to structural steel and machinery parts.
          </p>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {highlights.map((h) => (
              <li key={h} className="flex items-start gap-3 text-sm text-steel-200">
                <svg
                  className="mt-0.5 h-5 w-5 shrink-0 text-flame-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                {h}
              </li>
            ))}
          </ul>

          <a
            href="#services"
            className="mt-10 inline-block border-2 border-flame-500 px-8 py-3.5 font-display text-sm font-bold uppercase tracking-widest text-flame-500 transition hover:bg-flame-500 hover:text-steel-950"
          >
            Explore Our Services
          </a>
        </div>
      </div>
    </section>
  );
}
