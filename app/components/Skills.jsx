const skills = {
  Programming: ["C", "C++", "DS", "OOPC", "Algorithms"],
  Web: ["HTML", "CSS", "JavaScript", "Responsive UI", "Accessibility"],
  Strengths: ["Time Management", "Communication", "Leadership"],
  Languages: ["Telugu", "English"]
};

export default function Skills() {
  return (
    <section id="skills" className="bg-white">
      <div className="container py-16 md:py-24">
        <h2 className="text-2xl md:3xl font-bold">
          My <span className="text-brand.primary">Skills</span>
        </h2>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Object.entries(skills).map(([group, items]) => (
            <div
              key={group}
              className="rounded-2xl border p-5 hover:shadow-soft hover:-translate-y-0.5 transition-all"
            >
              <h3 className="font-semibold text-brand.dark">{group}</h3>
              <ul className="mt-3 space-y-1 text-gray-700">
                {items.map((it) => <li key={it}>• {it}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
