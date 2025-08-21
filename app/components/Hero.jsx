import Image from "next/image";

export default function Hero() {
  return (
    <section className="bg-brand.light">
      <div className="container py-20 md:py-28 text-center">
        <div className="mx-auto w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-white shadow-soft hover:scale-105 transition-transform">
          <Image
            src="/profile.png"
            alt="Manogna Allenki"
            width={192}
            height={192}
            className="object-cover w-full h-full"
            priority
          />
        </div>

        <h1 className="mt-6 text-3xl md:text-5xl font-bold">
          Hi, I’m <span className="text-brand.primary">Manogna Allenki</span>
        </h1>
        <p className="mt-3 text-lg md:text-xl text-gray-600">
          Web Designing • Computer Science student @ SR University (B.Tech 3rd year, GPA 9.03/10)
        </p>
        <p className="mt-2 text-base md:text-lg text-gray-700">
          Designing with clarity, building with purpose.
        </p>

        <div className="mt-8 flex items-center justify-center gap-4">
          <a
            href="#projects"
            className="px-6 py-3 rounded-full bg-brand.primary text-white font-semibold hover:bg-brand.dark hover:shadow-soft hover:-translate-y-0.5 transition-all"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-6 py-3 rounded-full border border-brand.primary text-brand.primary hover:bg-white hover:shadow-soft hover:-translate-y-0.5 transition-all"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}
