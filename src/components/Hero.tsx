export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://z-cdn-media.chatglm.cn/files/76b7ec9c-9848-462e-918d-3b5533adef0b.jpg?auth_key=1882861064-2c3f98b1521c47ef8df83a2e7149d763-0-2dfba9781f5f535e374441fc6be1b742"
          alt="Welder at work with sparks flying in a Krugers Metal Fabrication workshop"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-steel-950 via-steel-950/85 to-steel-950/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-steel-950 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-28 pb-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="mb-5 inline-flex items-center gap-2 border border-flame-500/40 bg-flame-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-flame-500">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-flame-500" />
            Lusaka, Zambia · Est. 2020
          </p>
          <h1 className="font-display text-5xl font-bold uppercase leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Precision-Crafted <span className="text-flame-500">Metal</span> Solutions
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-steel-300">
            Krugers Metal Fabrication is a leading metal fabrication company specializing in
            custom design, engineering and manufacturing of quality metal products — powered by
            cutting-edge technology and state-of-the-art equipment.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="bg-flame-500 px-8 py-4 font-display text-sm font-bold uppercase tracking-widest text-steel-950 transition hover:bg-flame-400"
            >
              Get a Free Quote
            </a>
            <a
              href="#projects"
              className="border border-steel-400/40 px-8 py-4 font-display text-sm font-bold uppercase tracking-widest text-white transition hover:border-flame-500 hover:text-flame-500"
            >
              View Our Work
            </a>
          </div>

          <div className="mt-14 grid max-w-lg grid-cols-3 divide-x divide-steel-700/60 border-y border-steel-700/60">
            {[
              { value: "6+", label: "Years of Experience" },
              { value: "500+", label: "Projects Delivered" },
              { value: "100%", label: "Quality Guaranteed" },
            ].map((s) => (
              <div key={s.label} className="px-4 py-5 text-center first:pl-0">
                <p className="font-display text-3xl font-bold text-flame-500">{s.value}</p>
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-steel-400">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
