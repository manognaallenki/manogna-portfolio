"use client";

export default function Navbar() {
  const link = (href, label) => (
    <a
      href={href}
      className="px-3 py-2 rounded-full hover:bg-brand.light hover:text-brand.dark"
    >
      {label}
    </a>
  );

  return (
    <header className="sticky top-0 z-50 bg-white/70 backdrop-blur border-b">
      <nav className="container flex items-center justify-between h-16">
        <a href="#" className="font-bold text-lg text-brand.primary hover:text-brand.dark">
          Manogna<span className="text-gray-900">.</span>
        </a>
        <div className="hidden sm:flex items-center gap-1">
          {link("#about", "About")}
          {link("#skills", "Skills")}
          {link("#projects", "Projects")}
          {link("#achievements", "Achievements")}
          {link("#contact", "Contact")}
        </div>
      </nav>
    </header>
  );
}
