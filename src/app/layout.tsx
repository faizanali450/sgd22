import React from "react";
import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "WanderScape",
  description: "Travel with Next.js 15 + TailwindCSS",
};

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="en">
      <body>
        {/* Navbar */}
        <header className="fixed top-0 w-full bg-white/70 backdrop-blur-md shadow-md z-50">
          <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
            <h1 className="text-2xl font-extrabold text-sky-600 tracking-wider">
              WanderScape
            </h1>
            <nav className="space-x-6 text-gray-700 font-medium">
              <Link href="/" className="hover:text-sky-600 transition">Home</Link>
              <Link href="/about" className="hover:text-sky-600 transition">About</Link>
              <Link href="/contact" className="hover:text-sky-600 transition">Contact</Link>
            </nav>
          </div>
        </header>

        {/* Content */}
        <main className="pt-28 max-w-6xl mx-auto px-6">{children}</main>

        {/* Footer */}
        <footer className="mt-16 bg-sky-700 text-white text-center py-8 rounded-t-3xl">
          <p className="text-sm">&copy; 2025 WanderScape — Explore The World</p>
        </footer>
      </body>
    </html>
  );
};

export default RootLayout;
