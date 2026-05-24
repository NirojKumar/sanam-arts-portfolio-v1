// Footer.jsx
import {
  Phone,
  Palette,
} from "lucide-react";

import { CiInstagram } from "react-icons/ci";
import { FaYoutube } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";
import { SiGmail } from "react-icons/si";

import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="overflow-hidden bg-[#111111] px-6 py-16 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Top Section */}
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500">
                <Palette size={24} />
              </div>

              <div>
                <h1
                  className="text-4xl text-white"
                  style={{
                    fontFamily: "'Caveat', cursive",
                  }}
                >
                  Sanam Arts
                </h1>
              </div>
            </div>

            <p className="mt-6 leading-relaxed text-zinc-400">
              Creating soulful artworks inspired by nature, emotion,
              imagination, and timeless creativity.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h2 className="mb-6 text-xl font-semibold">Navigation</h2>

            <div className="flex flex-col gap-4 text-zinc-400">
              <Link to="/" className="transition hover:text-white">
                Home
              </Link>

              <Link to="/about" className="transition hover:text-white">
                About Me
              </Link>

              <Link to="/gallery" className="transition hover:text-white">
                Gallery
              </Link>

              <Link to="/contact" className="transition hover:text-white">
                Contact
              </Link>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h2 className="mb-6 text-xl font-semibold">Categories</h2>

            <div className="flex flex-col gap-4 text-zinc-400">
              <Link to="/oil-painting" className="transition hover:text-white">
                Oil Painting
              </Link>

              <Link
                to="/acrylic-painting"
                className="transition hover:text-white"
              >
                Acrylic Painting
              </Link>

              <Link
                to="/gouache-poster-color"
                className="transition hover:text-white"
              >
                Gouache / Poster Color
              </Link>

              <Link to="/watercolor" className="transition hover:text-white">
                Watercolor
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h2 className="mb-6 text-xl font-semibold">Contact</h2>

            <div className="space-y-5 text-zinc-400">
              <div className="flex items-start gap-3">
                <SiGmail size={18} className="mt-1" />
                <p>sanamarts@gmail.com</p>
              </div>

              <div className="flex items-start gap-3">
                <Phone size={18} className="mt-1" />
                <p>+91 9876543210</p>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="my-12 h-px bg-white/10" />

        {/* Bottom Section */}
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          {/* Copyright */}
          <p className="text-center text-sm text-zinc-500 md:text-left">
            © 2025 Sanam Arts. All rights reserved.
          </p>

          {/* Social Media */}
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="
                flex h-11 w-11 items-center justify-center
                rounded-full border border-white/10
                bg-white/5
                transition-all duration-300
                hover:scale-110
                hover:bg-cyan-500
              "
            >
              <CiInstagram size={18} />
            </a>

            <a
              href="#"
              className="
                flex h-11 w-11 items-center justify-center
                rounded-full border border-white/10
                bg-white/5
                transition-all duration-300
                hover:scale-110
                hover:bg-cyan-500
              "
            >
              <FaSquareXTwitter size={18} />
            </a>

            <a
              href="#"
              className="
                flex h-11 w-11 items-center justify-center
                rounded-full border border-white/10
                bg-white/5
                transition-all duration-300
                hover:scale-110
                hover:bg-cyan-500
              "
            >
              <FaYoutube size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
