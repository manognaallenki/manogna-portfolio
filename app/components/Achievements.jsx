const achievements = [
  {
    title: "AD-WAR competition",
    org: "MAQUEST – The Marketing Club, SR University",
    note: "Excelled in AD-WAR, showcasing creativity and marketing instincts."
  },
  {
    title: "Battle of Brilliance — 41-day coding challenge",
    org: "Coding Club, SR University",
    note: "Successfully completed — a journey of continuous learning and perseverance."
  },
  {
    title: "Ideation Camp (2 days)",
    org: "SR University",
    note: "Participated and developed concepts through problem-solving and teamwork."
  },
  {
    title: "Ventura 2025 — Top 5 Shortlist",
    org: "SR University",
    note: "Shortlisted in Top 5 for pitching DILSE platform idea."
  }
];

export default function Achievements() {
  return (
    <section id="achievements" className="container py-16 md:py-24">
      <h2 className="text-2xl md:text-3xl font-bold">
        Achievements & <span className="text-brand.primary">Highlights</span>
      </h2>

      <div className="mt-8 grid md:grid-cols-2 gap-6">
        {achievements.map((a) => (
          <div
            key={a.title}
            className="rounded-2xl border p-5 hover:shadow-soft hover:-translate-y-0.5 transition-all"
          >
            <h3 className="font-semibold">{a.title}</h3>
            <p className="text-sm text-gray-600">{a.org}</p>
            <p className="mt-2 text-gray-700">{a.note}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
