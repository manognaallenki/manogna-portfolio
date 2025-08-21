export const metadata = {
  title: "Manogna Allenki | Portfolio",
  description:
    "I'm Allenki Manogna — Computer Science student (SR University) and web designer. Explore my projects, skills, and achievements.",
  icons: { icon: "/profile.png" }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
