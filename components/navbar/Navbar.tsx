"use client";

import Link from "next/link";

export default function Navbar() {
  return (
   <nav className="sticky top-0 z-50 border-b border-white/20 bg-white/40 backdrop-blur-xl shadow-sm">
      <Link
        href="/"
        className="text-2xl font-bold"
      >
        Nodat
      </Link>

      <div className="flex gap-6">
        <Link href="/login">
          Login
        </Link>

        <Link href="/register">
          Register
        </Link>
      </div>
    </nav>
  );
}