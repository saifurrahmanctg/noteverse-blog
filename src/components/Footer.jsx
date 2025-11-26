import { FaFacebook, FaTwitter, FaGithub, FaInstagram } from "react-icons/fa";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-base-200 text-base-content py-10 mt-10 border-t">
      <div className="container mx-auto px-4">
        {/* TOP SECTION */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
          {/* BRAND */}
          <div>
            <img
              src="https://i.ibb.co.com/XZ5zQqXF/main-logo.png"
              alt="logo"
              className="w-16"
            />
            <h2 className="text-2xl font-bold">NoteVerse</h2>
            <p className="text-sm mt-2 max-w-xs">
              A modern blog platform to explore ideas, stories, and creativity.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="font-semibold mb-2">Quick Links</h3>
            <ul className="space-y-1">
              <li>
                <Link href="/" className="hover:underline">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/posts" className="hover:underline">
                  All Posts
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:underline">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:underline">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* LEGAL */}
          <div>
            <h3 className="font-semibold mb-2">Legal</h3>
            <ul className="space-y-1">
              <li>
                <Link href="/terms" className="hover:underline">
                  Terms of Use
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:underline">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* SOCIAL ICONS */}
          <div>
            <h3 className="font-semibold mb-2">Follow Us</h3>
            <div className="flex items-center gap-4 text-xl">
              <a href="#" className="hover:text-primary">
                <FaFacebook />
              </a>
              <a href="#" className="hover:text-primary">
                <FaTwitter />
              </a>
              <a href="#" className="hover:text-primary">
                <FaGithub />
              </a>
              <a href="#" className="hover:text-primary">
                <FaInstagram />
              </a>
            </div>
          </div>
        </div>

        {/* BOTTOM COPYRIGHT */}
        <div className="text-center mt-10 pt-6 border-t text-sm opacity-70">
          © {new Date().getFullYear()} NoteVerse — All rights reserved.
        </div>
      </div>
    </footer>
  );
}
