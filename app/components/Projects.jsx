const projects = [
  {
    name: "DILSE",
    tech: ["HTML", "CSS", "JavaScript"],
    desc:
      "A website concept where physically and mentally handicapped people can sell their handmade products to support their income.",
    links: []
  },
  {
    name: "Public Portable Toilets — Improvement Idea",
    tech: ["UX", "Research", "Design Thinking"],
    desc:
      "Concept to improve cleanliness, comfort, and maintainability of public portable toilets through better layout and usage flows.",
    links: []
  }
];

export default function Projects() {
  return (
    <section id="projects" className="bg-brand.light">
      <div className="container py-16 md:py-24">
        <h2 className="text-2xl md:text-3xl font-bold">
          Featured <span className="text-brand.primary">Projects</span>
        </h2>

        <div className="mt-8 grid md:grid-cols-2 gap-6">
          {projects.map((p) => (
            <article
              key={p.name}
              className="rounded-2xl bg-white border p-6 hover:shadow-soft hover:-translate-y-1 transition-all"
            >
              <h3 className="text-xl font-semibold">{p.name}</h3>
              <p className="mt-2 text-gray-700">{p.desc}</p>
              {p.tech?.length ? (
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="text-sm px-3 py-1 rounded-full bg-brand.light text-brand.dark border"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
