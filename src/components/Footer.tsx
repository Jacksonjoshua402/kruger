export default function Footer() {
  return (
    <footer className="border-t border-steel-800 bg-steel-950">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center bg-flame-500 font-display text-xl font-bold text-steel-950 [clip-path:polygon(0_0,100%_0,100%_75%,75%_100%,0_100%)]">
              K
            </div>
            <div className="leading-tight">
              <p className="font-display text-lg font-semibold uppercase tracking-wider text-white">
                Krugers
              </p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-flame-500">
                Metal Fabrication
              </p>
            </div>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-steel-400">
            Custom design, engineering and manufacturing of quality metal products in Lusaka,
            Zambia — since 2020.
          </p>
        </div>

        <div>
          <h4 className="font-display text-sm font-bold uppercase tracking-widest text-white">
            Quick Links
          </h4>
          <ul className="mt-5 space-y-3 text-sm text-steel-400">
            {[
              ["About Us", "#about"],
              ["Services", "#services"],
              ["Projects", "#projects"],
              ["Why Choose Us", "#why-us"],
              ["Get a Quote", "#contact"],
            ].map(([label, href]) => (
              <li key={href}>
                <a href={href} className="transition hover:text-flame-500">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-bold uppercase tracking-widest text-white">
            Contact
          </h4>
          <ul className="mt-5 space-y-3 text-sm text-steel-400">
            <li>
              <a href="tel:+260955332000" className="transition hover:text-flame-500">
                +260 955 332 000
              </a>
            </li>
            <li>
              <a
                href="mailto:krugersmetalfabrications@gmail.com"
                className="break-words transition hover:text-flame-500"
              >
                krugersmetalfabrications@gmail.com
              </a>
            </li>
            <li>18/13 off Simon Mwansa Kapwepwe Road, Chainda, Lusaka, Zambia, 10101</li>
            <li>
              <a
                href="https://web.facebook.com/Krugersmetal.fabrication"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition hover:text-flame-500"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                @Krugersmetal.fabrication
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-steel-800 py-6 text-center text-xs text-steel-400">
        © {new Date().getFullYear()} Krugers Metal Fabrication. All rights reserved. · Lusaka,
        Zambia
      </div>
    </footer>
  );
}
