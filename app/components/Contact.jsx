export default function Contact() {
  return (
    <section id="contact" className="bg-white">
      <div className="container py-16 md:py-24 text-center">
        <h2 className="text-2xl md:text-3xl font-bold">
          Let’s <span className="text-brand.primary">Connect</span>
        </h2>
        <p className="mt-3 text-gray-700">
          Have a project or idea? I’d love to hear about it.
        </p>

        <div className="mt-8 flex flex-col items-center gap-4 text-lg">
          <a href="tel:+917416319913" className="px-5 py-2 rounded-full border border-brand.primary text-brand.primary hover:bg-brand.light">
            📞 7416319913
          </a>
          <a href="mailto:manognaallenki2005@gmail.com" className="px-5 py-2 rounded-full border border-brand.primary text-brand.primary hover:bg-brand.light">
            📧 manognaallenki2005@gmail.com
          </a>
          <a href="https://www.linkedin.com/in/allenki-manogna-a3193337b" target="_blank" className="px-5 py-2 rounded-full border border-brand.primary text-brand.primary hover:bg-brand.light">
            🔗 LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
