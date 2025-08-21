export default function Footer() {
  return (
    <footer className="border-t">
      <div className="container py-6 text-sm text-gray-600 flex items-center justify-between">
        <p>© {new Date().getFullYear()} Manogna Allenki</p>
        <p className="text-gray-500">Built with Next.js & Tailwind</p>
      </div>
    </footer>
  );
}
