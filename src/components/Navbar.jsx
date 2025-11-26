"use client";
import Link from "next/link";
import { useAuth } from "../context/AuthProvider";
import { auth } from "../lib/firebase";
import { useState } from "react";
import { useRouter } from "next/navigation";

import {
  FiHome,
  FiBookOpen,
  FiInfo,
  FiPhone,
  FiUser,
  FiPlus,
  FiList,
  FiLogOut,
} from "react-icons/fi";

export default function Navbar() {
  const { user } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const router = useRouter();

  const menuLinks = (
    <>
      <Link href="/" className="btn btn-ghost flex items-center gap-2">
        <FiHome /> Home
      </Link>
      <Link href="/posts" className="btn btn-ghost flex items-center gap-2">
        <FiBookOpen /> All Posts
      </Link>
      <Link href="/about" className="btn btn-ghost flex items-center gap-2">
        <FiInfo /> About Us
      </Link>
      <Link href="/contact" className="btn btn-ghost flex items-center gap-2">
        <FiPhone /> Contact
      </Link>
    </>
  );

  return (
    <nav className="sticky top-0 z-50 bg-base-200/70 backdrop-blur-md shadow-sm">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* HAMBURGER - MOBILE */}
        <button
          className="md:hidden btn btn-square btn-ghost"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>

        {/* LOGO */}
        <Link
          href="/"
          className="font-extrabold text-2xl flex items-center gap-2"
        >
          <img
            src="https://i.ibb.co.com/XZ5zQqXF/main-logo.png"
            alt="logo"
            className="w-6"
          />
          <span className="bg-gradient-to-r from-primary to-secondary text-transparent bg-clip-text">
            NoteVerse
          </span>
        </Link>

        {/* MOBILE USER MENU */}
        <div className="md:hidden relative">
          {!user ? (
            <div className="flex gap-2">
              <Link href="/login" className="btn btn-primary btn-sm">
                Login
              </Link>
              <Link href="/register" className="btn btn-outline btn-sm">
                Register
              </Link>
            </div>
          ) : (
            <div className="relative">
              <button
                className="btn btn-ghost btn-circle avatar"
                onClick={() => setUserMenuOpen(!userMenuOpen)}
              >
                <div className="w-10 rounded-xl border">
                  <img
                    src={user.photoURL || "/default-avatar.png"}
                    alt="User"
                  />
                </div>
              </button>

              {userMenuOpen && (
                <ul className="absolute right-0 mt-3 w-48 bg-base-100 border shadow-lg rounded-box p-2 space-y-1">
                  <li>
                    <Link
                      href="/profile"
                      className="btn btn-ghost w-full flex gap-2"
                    >
                      <FiUser /> Profile
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/add-post"
                      className="btn btn-ghost w-full flex gap-2"
                    >
                      <FiPlus /> Add Post
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/my-posts"
                      className="btn btn-ghost w-full flex gap-2"
                    >
                      <FiList /> My Posts
                    </Link>
                  </li>
                  <li>
                    <button
                      className="btn btn-primary w-full flex gap-2"
                      onClick={async () => {
                        await auth.signOut();
                        router.push("/");
                      }}
                    >
                      <FiLogOut /> Logout
                    </button>
                  </li>
                </ul>
              )}
            </div>
          )}
        </div>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-2">{menuLinks}</div>

        {/* DESKTOP USER DROPDOWN */}
        <div className="hidden md:flex items-center gap-3">
          {!user ? (
            <>
              <Link href="/login" className="btn btn-primary btn-sm">
                Login
              </Link>
              <Link href="/register" className="btn btn-outline btn-sm">
                Register
              </Link>
            </>
          ) : (
            <div className="dropdown dropdown-end">
              <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
                <div className="w-10 rounded-xl">
                  <img
                    src={user.photoURL || "/default-avatar.png"}
                    alt="User"
                  />
                </div>
              </label>

              <ul
                tabIndex={0}
                className="dropdown-content menu p-3 shadow bg-base-100 rounded-box w-56"
              >
                <li>
                  <span className="font-semibold">{user.displayName}</span>
                  <span className="text-xs opacity-70">{user.email}</span>
                </li>
                <hr className="my-2" />
                <li>
                  <Link href="/profile" className="flex gap-2">
                    <FiUser /> Profile
                  </Link>
                </li>
                <li>
                  <Link href="/add-post" className="flex gap-2">
                    <FiPlus /> Add Post
                  </Link>
                </li>
                <li>
                  <Link href="/my-posts" className="flex gap-2">
                    <FiList /> My Posts
                  </Link>
                </li>
                <li>
                  <button
                    className="btn btn-primary w-full flex gap-2"
                    onClick={async () => {
                      await auth.signOut();
                      router.push("/");
                    }}
                  >
                    <FiLogOut /> Logout
                  </button>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* MOBILE NAV LINKS */}
      {mobileMenuOpen && (
        <div className="md:hidden flex flex-col bg-base-200 py-4 px-3 border-t">
          {menuLinks}
        </div>
      )}
    </nav>
  );
}
