const projects = [
  {
    title: "KUMWITU Luxury Apartments Gate",
    category: "Custom Gates",
    description:
      "Leaf-pattern ornamental design, powder-coated black steel, motorized ready.",
    image:
      "https://z-cdn-media.chatglm.cn/files/47bd4969-1a61-4bad-b42c-b6ca98fec0bd.jpg?auth_key=1882861064-f492af5ecf7c4c4db97d34a6fcfbba4b-0-8f276c1cc85acfd8c3f6c45dedc5d5a3",
  },
  {
    title: "Chifwema — CNC Laser-Cut Balustrade",
    category: "Architectural Metalwork",
    description:
      "Steel balcony balustrade with CNC laser-cut pattern, duplex installation.",
    image:
      "https://z-cdn-media.chatglm.cn/files/ac46fb81-136c-4601-95f8-7df50a663672.png?auth_key=1882861064-b65ccff35c9d433cbfb6c2dc01ff6c08-0-10e9f8a5dc9fe8a677724ff4610a866a",
  },
  {
    title: "Chifwema — Steel Awning & Balcony",
    category: "Architectural Metalwork",
    description:
      "CNC laser-cut awning with ornamental panels, balcony detail view.",
    image:
      "https://z-cdn-media.chatglm.cn/files/c44bb1c0-a307-4977-9b9c-80c254af610c.png?auth_key=1882861064-89557f5e64ee475ba35b0317966bf53d-0-a2027be73092b4da4af32fbd5cdfbe85",
  },
  {
    title: "Industrial Security Gate",
    category: "Custom Gates",
    description:
      "4-panel gate with vertical bars, brick masonry piers installation.",
    image:
      "https://z-cdn-media.chatglm.cn/files/1a572244-5324-4c01-98a6-31dd691d6950.png?auth_key=1882861064-aff022d73c57417995c8ab2d7f1f2dc9-0-93ed5c0c4bc1135501e2b504ce3fb23c",
  },
  {
    title: "Louver-Style Security Window",
    category: "Steel Windows",
    description:
      "Horizontal louver guards, ventilation + security, powder-coated finish.",
    image:
      "https://z-cdn-media.chatglm.cn/files/8734e750-43d9-41e7-aa1d-3cd084e2bb4c.png?auth_key=1882861064-2c3f98b1521c47ef8df83a2e7149d763-0-d13113d409662fd622382c62e184ad73",
  },
  {
    title: "Sliding Security Grille — Open View",
    category: "Steel Windows",
    description:
      "Half-open sliding panel demonstrating smooth operation functionality.",
    image:
      "https://z-cdn-media.chatglm.cn/files/492c2b90-844b-4f1c-883b-5eaadd6748e1.png?auth_key=1882861064-96bb10f9ab334def929af325854f9bfc-0-ad58b3a8fb153679cc1d23b96bb6bb0b",
  },
  {
    title: "Multi-Window Installation",
    category: "Steel Windows",
    description: "Consistent louver-style windows across building facade.",
    image:
      "https://z-cdn-media.chatglm.cn/files/1834b330-6247-46f3-8fd5-6396036d8e55.png?auth_key=1882861064-2c5d99cad800400f810ff68438a5d810-0-3ed0a153271ac37f2cd419158d401699",
  },
  {
    title: "Grid-Pattern Security Grille",
    category: "Steel Windows",
    description:
      "Multi-panel sliding structure with grid design, clean modern look.",
    image:
      "https://z-cdn-media.chatglm.cn/files/c65b996f-80f4-4381-b931-2b0890e2b6f5.png?auth_key=1882861064-a4e881721867499d8344d9f9edc9ab21-0-f45b82811d0a4511612b65b419a37693",
  },
  {
    title: "Commercial Steel Framework",
    category: "Structural Steel",
    description: "Load-bearing steel structure for commercial construction.",
    image: "https://picsum.photos/seed/krugers-steel-frame/600/400.jpg",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="bg-steel-900 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="mb-3 font-display text-sm font-semibold uppercase tracking-[0.3em] text-flame-500">
              Our Work
            </p>
            <h2 className="font-display text-4xl font-bold uppercase leading-tight text-white sm:text-5xl">
              Recent <span className="text-flame-500">Projects</span>
            </h2>
            <p className="mt-5 text-steel-300">
              A snapshot of the work we do every day. Follow us on Facebook to see our latest
              project photos straight from the workshop.
            </p>
          </div>
          <a
            href="https://web.facebook.com/Krugersmetal.fabrication"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-steel-700 px-6 py-3 font-display text-xs font-bold uppercase tracking-widest text-white transition hover:border-flame-500 hover:text-flame-500"
          >
            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
            More on Facebook
          </a>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <figure key={p.title} className="group relative overflow-hidden">
              <img
                src={p.image}
                alt={p.title}
                loading="lazy"
                className="h-72 w-full object-cover transition duration-500 group-hover:scale-110"
              />
              <figcaption className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/85 via-black/25 to-transparent p-6">
                <p className="text-[11px] font-bold uppercase tracking-widest text-flame-500">
                  {p.category}
                </p>
                <p className="mt-1 font-display text-lg font-semibold uppercase text-white">
                  {p.title}
                </p>
                <p className="mt-1 text-sm text-steel-200">{p.description}</p>
              </figcaption>
              <div className="absolute inset-0 border-2 border-flame-500 opacity-0 transition group-hover:opacity-100" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
